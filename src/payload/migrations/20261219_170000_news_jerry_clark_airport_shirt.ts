import path from 'node:path'
import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * The Beyond the Music story (bcc News, slug beyond-the-music) gets the new Jerry Clark photo.
 * Production reads News from the CMS, so changing landing.json alone would not change the live
 * page. Uploads /images/news/beyond-the-music-v2.jpg to Media when it is not there, points the
 * post at it, and sets the alt text and focal point, for every language that has the post.
 *
 * Idempotent, never throws (a failed migration fails the deploy), logs ids only.
 */
const SOURCE = '/images/news/beyond-the-music-v2.jpg'
const ALT: Record<string, string> = {
  en: 'Jerry Clark, Expert in Residence for Beyond the Music, in a black hoodie that reads This is my airport shirt',
  es: 'Jerry Clark, Experto Residente de Beyond the Music, con una sudadera negra que dice This is my airport shirt',
}
const POSITION = 'center 22%'
const log = (message: string) => console.log(`[news-jerry] ${message}`)
const errorText = (error: unknown) => (error instanceof Error ? error.message.slice(0, 160) : 'unknown')

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  try {
    const found = await payload.find({
      collection: 'media',
      where: { or: [{ source: { equals: SOURCE } }, { filename: { equals: 'beyond-the-music-v2.jpg' } }] },
      limit: 1, depth: 0, pagination: false, overrideAccess: true, req,
    })
    let mediaId = found.docs[0]?.id
    if (mediaId == null) {
      const created = await payload.create({
        collection: 'media',
        data: { alt: ALT.en, brand: 'bcc', source: SOURCE, _status: 'published' } as never,
        filePath: path.join(process.cwd(), 'public', SOURCE),
        overrideAccess: true, req,
      })
      mediaId = created.id
      log(`photo uploaded to Media as ${mediaId}`)
    }
    const posts = await payload.find({
      collection: 'news',
      where: { and: [{ site: { equals: 'bcc' } }, { slug: { equals: 'beyond-the-music' } }] },
      draft: true, limit: 1, depth: 0, pagination: false, overrideAccess: true, req,
    })
    const id = posts.docs[0]?.id
    if (id == null) {
      log('post not found, skipped')
      return
    }
    for (const locale of ['en', 'es'] as const) {
      try {
        await payload.update({
          collection: 'news', id, locale, draft: false,
          data: { image: mediaId, imageAlt: ALT[locale], imagePosition: POSITION } as never,
          depth: 0, overrideAccess: true, req,
        })
        log(`news ${id} [${locale}]: photo, alt and position set`)
      } catch (error) {
        log(`news ${id} [${locale}]: skipped after an error: ${errorText(error)}`)
      }
    }
  } catch (error) {
    log(`skipped after an error: ${errorText(error)}`)
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo.
}
