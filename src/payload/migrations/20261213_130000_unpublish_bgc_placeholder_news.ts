import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'

/**
 * Item 37: the three placeholder bgc News posts seeded by the bgc home work (BGC 7) go back to
 * draft. They are stubs with a "Source:" line, so they should not be public until BGC confirms
 * rights. Nothing is deleted. Only these three slugs on site `bgc` are touched, the 16 imported
 * press drafts are left alone.
 *
 * Idempotent: a post that is already a draft, or missing, is skipped. Never throws, because a
 * failed migration fails the deploy. Logs ids only, never content.
 */
const SLUGS = [
  'only-2-of-tech-jobs-are-held-by-black-women-cristina-mancini-knows-that-s-unacceptable',
  'the-future-of-tech-depends-on-who-s-coding-it',
  'black-girls-code-launches-a-free-coding-academy-for-black-girls-ages-7-10',
]
const LOCALES = ['en', 'es'] as const

const log = (message: string) => console.log(`[content-fix 37] ${message}`)

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  for (const slug of SLUGS) {
    try {
      const found = await payload.find({
        collection: 'news',
        where: { and: [{ site: { equals: 'bgc' } }, { slug: { equals: slug } }] },
        draft: true,
        limit: 1,
        depth: 0,
        pagination: false,
        overrideAccess: true,
        req,
      })
      const id = found.docs[0]?.id
      if (id == null) {
        log(`post not found, skipped (${slug.slice(0, 12)})`)
        continue
      }
      // Unpublishing is a status change on the published version, per language, so the post
      // is a draft in every language. Only a language that is published is touched.
      for (const locale of LOCALES) {
        try {
          const doc = (await payload.findByID({ collection: 'news', id, draft: false, locale, fallbackLocale: false, depth: 0, overrideAccess: true, req })) as { _status?: string }
          if (doc?._status !== 'published') {
            log(`news ${id} [${locale}]: already a draft`)
            continue
          }
          await payload.update({ collection: 'news', id, locale, draft: false, data: { _status: 'draft' } as never, depth: 0, overrideAccess: true, req })
          log(`news ${id} [${locale}]: set to draft`)
        } catch (error) {
          log(`news ${id} [${locale}]: skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
        }
      }
    } catch (error) {
      log(`skipped after an error: ${error instanceof Error ? error.message.slice(0, 120) : 'unknown'}`)
    }
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo. Publish the posts again in the admin if BGC signs them off.
}
