import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { patchDoc } from './20261217_140000_mica_site_qa_fixes'

/**
 * Follow-up to 20261217_140000_mica_site_qa_fixes: the header and footer (the nav still says
 * "Beyond Ready"). Same walker and the same rules, run on the Headers and Footers collections.
 * Idempotent and never throws. Logs ids and counts only.
 */
const log = (message: string) => console.log(`[mica-qa] ${message}`)

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  for (const collection of ['headers', 'footers'] as const) {
    try {
      const found = await payload.find({ collection, limit: 20, depth: 0, pagination: false, overrideAccess: true })
      log(`${collection}: ${found.docs.length} found`)
      for (const doc of found.docs as Array<{ id: number | string }>) {
        await patchDoc({ payload }, collection, doc.id, collection, { headphonesId: undefined, logoIds: [] })
      }
    } catch (error) {
      log(`${collection}: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
    }
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo.
}
