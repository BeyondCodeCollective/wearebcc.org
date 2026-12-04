import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ALTER COLUMN "site" DROP DEFAULT;
  ALTER TABLE "_pages_v" ALTER COLUMN "version_site" DROP DEFAULT;
  ALTER TABLE "events" ALTER COLUMN "site" DROP DEFAULT;
  ALTER TABLE "_events_v" ALTER COLUMN "version_site" DROP DEFAULT;
  ALTER TABLE "programs" ALTER COLUMN "site" DROP DEFAULT;
  ALTER TABLE "_programs_v" ALTER COLUMN "version_site" DROP DEFAULT;
  ALTER TABLE "news" ALTER COLUMN "site" DROP DEFAULT;
  ALTER TABLE "_news_v" ALTER COLUMN "version_site" DROP DEFAULT;
  ALTER TABLE "media" ALTER COLUMN "brand" DROP DEFAULT;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages" ALTER COLUMN "site" SET DEFAULT 'bcc';
  ALTER TABLE "_pages_v" ALTER COLUMN "version_site" SET DEFAULT 'bcc';
  ALTER TABLE "events" ALTER COLUMN "site" SET DEFAULT 'bcc';
  ALTER TABLE "_events_v" ALTER COLUMN "version_site" SET DEFAULT 'bcc';
  ALTER TABLE "programs" ALTER COLUMN "site" SET DEFAULT 'bcc';
  ALTER TABLE "_programs_v" ALTER COLUMN "version_site" SET DEFAULT 'bcc';
  ALTER TABLE "news" ALTER COLUMN "site" SET DEFAULT 'bcc';
  ALTER TABLE "_news_v" ALTER COLUMN "version_site" SET DEFAULT 'bcc';
  ALTER TABLE "media" ALTER COLUMN "brand" SET DEFAULT 'bcc';`)
}
