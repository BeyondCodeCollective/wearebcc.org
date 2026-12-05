import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_media_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__media_v_version_brand" AS ENUM('bcc', 'bgc', 'shared');
  CREATE TYPE "public"."enum__media_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__media_v_published_locale" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum_header_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__header_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__header_v_published_locale" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum_footer_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__footer_v_published_locale" AS ENUM('en', 'es');
  CREATE TABLE "_media_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_brand" "enum__media_v_version_brand",
  	"version_source" varchar,
  	"version_alt" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__media_v_version_status" DEFAULT 'draft',
  	"version_url" varchar,
  	"version_thumbnail_u_r_l" varchar,
  	"version_filename" varchar,
  	"version_mime_type" varchar,
  	"version_filesize" numeric,
  	"version_width" numeric,
  	"version_height" numeric,
  	"version_focal_x" numeric,
  	"version_focal_y" numeric,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__media_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_header_v_version_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_header_v_version_strip_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_header_v_version_nav_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_header_v_version_nav_children_locales" (
  	"title" varchar,
  	"description" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_header_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_header_v_version_nav_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_header_v_version_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_header_v_version_quick_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_header_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_logo_id" integer,
  	"version__status" "enum__header_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__header_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_header_v_locales" (
  	"version_home_label" varchar,
  	"version_nav_label" varchar,
  	"version_menu_label" varchar,
  	"version_cta_label" varchar,
  	"version_cta_href" varchar,
  	"version_donate_label" varchar,
  	"version_donate_href" varchar,
  	"version_campaign" varchar,
  	"version_languages_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"external" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_columns_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_contact_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_contact_address_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v_version_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_footer_v_version_legal_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_footer_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_logo_id" integer,
  	"version__status" "enum__footer_v_version_status" DEFAULT 'draft',
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__footer_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_footer_v_locales" (
  	"version_tagline" varchar,
  	"version_nav_label" varchar,
  	"version_contact_title" varchar,
  	"version_contact_phone_label" varchar,
  	"version_contact_phone_href" varchar,
  	"version_contact_email_label" varchar,
  	"version_contact_email_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "media" ALTER COLUMN "brand" DROP NOT NULL;
  ALTER TABLE "header_strip_locales" ALTER COLUMN "text" DROP NOT NULL;
  ALTER TABLE "header_nav_children_locales" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "header_nav_children_locales" ALTER COLUMN "description" DROP NOT NULL;
  ALTER TABLE "header_nav_children_locales" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header_nav_locales" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "header_nav_locales" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header_quick_links_locales" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "header_quick_links_locales" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "logo_id" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "home_label" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "nav_label" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "menu_label" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "cta_label" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "cta_href" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "donate_label" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "donate_href" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "campaign" DROP NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "languages_label" DROP NOT NULL;
  ALTER TABLE "footer_columns_links_locales" ALTER COLUMN "label" DROP NOT NULL;
  ALTER TABLE "footer_columns_links_locales" ALTER COLUMN "href" DROP NOT NULL;
  ALTER TABLE "footer_columns_locales" ALTER COLUMN "title" DROP NOT NULL;
  ALTER TABLE "footer_contact_address_locales" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "footer_legal_locales" ALTER COLUMN "line" DROP NOT NULL;
  ALTER TABLE "footer" ALTER COLUMN "logo_id" DROP NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "tagline" DROP NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "nav_label" DROP NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_title" DROP NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_phone_label" DROP NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_phone_href" DROP NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_email_label" DROP NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_email_href" DROP NOT NULL;
  ALTER TABLE "_pages_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "_news_v" ADD COLUMN "autosave" boolean;
  ALTER TABLE "media" ADD COLUMN "_status" "enum_media_status" DEFAULT 'draft';
  ALTER TABLE "header" ADD COLUMN "_status" "enum_header_status" DEFAULT 'draft';
  ALTER TABLE "footer" ADD COLUMN "_status" "enum_footer_status" DEFAULT 'draft';
-- Everything that exists today is live, so it stays published. Only new uploads start as drafts.
UPDATE "media" SET "_status" = 'published';
UPDATE "header" SET "_status" = 'published';
UPDATE "footer" SET "_status" = 'published';
  ALTER TABLE "_media_v" ADD CONSTRAINT "_media_v_parent_id_media_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_header_v_version_strip" ADD CONSTRAINT "_header_v_version_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_strip_locales" ADD CONSTRAINT "_header_v_version_strip_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v_version_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav_children" ADD CONSTRAINT "_header_v_version_nav_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v_version_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav_children_locales" ADD CONSTRAINT "_header_v_version_nav_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v_version_nav_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav" ADD CONSTRAINT "_header_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_nav_locales" ADD CONSTRAINT "_header_v_version_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v_version_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_quick_links" ADD CONSTRAINT "_header_v_version_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v_version_quick_links_locales" ADD CONSTRAINT "_header_v_version_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v_version_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_header_v" ADD CONSTRAINT "_header_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_header_v_locales" ADD CONSTRAINT "_header_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_header_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns_links" ADD CONSTRAINT "_footer_v_version_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns_links_locales" ADD CONSTRAINT "_footer_v_version_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns" ADD CONSTRAINT "_footer_v_version_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_columns_locales" ADD CONSTRAINT "_footer_v_version_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_contact_address" ADD CONSTRAINT "_footer_v_version_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_contact_address_locales" ADD CONSTRAINT "_footer_v_version_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_contact_address"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_legal" ADD CONSTRAINT "_footer_v_version_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v_version_legal_locales" ADD CONSTRAINT "_footer_v_version_legal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v_version_legal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_footer_v" ADD CONSTRAINT "_footer_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_footer_v_locales" ADD CONSTRAINT "_footer_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footer_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_media_v_parent_idx" ON "_media_v" USING btree ("parent_id");
  CREATE INDEX "_media_v_version_version_source_idx" ON "_media_v" USING btree ("version_source");
  CREATE INDEX "_media_v_version_version_updated_at_idx" ON "_media_v" USING btree ("version_updated_at");
  CREATE INDEX "_media_v_version_version_created_at_idx" ON "_media_v" USING btree ("version_created_at");
  CREATE INDEX "_media_v_version_version__status_idx" ON "_media_v" USING btree ("version__status");
  CREATE INDEX "_media_v_version_version_filename_idx" ON "_media_v" USING btree ("version_filename");
  CREATE INDEX "_media_v_created_at_idx" ON "_media_v" USING btree ("created_at");
  CREATE INDEX "_media_v_updated_at_idx" ON "_media_v" USING btree ("updated_at");
  CREATE INDEX "_media_v_snapshot_idx" ON "_media_v" USING btree ("snapshot");
  CREATE INDEX "_media_v_published_locale_idx" ON "_media_v" USING btree ("published_locale");
  CREATE INDEX "_media_v_latest_idx" ON "_media_v" USING btree ("latest");
  CREATE INDEX "_header_v_version_strip_order_idx" ON "_header_v_version_strip" USING btree ("_order");
  CREATE INDEX "_header_v_version_strip_parent_id_idx" ON "_header_v_version_strip" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_header_v_version_strip_locales_locale_parent_id_unique" ON "_header_v_version_strip_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_version_strip_locales_parent_id_idx" ON "_header_v_version_strip_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_nav_children_order_idx" ON "_header_v_version_nav_children" USING btree ("_order");
  CREATE INDEX "_header_v_version_nav_children_parent_id_idx" ON "_header_v_version_nav_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_header_v_version_nav_children_locales_locale_parent_id_uniq" ON "_header_v_version_nav_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_version_nav_children_locales_parent_id_idx" ON "_header_v_version_nav_children_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_nav_order_idx" ON "_header_v_version_nav" USING btree ("_order");
  CREATE INDEX "_header_v_version_nav_parent_id_idx" ON "_header_v_version_nav" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_header_v_version_nav_locales_locale_parent_id_unique" ON "_header_v_version_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_version_nav_locales_parent_id_idx" ON "_header_v_version_nav_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_quick_links_order_idx" ON "_header_v_version_quick_links" USING btree ("_order");
  CREATE INDEX "_header_v_version_quick_links_parent_id_idx" ON "_header_v_version_quick_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_header_v_version_quick_links_locales_locale_parent_id_uniqu" ON "_header_v_version_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_version_quick_links_locales_parent_id_idx" ON "_header_v_version_quick_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_header_v_version_version_logo_idx" ON "_header_v" USING btree ("version_logo_id");
  CREATE INDEX "_header_v_version_version__status_idx" ON "_header_v" USING btree ("version__status");
  CREATE INDEX "_header_v_created_at_idx" ON "_header_v" USING btree ("created_at");
  CREATE INDEX "_header_v_updated_at_idx" ON "_header_v" USING btree ("updated_at");
  CREATE INDEX "_header_v_snapshot_idx" ON "_header_v" USING btree ("snapshot");
  CREATE INDEX "_header_v_published_locale_idx" ON "_header_v" USING btree ("published_locale");
  CREATE INDEX "_header_v_latest_idx" ON "_header_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_header_v_locales_locale_parent_id_unique" ON "_header_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_header_v_locales_parent_id_idx" ON "_header_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_columns_links_order_idx" ON "_footer_v_version_columns_links" USING btree ("_order");
  CREATE INDEX "_footer_v_version_columns_links_parent_id_idx" ON "_footer_v_version_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_columns_links_locales_locale_parent_id_uni" ON "_footer_v_version_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_columns_links_locales_parent_id_idx" ON "_footer_v_version_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_columns_order_idx" ON "_footer_v_version_columns" USING btree ("_order");
  CREATE INDEX "_footer_v_version_columns_parent_id_idx" ON "_footer_v_version_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_columns_locales_locale_parent_id_unique" ON "_footer_v_version_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_columns_locales_parent_id_idx" ON "_footer_v_version_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_contact_address_order_idx" ON "_footer_v_version_contact_address" USING btree ("_order");
  CREATE INDEX "_footer_v_version_contact_address_parent_id_idx" ON "_footer_v_version_contact_address" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_contact_address_locales_locale_parent_id_u" ON "_footer_v_version_contact_address_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_contact_address_locales_parent_id_idx" ON "_footer_v_version_contact_address_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_legal_order_idx" ON "_footer_v_version_legal" USING btree ("_order");
  CREATE INDEX "_footer_v_version_legal_parent_id_idx" ON "_footer_v_version_legal" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_footer_v_version_legal_locales_locale_parent_id_unique" ON "_footer_v_version_legal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_version_legal_locales_parent_id_idx" ON "_footer_v_version_legal_locales" USING btree ("_parent_id");
  CREATE INDEX "_footer_v_version_version_logo_idx" ON "_footer_v" USING btree ("version_logo_id");
  CREATE INDEX "_footer_v_version_version__status_idx" ON "_footer_v" USING btree ("version__status");
  CREATE INDEX "_footer_v_created_at_idx" ON "_footer_v" USING btree ("created_at");
  CREATE INDEX "_footer_v_updated_at_idx" ON "_footer_v" USING btree ("updated_at");
  CREATE INDEX "_footer_v_snapshot_idx" ON "_footer_v" USING btree ("snapshot");
  CREATE INDEX "_footer_v_published_locale_idx" ON "_footer_v" USING btree ("published_locale");
  CREATE INDEX "_footer_v_latest_idx" ON "_footer_v" USING btree ("latest");
  CREATE UNIQUE INDEX "_footer_v_locales_locale_parent_id_unique" ON "_footer_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_footer_v_locales_parent_id_idx" ON "_footer_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_autosave_idx" ON "_pages_v" USING btree ("autosave");
  CREATE INDEX "_news_v_autosave_idx" ON "_news_v" USING btree ("autosave");
  CREATE INDEX "media__status_idx" ON "media" USING btree ("_status");
  CREATE INDEX "header__status_idx" ON "header" USING btree ("_status");
  CREATE INDEX "footer__status_idx" ON "footer" USING btree ("_status");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "_media_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_strip_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav_children_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_nav_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_version_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_header_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_columns_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_contact_address" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_contact_address_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_legal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_version_legal_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_footer_v_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "_media_v" CASCADE;
  DROP TABLE "_header_v_version_strip" CASCADE;
  DROP TABLE "_header_v_version_strip_locales" CASCADE;
  DROP TABLE "_header_v_version_nav_children" CASCADE;
  DROP TABLE "_header_v_version_nav_children_locales" CASCADE;
  DROP TABLE "_header_v_version_nav" CASCADE;
  DROP TABLE "_header_v_version_nav_locales" CASCADE;
  DROP TABLE "_header_v_version_quick_links" CASCADE;
  DROP TABLE "_header_v_version_quick_links_locales" CASCADE;
  DROP TABLE "_header_v" CASCADE;
  DROP TABLE "_header_v_locales" CASCADE;
  DROP TABLE "_footer_v_version_columns_links" CASCADE;
  DROP TABLE "_footer_v_version_columns_links_locales" CASCADE;
  DROP TABLE "_footer_v_version_columns" CASCADE;
  DROP TABLE "_footer_v_version_columns_locales" CASCADE;
  DROP TABLE "_footer_v_version_contact_address" CASCADE;
  DROP TABLE "_footer_v_version_contact_address_locales" CASCADE;
  DROP TABLE "_footer_v_version_legal" CASCADE;
  DROP TABLE "_footer_v_version_legal_locales" CASCADE;
  DROP TABLE "_footer_v" CASCADE;
  DROP TABLE "_footer_v_locales" CASCADE;
  DROP INDEX "_pages_v_autosave_idx";
  DROP INDEX "_news_v_autosave_idx";
  DROP INDEX "media__status_idx";
  DROP INDEX "header__status_idx";
  DROP INDEX "footer__status_idx";
  ALTER TABLE "media" ALTER COLUMN "brand" SET NOT NULL;
  ALTER TABLE "header_strip_locales" ALTER COLUMN "text" SET NOT NULL;
  ALTER TABLE "header_nav_children_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "header_nav_children_locales" ALTER COLUMN "description" SET NOT NULL;
  ALTER TABLE "header_nav_children_locales" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header_nav_locales" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "header_nav_locales" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header_quick_links_locales" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "header_quick_links_locales" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "header" ALTER COLUMN "logo_id" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "home_label" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "nav_label" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "menu_label" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "cta_label" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "cta_href" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "donate_label" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "donate_href" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "campaign" SET NOT NULL;
  ALTER TABLE "header_locales" ALTER COLUMN "languages_label" SET NOT NULL;
  ALTER TABLE "footer_columns_links_locales" ALTER COLUMN "label" SET NOT NULL;
  ALTER TABLE "footer_columns_links_locales" ALTER COLUMN "href" SET NOT NULL;
  ALTER TABLE "footer_columns_locales" ALTER COLUMN "title" SET NOT NULL;
  ALTER TABLE "footer_contact_address_locales" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "footer_legal_locales" ALTER COLUMN "line" SET NOT NULL;
  ALTER TABLE "footer" ALTER COLUMN "logo_id" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "tagline" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "nav_label" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_title" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_phone_label" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_phone_href" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_email_label" SET NOT NULL;
  ALTER TABLE "footer_locales" ALTER COLUMN "contact_email_href" SET NOT NULL;
  ALTER TABLE "_pages_v" DROP COLUMN "autosave";
  ALTER TABLE "_news_v" DROP COLUMN "autosave";
  ALTER TABLE "media" DROP COLUMN "_status";
  ALTER TABLE "header" DROP COLUMN "_status";
  ALTER TABLE "footer" DROP COLUMN "_status";
  DROP TYPE "public"."enum_media_status";
  DROP TYPE "public"."enum__media_v_version_brand";
  DROP TYPE "public"."enum__media_v_version_status";
  DROP TYPE "public"."enum__media_v_published_locale";
  DROP TYPE "public"."enum_header_status";
  DROP TYPE "public"."enum__header_v_version_status";
  DROP TYPE "public"."enum__header_v_published_locale";
  DROP TYPE "public"."enum_footer_status";
  DROP TYPE "public"."enum__footer_v_version_status";
  DROP TYPE "public"."enum__footer_v_published_locale";`)
}
