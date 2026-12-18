import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { up as followUp } from './20261218_040000_header_footer_codealong_youtube'

/**
 * Re-runs 20261218_040000 with the fixed lookup. The first runs found no header or footer because
 * the documents were read from the versions table only (draft: true), and these two were never
 * saved with a version row. eachDoc now reads the main table too. Idempotent, never throws.
 */
export async function up(args: Pick<MigrateUpArgs, 'payload' | 'req'>): Promise<void> {
  await followUp(args)
}

export async function down({}: MigrateDownArgs): Promise<void> {
  // Data fix: nothing to undo.
}
