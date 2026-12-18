import path from 'path'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Mica's website edits, second round (2026-12-17). The live pages read the CMS, so the copy that
 * changed in src/v01/content has to change here as well.
 *
 *  1. Home: the single learner quote becomes three (Sarah F., Josiah J., Zachary M.), each with the
 *     photo they sent. The photos are uploaded to Media from public/images/v01 when they are not
 *     there yet.
 *  2. Beyond the Game: "Read Carla's story" went to the home page. It now opens the video Ramon
 *     posted on Instagram, and says "Watch". "Read Kleon's story" went to the home page too. It now
 *     goes to his article.
 *
 * Every step is safe to run twice, changes only the exact copy it names, and never throws: a page
 * that is missing or already edited by hand is left alone and logged. Ids and counts are logged,
 * never content.
 */

type Locale = 'en' | 'es'
const LOCALES: Locale[] = ['en', 'es']

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>
type Args = Pick<MigrateUpArgs, 'payload'>
type MediaId = number | string | undefined

const SYSTEM_KEYS = ['id', 'createdAt', 'updatedAt', '_status', 'publishedAt']
const log = (message: string) => console.log(`[mica-quotes] ${message}`)
const clone = <T>(value: T): T => JSON.parse(JSON.stringify(value))
const errorText = (error: unknown) => (error instanceof Error ? error.message.slice(0, 120) : 'unknown')

/** The quote the Home page carried until now, in each language. Only this exact quote is replaced. */
const OLD_QUOTE: Record<Locale, string> = {
  en: '“This program has given me confidence in ways I did not think were even possible.”',
  es: '“Este programa me ha dado confianza de maneras que no creía posibles.”',
}

/** The learners' own words, from Mica's list. The Spanish is a translation of the same lines. */
const QUOTES: Record<Locale, Array<{ text: string; attribution: string }>> = {
  en: [
    {
      text: '“This program reminded me that growth isn’t just about the technical skills you build, it’s about the confidence, connections, and clarity you walk away with.”',
      attribution: 'SARAH F., HOME FOR THE SUMMER PROGRAM',
    },
    {
      text: '“It was truly an unforgettable week, and I had a great time building the necessary skills to be successful in the future.”',
      attribution: 'JOSIAH J., HOME FOR THE SUMMER PROGRAM',
    },
    {
      text: '“This program pushed me outside of my comfort zone and showed me that I’m capable of learning and applying new technology much faster than I expected.”',
      attribution: 'ZACHARY M., HOME FOR THE SUMMER PROGRAM',
    },
  ],
  es: [
    {
      text: '“Este programa me recordó que crecer no se trata solo de las habilidades técnicas que desarrollas, sino de la confianza, las conexiones y la claridad con las que te vas.”',
      attribution: 'SARAH F., PROGRAMA HOME FOR THE SUMMER',
    },
    {
      text: '“Fue una semana realmente inolvidable, y la pasé muy bien desarrollando las habilidades necesarias para tener éxito en el futuro.”',
      attribution: 'JOSIAH J., PROGRAMA HOME FOR THE SUMMER',
    },
    {
      text: '“Este programa me sacó de mi zona de confort y me mostró que soy capaz de aprender y aplicar tecnología nueva mucho más rápido de lo que esperaba.”',
      attribution: 'ZACHARY M., PROGRAMA HOME FOR THE SUMMER',
    },
  ],
}

/** The learners' photos, in the order of QUOTES. */
const PHOTOS = [
  { file: 'learner-sarah', alt: 'Sarah F., a Home for the Summer learner' },
  { file: 'learner-josiah', alt: 'Josiah J., a Home for the Summer learner' },
  { file: 'learner-zachary', alt: 'Zachary M., a Home for the Summer learner' },
]

const CARLA_VIDEO = 'https://www.instagram.com/reel/Dgp_MRJBi-J/'
const KLEON_ARTICLE = '/news/kleon-penn-passes-comptia-tech-plus'
/** Where the two story links pointed: the home page, however it was written. */
const HOME_HREFS = new Set(['/', '/en', '/es', '/en/', '/es/'])
const STORY_LINKS: Array<{ labels: string[]; fix: (link: Json, spanish: boolean) => void }> = [
  {
    labels: ['Read Carla’s story', 'Lee la historia de Carla'],
    fix: (link, spanish) => {
      link.label = spanish ? 'Mira la historia de Carla' : 'Watch Carla’s story'
      link.href = CARLA_VIDEO
    },
  },
  {
    labels: ['Read Kleon’s story', 'Lee la historia de Kleon'],
    fix: (link) => {
      link.href = `${String(link.href).startsWith('/es') ? '/es' : '/en'}${KLEON_ARTICLE}`
    },
  },
]

/** The Media id of a learner photo, uploading it from the repo when Media does not have it. */
async function photoId({ payload }: Args, photo: (typeof PHOTOS)[number]): Promise<MediaId> {
  const source = `/images/v01/${photo.file}.jpg`
  try {
    const found = await payload.find({
      collection: 'media',
      where: { or: [{ source: { equals: source } }, { filename: { equals: `${photo.file}.jpg` } }, { filename: { equals: `${photo.file}-1.jpg` } }] },
      limit: 1,
      depth: 0,
      pagination: false,
      overrideAccess: true,
    })
    if (found.docs[0]) return found.docs[0].id
    const created = await payload.create({
      collection: 'media',
      data: { alt: photo.alt, brand: 'bcc', source, _status: 'published' } as never,
      filePath: path.join(process.cwd(), 'public', source),
      overrideAccess: true,
    })
    log(`photo ${photo.file}: uploaded to Media as ${created.id}`)
    return created.id
  } catch (error) {
    log(`photo ${photo.file}: not in Media and the upload failed, the quote goes without it: ${errorText(error)}`)
    return undefined
  }
}

