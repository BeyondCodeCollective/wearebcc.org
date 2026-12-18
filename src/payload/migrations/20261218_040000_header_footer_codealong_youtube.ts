import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { eachDoc, moveFirst, YOUTUBE_HREF } from './20261218_030000_home_codealong_first_footer_youtube'

/**
 * Follow-up to 20261218_030000: on production that migration found no header or footer, because
 * their `site` value is not 'bcc' there. This one does not filter by site. It finds the documents
 * by their content instead: the nav item that holds the Programs menu, and the footer column that
 * holds the bcc LinkedIn link (so the bgc footer is never touched). Both steps are idempotent and
 * never throw.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Json = Record<string, any>
const log = (message: string) => console.log(`[header-footer-fix] ${message}`)
const isCodeAlong = (c: Json) => c?.title === 'Code Along Beyond' || /code-along/.test(String(c?.href ?? ''))
const isBccLinkedIn = (l: Json) => String(l?.href ?? '').includes('linkedin.com/company/beyond-code-collective')

export async function up(args: Pick<MigrateUpArgs, 'payload' | 'req'>): Promise<void> {
  try {
    await eachDoc(args, 'headers', {}, (doc) => {
      let changed = false
      for (const item of doc.nav ?? []) if (moveFirst(item.children as Json[], isCodeAlong)) changed = true
      return changed
    })
  } catch (error) {
    log(`headers: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }
  try {
    await eachDoc(args, 'footers', {}, (doc) => {
      const column = (doc.columns ?? []).find((c: Json) => (c.links ?? []).some(isBccLinkedIn))
      if (!column || column.links.some((l: Json) => l?.href === YOUTUBE_HREF)) return false
      const at = column.links.findIndex(isBccLinkedIn)
      column.links.splice(at + 1, 0, { label: 'YouTube', href: YOUTUBE_HREF, external: true })
      return true
    })
  } catch (error) {
    log(`footers: skipped after an error: ${error instanceof Error ? error.message.slice(0, 200) : 'unknown'}`)
  }
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo.
}
