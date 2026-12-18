import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_code_along_hero_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_breadcrumb_locales" CASCADE;
  ALTER TABLE "pages_blocks_code_along_hero_locales" DROP COLUMN "breadcrumb_label";
  ALTER TABLE "_pages_v_blocks_code_along_hero_locales" DROP COLUMN "breadcrumb_label";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_code_along_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_code_along_hero_locales" ADD COLUMN "breadcrumb_label" varchar;
  ALTER TABLE "_pages_v_blocks_code_along_hero_locales" ADD COLUMN "breadcrumb_label" varchar;
  ALTER TABLE "pages_blocks_code_along_hero_breadcrumb" ADD CONSTRAINT "pages_blocks_code_along_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_code_along_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_breadcrumb_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_code_along_hero_breadcrumb_order_idx" ON "pages_blocks_code_along_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_hero_breadcrumb_parent_id_idx" ON "pages_blocks_code_along_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_hero_breadcrumb_locales_locale_paren" ON "pages_blocks_code_along_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_breadcrumb_locales_parent_i_idx" ON "pages_blocks_code_along_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_order_idx" ON "_pages_v_blocks_code_along_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_parent_id_idx" ON "_pages_v_blocks_code_along_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_locales_locale_pa" ON "_pages_v_blocks_code_along_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_locales_paren_idx" ON "_pages_v_blocks_code_along_hero_breadcrumb_locales" USING btree ("_parent_id");`)
}