/** Home: one quote becomes three. True when the block changed. */
function fixQuotes(block: Json, locale: Locale, photos: MediaId[]): boolean {
  const quote = block.quote
  if (!quote || typeof quote !== 'object') return false
  let changed = false
  // A Spanish page can hold English copy that is translated when it is shown. It keeps its language.
  const replacing = (Object.keys(OLD_QUOTE) as Locale[]).find((lang) => quote.text === OLD_QUOTE[lang] && (lang === locale || lang === 'en'))
  if (replacing) {
    quote.text = QUOTES[replacing][0].text
    quote.attribution = QUOTES[replacing][0].attribution
    if (photos[0] != null) {
      quote.image = photos[0]
      quote.imagePosition = 'center'
    }
    changed = true
  }
  const lang = (Object.keys(QUOTES) as Locale[]).find((item) => quote.text === QUOTES[item][0].text)
  if (!lang) return changed
  const rest = QUOTES[lang].slice(1)
  const more: Json[] = Array.isArray(quote.more) ? quote.more : []
  if (more.length === 0) {
    quote.more = rest.map((item, index) => ({
      text: item.text,
      attribution: item.attribution,
      ...(photos[index + 1] != null ? { image: photos[index + 1], imagePosition: 'center' } : {}),
    }))
    return true
  }
  // The rows are shared by both languages and the words are not: fill a language that has none yet.
  if (more.length === rest.length) {
    more.forEach((row, index) => {
      if (row.text) return
      row.text = rest[index].text
      row.attribution = rest[index].attribution
      changed = true
    })
  }
  return changed
}

/** Beyond the Game: the two story links stop going to the home page. True when anything changed. */
function fixStoryLinks(node: unknown, locale: Locale): boolean {
  if (Array.isArray(node)) return node.map((item) => fixStoryLinks(item, locale)).some(Boolean)
  if (!node || typeof node !== 'object') return false
  const item = node as Json
  let changed = false
  if (typeof item.label === 'string' && typeof item.href === 'string' && HOME_HREFS.has(item.href)) {
    const story = STORY_LINKS.find((entry) => entry.labels.includes(item.label))
    if (story) {
      story.fix(item, item.label !== story.labels[0])
      changed = true
    }
  }
  for (const value of Object.values(item)) changed = fixStoryLinks(value, locale) || changed
  return changed
}

type Fix = (layout: Json[], locale: Locale) => boolean

/** Applies a fix to one page, in each language, to the published copy and to a newer draft if there is one. */
async function patchPage({ payload }: Args, slug: string, fix: Fix) {
  let id: number | string | undefined
  try {
    const found = await payload.find({
      collection: 'pages',
      where: { site: { equals: 'bcc' }, slug: { equals: slug } },
      draft: true,
      limit: 1,
      depth: 0,
      pagination: false,
      overrideAccess: true,
    })
    id = found.docs[0]?.id
  } catch (error) {
    log(`page ${slug}: lookup failed, skipped: ${errorText(error)}`)
    return
  }
  if (id == null) {
    log(`page ${slug}: not found, skipped`)
    return
  }
  for (const locale of LOCALES) {
    const tag = `page ${slug} [${locale}] ${id}`
    try {
      const read = (draft: boolean) =>
        payload.findByID({ collection: 'pages', id: id!, draft, locale, fallbackLocale: false, depth: 0, overrideAccess: true }) as Promise<Json>
      const body = (doc: Json, layout: Json[]) => {
        const data: Json = clone(doc)
        for (const key of SYSTEM_KEYS) delete data[key]
        data.layout = layout
        return data
      }
      const published = await read(false)
      const latest = await read(true)
      const publishedAlready = published?._status === 'published'
      const hasNewerDraft = publishedAlready && latest?._status === 'draft'
      let touched = false

      if (publishedAlready) {
        const layout = clone(published.layout ?? []) as Json[]
        if (fix(layout, locale)) {
          await payload.update({ collection: 'pages', id, locale, draft: false, data: { ...body(published, layout), _status: 'published' } as never, depth: 0, overrideAccess: true })
          log(`${tag}: published version updated`)
          touched = true
        }
      }
      const draftSource = hasNewerDraft || !publishedAlready ? latest : null
      if (draftSource) {
        const layout = clone(draftSource.layout ?? []) as Json[]
        if (fix(layout, locale)) {
          await payload.update({ collection: 'pages', id, locale, draft: true, data: { ...body(draftSource, layout), _status: 'draft' } as never, depth: 0, overrideAccess: true })
          log(`${tag}: draft updated and kept as a draft`)
          touched = true
        }
      }
      if (!touched) log(`${tag}: nothing to change`)
    } catch (error) {
      log(`${tag}: skipped after an error: ${errorText(error)}`)
    }
  }
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  const args: Args = { payload }
  const photos: MediaId[] = []
  for (const photo of PHOTOS) photos.push(await photoId(args, photo))

  await patchPage(args, 'home', (layout, locale) =>
    layout.map((block) => block?.blockType === 'impactStats' && fixQuotes(block, locale, photos)).some(Boolean),
  )
  await patchPage(args, 'beyond-the-game', (layout, locale) => fixStoryLinks(layout, locale))
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo. Edit the copy in the admin if any of it needs to change back.
}
