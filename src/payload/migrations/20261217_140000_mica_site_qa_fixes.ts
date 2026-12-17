import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Mica's site QA fixes, as data. The pages render from the CMS, so editing src/v01/content alone
 * does not change the live site until the database is reseeded. This applies the same copy changes
 * to the stored pages at deploy (scripts/build.sh runs `payload migrate`).
 *
 *  1. "Beyond Ready" becomes "Field Ready" in every string.
 *  9-12. Field Ready: no pods, no Sat and Sun, the roles intro, the tech-background answer.
 *  13. Sign-up forms ask for a ZIP code. The CMS field is still called `city`, only its label changed.
 *  15. Centers: the four "What happens inside" strips are renamed.
 *  17-19. Beyond the Music: inline link, inline sign-up anchor, headphones photo.
 *  20. Beyond the Game: the athlete sponsor headline and line.
 *  21. About: Lindsay Scola's card says Operations and links to LinkedIn.
 *  22. The one-page summary download is emptied on the report band.
 *  5. Home: the Beyond Labs photo focal point.
 *  6. Home: three partner logos are added to the logo wall, copying the Media already uploaded.
 *  7. Events: the three archive rows link to their own article (the Events collection `recap`).
 *
 * Idempotent: a value that is already right is left alone, so a second run changes nothing.
 * Never throws: a failed migration fails the deploy, so errors are logged and skipped.
 * Drafts: only what was already published is published. A newer unpublished draft gets the same
 * change and is saved again as a draft. Logs ids and counts only, never content.
 */

const LOCALES = ['en', 'es'] as const
type Locale = (typeof LOCALES)[number]
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>

const SYSTEM_KEYS = ['id', 'createdAt', 'updatedAt', '_status', 'publishedAt']
const log = (message: string) => console.log(`[mica-qa] ${message}`)
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))

/** Exact-string replacements, per language. A string is only changed when it matches whole. */
const EXACT: Record<Locale, Array<[string, string]>> = {
  en: [
    ['Pick a field to see the kind of problem people bring and what they could build. Examples, not a fixed syllabus.', 'Real examples of what you could build. You bring a problem from your own work and build your own project.'],
    ['Pick a field', 'Examples by field'],
    ['Your pod', 'Working session'],
    ['5 peers, side by side', 'Build alongside your peers'],
    [
      'Eight weeks, at three or more hours a week. Each week has a 60 minute live kickoff, self-guided units, time with your pod of five, and optional office hours.',
      'Eight weeks, at three or more hours a week. Each week has a 60 minute live kickoff, self-guided units, time to build alongside your peers, and optional office hours.',
    ],
    [
      'No. Field Ready is built for any role. You’ll create a capstone around real work, whether that’s a task from your current job or a project that shows the skills for a job you want. We start from wherever you are.',
      'No. Field Ready is built for any role. You’ll create a capstone around real work, whether that’s a task from your current job or a project that shows the skills for a job you want. We start from wherever you are. You should be comfortable with the basics, like using a computer, browsing the web and sending email.',
    ],
    ['Your city', 'Your ZIP code'],
    ['your city', 'your ZIP code'],
  ],
  es: [
    ['Elige un campo', 'Ejemplos por campo'],
    ['Tu grupo', 'Sesión de trabajo'],
    ['5 pares, lado a lado', 'Construye junto a tus compañeros'],
    [
      'Ocho semanas, con tres o más horas por semana. Cada semana tiene un inicio en vivo de 60 minutos, unidades autoguiadas, tiempo con tu grupo de cinco y horas de consulta opcionales.',
      'Ocho semanas, con tres o más horas por semana. Cada semana tiene un inicio en vivo de 60 minutos, unidades autoguiadas, tiempo para construir junto a tus compañeros y horas de consulta opcionales.',
    ],
    [
      'No. Field Ready está hecho para cualquier puesto. Crearás un proyecto final a partir de trabajo real, ya sea una tarea de tu empleo actual o un proyecto que muestre las habilidades de un trabajo que quieres. Empezamos desde donde estás.',
      'No. Field Ready está hecho para cualquier puesto. Crearás un proyecto final a partir de trabajo real, ya sea una tarea de tu empleo actual o un proyecto que muestre las habilidades de un trabajo que quieres. Empezamos desde donde estás. Conviene que te sientas cómodo con lo básico, como usar una computadora, navegar por la web y enviar correos.',
    ],
    ['Tu ciudad', 'Tu código postal'],
    ['tu ciudad', 'tu código postal'],
  ],
}

