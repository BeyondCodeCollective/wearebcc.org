import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_footer_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"external" boolean
  );
  
  CREATE TABLE "pages_footer_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_events_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_events_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_events_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_events_hero_locales" (
  	"breadcrumb_label" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"note" varchar,
  	"board_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_session_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_session_list_locales" (
  	"filter_label" varchar,
  	"empty_text" varchar,
  	"empty_reset" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_event_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_event_archive_locales" (
  	"headline" varchar,
  	"note" varchar,
  	"status" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_email_signup_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_email_signup_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_email_signup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_email_signup_locales" (
  	"label" varchar,
  	"placeholder" varchar,
  	"submit" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_version_footer_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"external" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_version_footer_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_events_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_events_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_events_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_events_hero_locales" (
  	"breadcrumb_label" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"note" varchar,
  	"board_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_session_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_session_list_locales" (
  	"filter_label" varchar,
  	"empty_text" varchar,
  	"empty_reset" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_event_archive" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_event_archive_locales" (
  	"headline" varchar,
  	"note" varchar,
  	"status" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_email_signup_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_email_signup_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_email_signup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_email_signup_locales" (
  	"label" varchar,
  	"placeholder" varchar,
  	"submit" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "events" ADD COLUMN "page_hidden" varchar;
  ALTER TABLE "_events_v" ADD COLUMN "version_page_hidden" varchar;
  ALTER TABLE "pages_footer_links" ADD CONSTRAINT "pages_footer_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_footer_links_locales" ADD CONSTRAINT "pages_footer_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_footer_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_events_hero_breadcrumb" ADD CONSTRAINT "pages_blocks_events_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_events_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_events_hero_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_events_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_events_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_events_hero" ADD CONSTRAINT "pages_blocks_events_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_events_hero_locales" ADD CONSTRAINT "pages_blocks_events_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_events_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_session_list" ADD CONSTRAINT "pages_blocks_session_list_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_session_list" ADD CONSTRAINT "pages_blocks_session_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_session_list_locales" ADD CONSTRAINT "pages_blocks_session_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_session_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_archive" ADD CONSTRAINT "pages_blocks_event_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_archive_locales" ADD CONSTRAINT "pages_blocks_event_archive_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_archive"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_email_signup_headline" ADD CONSTRAINT "pages_blocks_email_signup_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_email_signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_email_signup_headline_locales" ADD CONSTRAINT "pages_blocks_email_signup_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_email_signup_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_email_signup" ADD CONSTRAINT "pages_blocks_email_signup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_email_signup_locales" ADD CONSTRAINT "pages_blocks_email_signup_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_email_signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_footer_links" ADD CONSTRAINT "_pages_v_version_footer_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_version_footer_links_locales" ADD CONSTRAINT "_pages_v_version_footer_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_version_footer_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_hero_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_events_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_events_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_hero_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_events_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_events_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_hero" ADD CONSTRAINT "_pages_v_blocks_events_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_events_hero_locales" ADD CONSTRAINT "_pages_v_blocks_events_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_events_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_session_list" ADD CONSTRAINT "_pages_v_blocks_session_list_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_session_list" ADD CONSTRAINT "_pages_v_blocks_session_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_session_list_locales" ADD CONSTRAINT "_pages_v_blocks_session_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_session_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_archive" ADD CONSTRAINT "_pages_v_blocks_event_archive_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_archive_locales" ADD CONSTRAINT "_pages_v_blocks_event_archive_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_archive"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_email_signup_headline" ADD CONSTRAINT "_pages_v_blocks_email_signup_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_email_signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_email_signup_headline_locales" ADD CONSTRAINT "_pages_v_blocks_email_signup_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_email_signup_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_email_signup" ADD CONSTRAINT "_pages_v_blocks_email_signup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_email_signup_locales" ADD CONSTRAINT "_pages_v_blocks_email_signup_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_email_signup"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_footer_links_order_idx" ON "pages_footer_links" USING btree ("_order");
  CREATE INDEX "pages_footer_links_parent_id_idx" ON "pages_footer_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_footer_links_locales_locale_parent_id_unique" ON "pages_footer_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_footer_links_locales_parent_id_idx" ON "pages_footer_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_events_hero_breadcrumb_order_idx" ON "pages_blocks_events_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_events_hero_breadcrumb_parent_id_idx" ON "pages_blocks_events_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_events_hero_breadcrumb_locales_locale_parent_id" ON "pages_blocks_events_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_events_hero_breadcrumb_locales_parent_id_idx" ON "pages_blocks_events_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_events_hero_order_idx" ON "pages_blocks_events_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_events_hero_parent_id_idx" ON "pages_blocks_events_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_events_hero_path_idx" ON "pages_blocks_events_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_events_hero_locales_locale_parent_id_unique" ON "pages_blocks_events_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_events_hero_locales_parent_id_idx" ON "pages_blocks_events_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_session_list_order_idx" ON "pages_blocks_session_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_session_list_parent_id_idx" ON "pages_blocks_session_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_session_list_path_idx" ON "pages_blocks_session_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_session_list_sticker_idx" ON "pages_blocks_session_list" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "pages_blocks_session_list_locales_locale_parent_id_unique" ON "pages_blocks_session_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_session_list_locales_parent_id_idx" ON "pages_blocks_session_list_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_archive_order_idx" ON "pages_blocks_event_archive" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_archive_parent_id_idx" ON "pages_blocks_event_archive" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_archive_path_idx" ON "pages_blocks_event_archive" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_event_archive_locales_locale_parent_id_unique" ON "pages_blocks_event_archive_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_event_archive_locales_parent_id_idx" ON "pages_blocks_event_archive_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_email_signup_headline_order_idx" ON "pages_blocks_email_signup_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_email_signup_headline_parent_id_idx" ON "pages_blocks_email_signup_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_email_signup_headline_locales_locale_parent_id_" ON "pages_blocks_email_signup_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_email_signup_headline_locales_parent_id_idx" ON "pages_blocks_email_signup_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_email_signup_order_idx" ON "pages_blocks_email_signup" USING btree ("_order");
  CREATE INDEX "pages_blocks_email_signup_parent_id_idx" ON "pages_blocks_email_signup" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_email_signup_path_idx" ON "pages_blocks_email_signup" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_email_signup_locales_locale_parent_id_unique" ON "pages_blocks_email_signup_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_email_signup_locales_parent_id_idx" ON "pages_blocks_email_signup_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_version_footer_links_order_idx" ON "_pages_v_version_footer_links" USING btree ("_order");
  CREATE INDEX "_pages_v_version_footer_links_parent_id_idx" ON "_pages_v_version_footer_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_version_footer_links_locales_locale_parent_id_uniqu" ON "_pages_v_version_footer_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_version_footer_links_locales_parent_id_idx" ON "_pages_v_version_footer_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_events_hero_breadcrumb_order_idx" ON "_pages_v_blocks_events_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_events_hero_breadcrumb_parent_id_idx" ON "_pages_v_blocks_events_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_events_hero_breadcrumb_locales_locale_parent" ON "_pages_v_blocks_events_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_events_hero_breadcrumb_locales_parent_id_idx" ON "_pages_v_blocks_events_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_events_hero_order_idx" ON "_pages_v_blocks_events_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_events_hero_parent_id_idx" ON "_pages_v_blocks_events_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_events_hero_path_idx" ON "_pages_v_blocks_events_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_events_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_events_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_events_hero_locales_parent_id_idx" ON "_pages_v_blocks_events_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_session_list_order_idx" ON "_pages_v_blocks_session_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_session_list_parent_id_idx" ON "_pages_v_blocks_session_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_session_list_path_idx" ON "_pages_v_blocks_session_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_session_list_sticker_idx" ON "_pages_v_blocks_session_list" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_session_list_locales_locale_parent_id_unique" ON "_pages_v_blocks_session_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_session_list_locales_parent_id_idx" ON "_pages_v_blocks_session_list_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_archive_order_idx" ON "_pages_v_blocks_event_archive" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_archive_parent_id_idx" ON "_pages_v_blocks_event_archive" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_archive_path_idx" ON "_pages_v_blocks_event_archive" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_event_archive_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_event_archive_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_event_archive_locales_parent_id_idx" ON "_pages_v_blocks_event_archive_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_email_signup_headline_order_idx" ON "_pages_v_blocks_email_signup_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_email_signup_headline_parent_id_idx" ON "_pages_v_blocks_email_signup_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_email_signup_headline_locales_locale_parent_" ON "_pages_v_blocks_email_signup_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_email_signup_headline_locales_parent_id_idx" ON "_pages_v_blocks_email_signup_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_email_signup_order_idx" ON "_pages_v_blocks_email_signup" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_email_signup_parent_id_idx" ON "_pages_v_blocks_email_signup" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_email_signup_path_idx" ON "_pages_v_blocks_email_signup" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_email_signup_locales_locale_parent_id_unique" ON "_pages_v_blocks_email_signup_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_email_signup_locales_parent_id_idx" ON "_pages_v_blocks_email_signup_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_footer_links" CASCADE;
  DROP TABLE "pages_footer_links_locales" CASCADE;
  DROP TABLE "pages_blocks_events_hero_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_events_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "pages_blocks_events_hero" CASCADE;
  DROP TABLE "pages_blocks_events_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_session_list" CASCADE;
  DROP TABLE "pages_blocks_session_list_locales" CASCADE;
  DROP TABLE "pages_blocks_event_archive" CASCADE;
  DROP TABLE "pages_blocks_event_archive_locales" CASCADE;
  DROP TABLE "pages_blocks_email_signup_headline" CASCADE;
  DROP TABLE "pages_blocks_email_signup_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_email_signup" CASCADE;
  DROP TABLE "pages_blocks_email_signup_locales" CASCADE;
  DROP TABLE "_pages_v_version_footer_links" CASCADE;
  DROP TABLE "_pages_v_version_footer_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_events_hero_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_events_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_events_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_events_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_session_list" CASCADE;
  DROP TABLE "_pages_v_blocks_session_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_event_archive" CASCADE;
  DROP TABLE "_pages_v_blocks_event_archive_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_email_signup_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_email_signup_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_email_signup" CASCADE;
  DROP TABLE "_pages_v_blocks_email_signup_locales" CASCADE;
  ALTER TABLE "events" DROP COLUMN "page_hidden";
  ALTER TABLE "_events_v" DROP COLUMN "version_page_hidden";`)
}
