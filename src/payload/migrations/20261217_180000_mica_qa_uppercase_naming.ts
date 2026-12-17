import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { patchDoc } from './20261217_140000_mica_site_qa_fixes'

/**
 * Follow-up: two page strings were stored in capitals ("BRING BEYOND READY TO YOUR PEOPLE.",
 * "BEYOND READY + MINDSET COACHING") and slipped past the first pass. Re-runs the same walker on
 * pages, with no logos or photo to add. Idempotent, never throws, logs counts only.
 */
const log = (message: string) => console.log(`[mica-qa] ${message}`)

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const pages = await payload.find({ collection: 'pages', where: { site: { equals: 'bcc' } }, limit: 200, depth: 0, pagination: false, overrideAccess: true })
    log(`pages: ${pages.docs.length} found`)
    for (const page of pages.docs as Array<{ id: number | string; slug?: string }>) {
      await patchDoc({ payload }, 'pages', page.id, String(page.slug), { headphonesId: undefined, logoIds: [] })
    }
  } catch (error) {
    log(`pages: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo.
}