const ROLES_INTRO_ES = 'Elige un campo para ver el tipo de problema que trae la gente y qué podría construir. Son ejemplos, no un temario fijo.'
EXACT.es.unshift([ROLES_INTRO_ES, 'Ejemplos reales de lo que podrías construir. Tú traes un problema de tu propio trabajo y construyes tu propio proyecto.'])

/** The Centers strips, only on the Centers page, because "Families" and "Teens" are common words. */
const CENTERS_STRIPS: Record<Locale, Array<[string, string]>> = {
  en: [['Lunch and Learn', 'Lunch and Learns'], ['Families', 'Family Sessions'], ['Teens', 'Teen Sessions']],
  es: [['Almuerzo y aprendizaje', 'Almuerzos y aprendizaje'], ['Familias', 'Sesiones para familias'], ['Adolescentes', 'Sesiones para adolescentes']],
}

const SPONSOR: Record<Locale, { from: string; strong: string; rest: string }> = {
  en: {
    from: 'Leagues, teams, and athletic departments',
    strong: 'Back their next chapter.',
    rest: 'Leagues, teams and athletic departments: sponsor a cohort and support your athletes in what comes next.',
  },
  es: {
    from: 'Ligas, equipos y departamentos deportivos',
    strong: 'Apoya su próximo capítulo.',
    rest: 'Ligas, equipos y departamentos deportivos: patrocina una cohorte y apoya a tus atletas en lo que sigue.',
  },
}

const LINDSAY: Record<Locale, { role: string; linkLabel: string }> = {
  en: { role: 'OPERATIONS', linkLabel: 'Lindsay Scola on LinkedIn' },
  es: { role: 'OPERACIONES', linkLabel: 'Lindsay Scola en LinkedIn' },
}
const LINDSAY_HREF = 'https://www.linkedin.com/in/lindsay-scola/'

const LEARN_OLD: Record<Locale, string> = {
  en: 'Learners take Field Ready, our applied AI program, along with modules tailored to the music industry.',
  es: 'Quienes participan toman Field Ready, nuestro programa de IA aplicada, junto con módulos hechos a la medida de la industria musical.',
}
const LEARN_NEW: Record<Locale, string> = {
  en: 'Learners take [Field Ready](/en/field-ready), our applied AI program, along with modules tailored to the music industry.',
  es: 'Quienes participan toman [Field Ready](/en/field-ready), nuestro programa de IA aplicada, junto con módulos hechos a la medida de la industria musical.',
}

const NEW_LOGOS = [
  { file: 'atdc', ext: 'png', maxHeight: 48 },
  { file: 'serpentine', ext: 'png', maxHeight: 36 },
  { file: 'worksource-georgia', ext: 'png', maxHeight: 56 },
]

type Ctx = {
  slug: string
  locale: Locale
  /** Row ids removed in English, so the same rows go in Spanish whatever their translated copy says. */
  removeIds: Set<string>
  headphonesId?: number | string
  logoIds: Array<{ id: number | string; maxHeight: number }>
}

const isStringIn = (map: Array<[string, string]>, value: string) => map.find(([from]) => from === value)?.[1]

