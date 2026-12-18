import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Fonz asked for two home changes (2026-12-17):
 *  1. Code Along Beyond goes first in the Home program list (right under the hero).
 *  2. Code Along Beyond goes first in the header Programs menu (desktop dropdown and mobile menu).
 *  3. The footer gets a YouTube link next to Instagram and LinkedIn (bcc footer, both languages).
 * Done as data so it reaches production at deploy (scripts/build.sh runs `payload migrate`).
 *
 * Idempotent: a list already in order, or a footer that already has the link, is left alone.
 * Never throws: missing data is logged and skipped, because a failed migration fails the deploy.
 * Drafts: only what was already published is published. A newer unpublished draft gets the same
 * change and is saved again as a draft. Logs ids only, never content.
 */

const LOCALES = ['en', 'es'] as const
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>
type Args = Pick<MigrateUpArgs, 'payload' | 'req'>

export const YOUTUBE_HREF = 'https://www.youtube.com/@BeyondCodeCollective'
const SYSTEM_KEYS = ['id', 'createdAt', 'updatedAt', '_status', 'publishedAt']
const log = (message: string) => console.log(`[home-codealong-youtube] ${message}`)
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

type Collection = 'pages' | 'footers' | 'headers'

async function patchOne(
  { payload, req }: Args,
  collection: Collection,
  id: number | string,
  locale: (typeof LOCALES)[number],
  fix: (doc: Json) => boolean | Promise<boolean>,
) {
  const tag = `${collection} ${id} [${locale}]`
  const read = (draft: boolean) =>
    payload.findByID({ collection, id, draft, locale, fallbackLocale: false, depth: 0, overrideAccess: true, req }) as Promise<Json>
  const published = await read(false)
  const latest = await read(true)
  const publishedAlready = published?._status === 'published'
  const hasNewerDraft = publishedAlready && latest?._status === 'draft'

  const body = (doc: Json, status: 'published' | 'draft') => {
    const data: Json = clone(doc)
    for (const key of SYSTEM_KEYS) delete data[key]
    return { ...data, _status: status }
  }

  if (publishedAlready) {
    const doc = clone(published)
    if (await fix(doc)) {
      try {
        await payload.update({ collection, id, locale, draft: false, data: body(doc, 'published') as never, depth: 0, overrideAccess: true, req })
        log(`${tag}: published version updated`)
      } catch (error) {
        log(`${tag}: publish skipped, check failed: ${error instanceof Error ? error.message.slice(0, 100) : 'error'}`)
      }
    } else log(`${tag}: published version already right`)
  } else log(`${tag}: no published version, nothing published`)

  const draftSource = hasNewerDraft ? latest : !publishedAlready ? latest : null
  if (draftSource) {
    const doc = clone(draftSource)
    if (await fix(doc)) {
      await payload.update({ collection, id, locale, draft: true, data: body(doc, 'draft') as never, depth: 0, overrideAccess: true, req })
      log(`${tag}: newer draft updated and kept as a draft`)
    } else log(`${tag}: newer draft already right`)
  }
}

