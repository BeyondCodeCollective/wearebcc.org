import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { eventBody } from './20261217_140000_mica_site_qa_fixes'

/**
 * Follow-up: the programs collection still carried "Beyond Ready" in titles and descriptions
 * (the home Programs list). Renames it to "Field Ready" in every string, per locale.
 * No req is passed so each write commits on its own. Never throws. Logs ids and counts only.
 */
const log = (message: string) => console.log(`[mica-qa] ${message}`)

type Json = Record<string, any>

const rename = (value: unknown): unknown => {
  if (typeof value === 'string') return value.split('Beyond Ready').join('Field Ready')
  if (Array.isArray(value)) return value.map(rename)
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value as Json).map(([k, v]) => [k, rename(v)]))
  }
  return value
}

export async function up({ payload }: MigrateUpArgs): Promise<void> {
  try {
    const found = await payload.find({ collection: 'programs', limit: 500, depth: 0, pagination: false, draft: false, overrideAccess: true })
    log(`programs: ${found.docs.length} found`)
    for (const { id } of found.docs as Array<{ id: number | string }>) {
      for (const locale of ['en', 'es'] as const) {
        try {
          const doc = (await payload.findByID({ collection: 'programs', id, draft: false, locale, fallbackLocale: false, depth: 0, overrideAccess: true })) as Json
          if (!JSON.stringify(doc).includes('Beyond Ready')) continue
          const body = rename(eventBody(doc)) as Json
          await payload.update({ collection: 'programs', id, locale, draft: false, data: { ...body, _status: doc._status ?? 'published' } as never, depth: 0, overrideAccess: true })
          log(`programs ${id} ${locale}: renamed`)
        } catch (error) {
          log(`programs ${id} ${locale}: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
        }
      }
    }
  } catch (error) {
    log(`programs: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo.
}