/** True when a row of an array should disappear: the Pods fact, the Sat and Sun days. */
function isRemovedRow(row: Json, ctx: Ctx): boolean {
  if (!row || typeof row !== 'object') return false
  if (row.id && ctx.removeIds.has(String(row.id))) return true
  if (row.label === 'Pods' && typeof row.value === 'string') return true
  if (typeof row.day === 'string' && ['Sat', 'Sun', 'Sáb', 'Dom'].includes(row.day) && 'off' in row) return true
  return false
}

/** Changes one node in place. Returns true when anything changed. */
function fixNode(node: Json, ctx: Ctx, parent?: Json): boolean {
  let changed = false

  // Structural rules on objects.
  if (node.name === 'Lindsay Scola' && 'role' in node) {
    const want = LINDSAY[ctx.locale]
    if (node.role && node.role !== want.role) { node.role = want.role; changed = true }
    if (node.href !== LINDSAY_HREF) { node.href = LINDSAY_HREF; changed = true }
    if (node.linkLabel !== want.linkLabel) { node.linkLabel = want.linkLabel; changed = true }
  }
  const sponsor = SPONSOR[ctx.locale]
  if (typeof node.strong === 'string' && node.strong === sponsor.from && typeof node.rest === 'string') {
    node.strong = sponsor.strong
    node.rest = sponsor.rest
    changed = true
  }
  if (node.also && typeof node.also === 'object' && typeof node.also.href === 'string' && node.also.href.includes('One-Pager')) {
    node.also = { ...node.also, label: '', href: '' }
    changed = true
  }
  // Beyond the Music.
  if (node.blockType === 'btmHero') {
    for (const action of node.actions ?? []) {
      if (typeof action?.href === 'string' && action.href.includes('for=beyond-the-music')) { action.href = '#signup'; changed = true }
    }
    if (ctx.headphonesId != null && node.image !== ctx.headphonesId) {
      node.image = ctx.headphonesId
      node.imagePosition = 'center 42%'
      changed = true
    }
  }
  if (node.blockType === 'btmWays') {
    for (const row of node.items ?? []) {
      if (row?.body === LEARN_OLD[ctx.locale]) {
        row.body = LEARN_NEW[ctx.locale]
        if (row.link && (row.link.href || row.link.label)) row.link = { ...row.link, label: '', href: '' }
        changed = true
      }
      if (typeof row?.link?.href === 'string' && row.link.href.includes('for=beyond-the-music')) { row.link.href = '#signup'; changed = true }
    }
  }
  // Home: the Beyond Labs card photo, and the three logos.
  if (node.title === 'Beyond Labs' && typeof node.imagePosition === 'string' && node.imagePosition !== 'center 37%') {
    node.imagePosition = 'center 37%'
    changed = true
  }
  if (ctx.slug === 'home' && node.blockType === 'logoWall' && Array.isArray(node.logos) && ctx.logoIds.length > 0) {
    const present = new Set(node.logos.map((row: Json) => String(row?.logo)))
    for (const add of ctx.logoIds) {
      if (!present.has(String(add.id))) {
        node.logos.push({ logo: add.id, maxHeight: add.maxHeight })
        changed = true
      }
    }
  }

  for (const key of Object.keys(node)) {
    const value = node[key]
    if (typeof value === 'string') {
      let next = value
      const exact = isStringIn(EXACT[ctx.locale], value)
      if (exact != null) next = exact
      if (ctx.slug === 'beyond-code-centers' && parent && Array.isArray(parent.strips) && key === 'title') {
        next = isStringIn(CENTERS_STRIPS[ctx.locale], next) ?? next
      }
      if (next.includes('Beyond Ready')) next = next.split('Beyond Ready').join('Field Ready')
      if (next.includes('BEYOND READY')) next = next.split('BEYOND READY').join('FIELD READY')
      if (next !== value) { node[key] = next; changed = true }
    } else if (Array.isArray(value)) {
      const kept: Json[] = []
      for (const item of value) {
        if (item && typeof item === 'object' && isRemovedRow(item, ctx)) {
          if (item.id) ctx.removeIds.add(String(item.id))
          changed = true
          continue
        }
        kept.push(item)
      }
      if (kept.length !== value.length) node[key] = kept
      for (const item of node[key]) {
        if (item && typeof item === 'object') changed = fixNode(item, ctx, node) || changed
      }
    } else if (value && typeof value === 'object') {
      changed = fixNode(value, ctx, node) || changed
    }
  }
  return changed
}

