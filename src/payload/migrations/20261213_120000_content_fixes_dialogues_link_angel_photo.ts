import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Two live content fixes, done as data so they reach production at deploy (scripts/build.sh
 * runs `payload migrate` there, and nobody connects to the production database by hand).
 *
 *  1. Home (bcc), Program list, More, "Beyond Code Dialogues": the link goes to the LinkedIn event.
 *  2. Angel Aviles' photo is hidden: Beyond the Game's team card (btgTeam image) and the
 *     Catalyst MASS facilitator photo are emptied. Name, role and bio stay.
 *
 * Idempotent: a value that is already right is left alone, so a second run changes nothing.
 * Never throws: missing data is logged and skipped, because a failed migration fails the deploy.
 * Drafts: only what was already published is published. A newer unpublished draft gets the same
 * change and is saved again as a draft, so it stays the latest version and stays unpublished.
 * Logs ids and version numbers only, never content.
 */

const LOCALES = ['en', 'es'] as const
type Locale = (typeof LOCALES)[number]
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>

const DIALOGUES_HREF = 'https://www.linkedin.com/events/7530749148195889152/'
const SYSTEM_KEYS = ['id', 'createdAt', 'updatedAt', '_status', 'publishedAt']

const log = (message: string) => console.log(`[content-fix 42/44] ${message}`)

/**
 * One fix: `select` lists the rows that can hold it, `isTarget` picks the right one by its English
 * text, and `apply` changes it. Rows are matched in Spanish by their row id, because the copy in
 * a row (its label, its name) can be empty or translated there while the id is shared.
 */
type Target = {
  slug: string
  what: string
  select: (layout: Json[]) => Json[]
  isTarget: (row: Json) => boolean
  apply: (row: Json) => boolean
}

const inBlocks = (type: string, pick: (block: Json) => Json[] | undefined) => (layout: Json[]) =>
  layout.filter((block) => block?.blockType === type).flatMap((block) => pick(block) ?? [])

const TARGETS: Target[] = [
  {
    // Fix 1: Home, Program list, More, "Beyond Code Dialogues" goes to the LinkedIn event.
    slug: 'home',
    what: 'dialogues link',
    select: inBlocks('programList', (block) => block.more?.links),
    isTarget: (row) => row?.label === 'Beyond Code Dialogues',
    apply: (row) => {
      // Only a link that has a value in this language and is not already right. An empty Spanish
      // href falls back to the English one at read time, so it needs nothing.
      if (!row.href || row.href === DIALOGUES_HREF) return false
      row.href = DIALOGUES_HREF
      return true
    },
  },
  {
    // Fix 2a: Beyond the Game, team card for Angel Aviles loses the photo.
    slug: 'beyond-the-game',
    what: 'angel photo (team)',
    select: inBlocks('btgTeam', (block) => block.people),
    isTarget: (row) => row?.name === 'Angel Aviles',
    apply: (row) => {
      if (row.image == null) return false
      row.image = null
      return true
    },
  },
  {
    // Fix 2b: Catalyst, the MASS facilitator photo for Angel Aviles is emptied.
    slug: 'catalyst',
    what: 'angel photo (catalyst)',
    // The rows are the workshop cards (they have ids), the facilitator is a group inside one.
    select: inBlocks('catalystPage', (block) => block.workshops?.cards),
    isTarget: (row) => row?.facilitator?.name === 'Angel Aviles',
    apply: (row) => {
      if (!row.facilitator?.photo) return false
      row.facilitator.photo = ''
      return true
    },
  },
]

const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

async function patchPage({ payload, req }: Pick<MigrateUpArgs, 'payload' | 'req'>, target: Target) {
  const tag = `${target.slug} (${target.what})`
  const found = await payload.find({
    collection: 'pages',
    where: { and: [{ site: { equals: 'bcc' } }, { slug: { equals: target.slug } }] },
    draft: true,
    limit: 1,
    depth: 0,
    pagination: false,
    overrideAccess: true,
    req,
  })
  const id = found.docs[0]?.id
  if (id == null) return log(`${tag}: page not found, skipped`)

  // The rows to change, found by their English text on both the published and the latest version.
  const ids = new Set<string>()
  for (const draft of [false, true]) {
    const doc = (await payload.findByID({ collection: 'pages', id, draft, locale: 'en', fallbackLocale: false, depth: 0, overrideAccess: true, req })) as Json
    for (const row of target.select(doc?.layout ?? [])) if (target.isTarget(row) && row.id) ids.add(String(row.id))
  }
  if (ids.size === 0) log(`${tag}: page ${id} has no matching row on the live or draft version, nothing to change`)

  for (const locale of LOCALES) {
    try {
      await patchLocale({ payload, req }, target, ids, id, locale, tag)
    } catch (error) {
      log(`${tag} [${locale}] page ${id}: skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
    }
  }
}

async function patchLocale({ payload, req }: Pick<MigrateUpArgs, 'payload' | 'req'>, target: Target, ids: Set<string>, id: number | string, locale: Locale, tag: string) {
  const read = (draft: boolean) =>
    payload.findByID({ collection: 'pages', id, draft, locale, fallbackLocale: false, depth: 0, overrideAccess: true, req }) as Promise<Json>

  // Both reads happen before any write, so the draft is captured while it is still the latest version.
  const published = await read(false)
  const latest = await read(true)
  const publishedAlready = published?._status === 'published'
  const hasNewerDraft = publishedAlready && latest?._status === 'draft'

  const fix = (layout: Json[]) =>
    target
      .select(layout)
      .filter((row) => target.isTarget(row) || (row?.id && ids.has(String(row.id))))
      .map((row) => target.apply(row))
      .some(Boolean)

  const body = (doc: Json, layout: Json[]) => {
    const data: Json = clone(doc)
    for (const key of SYSTEM_KEYS) delete data[key]
    data.layout = layout
    return data
  }

  if (publishedAlready) {
    const layout = clone(published.layout ?? []) as Json[]
    if (fix(layout)) {
      try {
        await payload.update({ collection: 'pages', id, locale, draft: false, data: { ...body(published, layout), _status: 'published' } as never, depth: 0, overrideAccess: true, req })
        log(`${tag} [${locale}] page ${id}: published version updated`)
      } catch (error) {
        // Publishing checks every required field in this language, so a language that is only
        // partly translated can fail. It is skipped, and the draft step below still runs.
        log(`${tag} [${locale}] page ${id}: publish skipped, check failed: ${error instanceof Error ? error.message.slice(0, 100) : 'error'}`)
      }
    } else {
      log(`${tag} [${locale}] page ${id}: published version already right`)
    }
  } else {
    log(`${tag} [${locale}] page ${id}: no published version, nothing published`)
  }

  const draftSource = hasNewerDraft ? latest : !publishedAlready ? latest : null
  if (draftSource) {
    const layout = clone(draftSource.layout ?? []) as Json[]
    if (fix(layout)) {
      await payload.update({ collection: 'pages', id, locale, draft: true, data: { ...body(draftSource, layout), _status: 'draft' } as never, depth: 0, overrideAccess: true, req })
      log(`${tag} [${locale}] page ${id}: newer draft updated and kept as a draft`)
    } else {
      log(`${tag} [${locale}] page ${id}: newer draft already right`)
    }
  }
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const target of TARGETS) {
    try {
      await patchPage({ payload, req }, target)
    } catch (error) {
      // Never fail the deploy over content. The message carries no content, only what went wrong.
      log(`${target.slug} (${target.what}): skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
    }
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo. Restore the photo or the old link in the admin if it is ever wanted.
}