export async function eachDoc(args: Args, collection: Collection, where: Json, fix: (doc: Json) => boolean | Promise<boolean>) {
  // Read the main table and the versions table: a document that was seeded without drafts has no
  // version row, so a draft-only read (the first version of this) finds nothing for it.
  const byId = new Map<string, { id: number | string }>()
  for (const draft of [false, true]) {
    try {
      const res = await args.payload.find({ collection, where: where as never, draft, limit: 20, depth: 0, pagination: false, overrideAccess: true, req: args.req })
      for (const d of res.docs as Array<{ id: number | string }>) byId.set(String(d.id), d)
    } catch (error) {
      log(`${collection}: ${draft ? 'draft' : 'published'} lookup failed: ${error instanceof Error ? error.message.slice(0, 100) : 'error'}`)
    }
  }
  const found = { docs: [...byId.values()] }
  log(`${collection}: found ${found.docs.length} document(s) [ids ${found.docs.map((d) => d.id).join(',')}]`)
  if (found.docs.length === 0) return log(`${collection}: nothing found, skipped`)
  for (const doc of found.docs as Array<{ id: number | string }>) {
    for (const locale of LOCALES) {
      try {
        await patchOne(args, collection, doc.id, locale, fix)
      } catch (error) {
        log(`${collection} ${doc.id} [${locale}]: skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
      }
    }
  }
}

/** Moves the first row that `isTarget` picks to the front. Returns true when the order changed. */
export const moveFirst = <T>(rows: T[] | undefined, isTarget: (row: T) => boolean): boolean => {
  if (!Array.isArray(rows)) return false
  const at = rows.findIndex(isTarget)
  if (at <= 0) return false
  rows.unshift(...rows.splice(at, 1))
  return true
}

export async function up(args: Args): Promise<void> {
  const { payload, req } = args

  // 1. Home: the id of the Code Along program document, in case the list uses picks.
  let codeAlongProgramId: string | undefined
  try {
    const progs = await payload.find({ collection: 'programs', where: { site: { equals: 'bcc' } } as never, locale: 'en', fallbackLocale: false, limit: 50, depth: 0, pagination: false, overrideAccess: true, req })
    codeAlongProgramId = (progs.docs as Json[]).find((p) => p.title === 'Code Along Beyond')?.id?.toString()
  } catch (error) {
    log(`programs lookup skipped: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
  }

  // Spanish rows are matched by their row id, because the title there can be translated.
  const codeAlongRowIds = new Set<string>()
  try {
    const found = await payload.find({ collection: 'pages', where: { and: [{ site: { equals: 'bcc' } }, { slug: { equals: 'home' } }] } as never, draft: true, limit: 1, depth: 0, pagination: false, overrideAccess: true, req })
    const id = found.docs[0]?.id
    if (id != null) {
      for (const draft of [false, true]) {
        const doc = (await payload.findByID({ collection: 'pages', id, draft, locale: 'en', fallbackLocale: false, depth: 0, overrideAccess: true, req })) as Json
        for (const block of doc?.layout ?? []) {
          if (block?.blockType !== 'programList') continue
          for (const row of block.programs ?? []) if (row?.title === 'Code Along Beyond' && row.id) codeAlongRowIds.add(String(row.id))
        }
      }
    }
  } catch (error) {
    log(`home row lookup skipped: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
  }

  try {
    await eachDoc(args, 'pages', { and: [{ site: { equals: 'bcc' } }, { slug: { equals: 'home' } }] }, (doc) => {
      let changed = false
      for (const block of doc.layout ?? []) {
        if (block?.blockType !== 'programList') continue
        if (moveFirst(block.programs as Json[], (row) => row?.title === 'Code Along Beyond' || (row?.id && codeAlongRowIds.has(String(row.id))))) changed = true
        if (codeAlongProgramId && moveFirst(block.picks as unknown[], (pick) => String(typeof pick === 'object' && pick ? (pick as Json).id : pick) === codeAlongProgramId)) changed = true
      }
      return changed
    })
  } catch (error) {
    log(`home: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }

  // 2. Header: Code Along first in the Programs menu. Spanish rows are matched by row id.
  try {
    const ids = new Set<string>()
    const hs = await payload.find({ collection: 'headers', where: { site: { equals: 'bcc' } } as never, draft: true, limit: 5, depth: 0, pagination: false, overrideAccess: true, req })
    for (const h of hs.docs as Array<{ id: number | string }>) {
      for (const draft of [false, true]) {
        const doc = (await payload.findByID({ collection: 'headers', id: h.id, draft, locale: 'en', fallbackLocale: false, depth: 0, overrideAccess: true, req })) as Json
        for (const item of doc?.nav ?? []) for (const c of item.children ?? []) if (c?.title === 'Code Along Beyond' && c.id) ids.add(String(c.id))
      }
    }
    await eachDoc(args, 'headers', { site: { equals: 'bcc' } }, (doc) => {
      let changed = false
      for (const item of doc.nav ?? []) {
        if (moveFirst(item.children as Json[], (c) => c?.title === 'Code Along Beyond' || (c?.id && ids.has(String(c.id))))) changed = true
      }
      return changed
    })
  } catch (error) {
    log(`header: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }

  // 3. Footer: a YouTube link after LinkedIn in the column that holds the social links.
  try {
    await eachDoc(args, 'footers', { site: { equals: 'bcc' } }, (doc) => {
      const column = (doc.columns ?? []).find((c: Json) => (c.links ?? []).some((l: Json) => l?.href?.includes('linkedin.com')))
      if (!column) return false
      if (column.links.some((l: Json) => l?.href === YOUTUBE_HREF)) return false
      const at = column.links.findIndex((l: Json) => l?.href?.includes('linkedin.com'))
      column.links.splice(at + 1, 0, { label: 'YouTube', href: YOUTUBE_HREF, external: true })
      return true
    })
  } catch (error) {
    log(`footer: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo. Reorder the programs or remove the link in the admin if wanted.
}