/** Runs the fix over a layout array. Exported so it can be tested without a database. */
export function fixLayout(layout: Json[], ctx: Ctx): boolean {
  let changed = false
  for (const block of layout) if (block && typeof block === 'object') changed = fixNode(block, ctx) || changed
  return changed
}

type Args = Pick<MigrateUpArgs, 'payload'>

async function mediaId({ payload }: Args, base: string, ext: string): Promise<number | string | undefined> {
  const found = await payload.find({
    collection: 'media',
    where: { or: [{ filename: { equals: `${base}.${ext}` } }, { filename: { equals: `${base}-1.${ext}` } }] },
    limit: 1,
    depth: 0,
    pagination: false,
    overrideAccess: true,
  })
  return found.docs[0]?.id
}

export async function patchDoc(args: Args, collection: 'pages' | 'headers' | 'footers', id: number | string, slug: string, base: Pick<Ctx, 'headphonesId' | 'logoIds'>) {
  const { payload } = args
  const removeIds = new Set<string>()
  for (const locale of LOCALES) {
    try {
      const ctx: Ctx = { slug, locale, removeIds, ...base }
      const read = (draft: boolean) =>
        payload.findByID({ collection, id, draft, locale, fallbackLocale: false, depth: 0, overrideAccess: true }) as Promise<Json>
      const published = await read(false)
      const latest = await read(true)
      const publishedAlready = published?._status === 'published'
      const hasNewerDraft = publishedAlready && latest?._status === 'draft'
      const body = (doc: Json, layout: Json[]) => {
        const data: Json = clone(doc)
        for (const key of SYSTEM_KEYS) delete data[key]
        if (collection === 'pages') data.layout = layout
        return data
      }
      const tag = `${collection} ${slug} [${locale}] ${id}`

      if (publishedAlready) {
        const layout = clone(collection === 'pages' ? published.layout ?? [] : [published]) as Json[]
        if (fixLayout(layout, ctx)) {
          try {
            await payload.update({ collection, id, locale, draft: false, data: { ...body(collection === 'pages' ? published : layout[0], layout), _status: 'published' } as never, depth: 0, overrideAccess: true })
            log(`${tag}: published version updated`)
          } catch (error) {
            log(`${tag}: publish skipped, check failed: ${error instanceof Error ? error.message.slice(0, 100) : 'error'}`)
          }
        }
      }
      const draftSource = hasNewerDraft ? latest : !publishedAlready ? latest : null
      if (draftSource) {
        const layout = clone(collection === 'pages' ? draftSource.layout ?? [] : [draftSource]) as Json[]
        if (fixLayout(layout, ctx)) {
          await payload.update({ collection, id, locale, draft: true, data: { ...body(collection === 'pages' ? draftSource : layout[0], layout), _status: 'draft' } as never, depth: 0, overrideAccess: true })
          log(`${tag}: newer draft updated and kept as a draft`)
        }
      }
    } catch (error) {
      log(`${collection} ${slug} [${locale}] ${id}: skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
    }
  }
}

export const eventBody = (doc: Json): Json => {
  const data: Json = clone(doc)
  for (const key of SYSTEM_KEYS) delete data[key]
  return data
}

/** Item 7: each archive row links to its own article. Matched by the event's eventId. */
const RECAPS: Array<{ eventId: string; href: string }> = [
  { eventId: 'music-lab-2026-11-19', href: '/en/news/beyond-the-music' },
  { eventId: 'future-cod3rs-camp-2026-06', href: '/en/news/future-cod3rs-camp-2026' },
  { eventId: 'beyond-the-game-launch-2026-04', href: '/en/news/kleon-penn-passes-comptia-tech-plus' },
]

async function patchRecaps({ payload }: Args) {
  for (const { eventId, href } of RECAPS) {
    try {
      const found = await payload.find({
        collection: 'events',
        where: { and: [{ site: { equals: 'bcc' } }, { eventId: { equals: eventId } }] },
        draft: false,
        limit: 1,
        depth: 0,
        pagination: false,
        overrideAccess: true,
      })
      const found0 = found.docs[0] as Json | undefined
      if (!found0) { log(`recap ${eventId.slice(0, 8)}: event not found, skipped`); continue }
      const doc = (await payload.findByID({ collection: 'events', id: found0.id, draft: false, locale: 'en', fallbackLocale: false, depth: 0, overrideAccess: true })) as Json
      if (doc.recap?.href === href) { log(`event ${doc.id}: recap already right`); continue }
      await payload.update({ collection: 'events', id: doc.id, locale: 'en', draft: false, data: { ...eventBody(doc), recap: { ...(doc.recap ?? {}), href }, _status: 'published' } as never, depth: 0, overrideAccess: true })
      log(`event ${doc.id}: recap link updated`)
    } catch (error) {
      log(`recap ${eventId.slice(0, 8)}: skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
    }
  }
}

/** Item 5, events side: the Beyond Labs events use the same photo, so they get the same focal point. */
async function patchLabsEvents({ payload }: Args) {
  try {
    const found = await payload.find({
      collection: 'events',
      where: { and: [{ site: { equals: 'bcc' } }, { title: { like: 'Labs' } }] },
      draft: false,
      limit: 20,
      depth: 0,
      pagination: false,
      overrideAccess: true,
    })
    for (const found0 of found.docs as Json[]) {
      const doc = (await payload.findByID({ collection: 'events', id: found0.id, draft: false, locale: 'en', fallbackLocale: false, depth: 0, overrideAccess: true })) as Json
      if (doc.imagePosition !== 'center 20%') continue
      await payload.update({ collection: 'events', id: doc.id, locale: 'en', draft: false, data: { ...eventBody(doc), imagePosition: 'center 37%', _status: 'published' } as never, depth: 0, overrideAccess: true })
      log(`event ${doc.id}: photo focal point updated`)
    }
  } catch (error) {
    log(`labs events: skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
  }
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const args: Args = { payload }
  let headphonesId: number | string | undefined
  const logoIds: Ctx['logoIds'] = []
  try {
    headphonesId = await mediaId(args, 'headphones', 'jpg')
    if (headphonesId == null) log('headphones photo not found in Media, the Beyond the Music photo is left as it is')
    for (const logo of NEW_LOGOS) {
      const id = await mediaId(args, logo.file, logo.ext)
      if (id == null) log(`logo ${logo.file} not found in Media, skipped`)
      else logoIds.push({ id, maxHeight: logo.maxHeight })
    }
  } catch (error) {
    log(`media lookup skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
  }

  try {
    const pages = await payload.find({
      collection: 'pages',
      where: { site: { equals: 'bcc' } },
      draft: true,
      limit: 200,
      depth: 0,
      pagination: false,
      overrideAccess: true,
    })
    for (const page of pages.docs as Json[]) {
      await patchDoc(args, 'pages', page.id, String(page.slug), { headphonesId, logoIds })
    }
    for (const collection of ['headers', 'footers'] as const) {
      const docs = await payload.find({ collection, where: { site: { equals: 'bcc' } }, draft: true, limit: 20, depth: 0, pagination: false, overrideAccess: true })
      for (const doc of docs.docs as Json[]) await patchDoc(args, collection, doc.id, collection, { headphonesId, logoIds })
    }
  } catch (error) {
    log(`pages: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }

  await patchRecaps(args)
  await patchLabsEvents(args)
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo. Edit the copy in the admin if any of it needs to change back.
}
