import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_who_for_audiences_key" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TYPE "public"."enum_pages_blocks_who_for_initial" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TYPE "public"."enum__pages_v_blocks_who_for_audiences_key" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TYPE "public"."enum__pages_v_blocks_who_for_initial" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TABLE "pages_blocks_partner_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_hero_locales" (
  	"breadcrumb_aria_label" varchar,
  	"breadcrumb_home_label" varchar,
  	"breadcrumb_home_href" varchar,
  	"breadcrumb_current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_company_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric DEFAULT 44
  );
  
  CREATE TABLE "pages_blocks_company" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_company_locales" (
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_who_for_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_pages_blocks_who_for_audiences_key",
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_who_for_audiences_locales" (
  	"label" varchar,
  	"head" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_who_for" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"initial" "enum_pages_blocks_who_for_initial" DEFAULT 'employer',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_who_for_locales" (
  	"headline" varchar,
  	"group_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_intro_locales" (
  	"text" varchar,
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_address_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_form_want_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_form_want_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_contact_locales" (
  	"form_aria_label" varchar,
  	"form_name_label" varchar,
  	"form_organization_label" varchar,
  	"form_email_label" varchar,
  	"form_email_placeholder" varchar,
  	"form_want_label" varchar,
  	"form_message_label" varchar,
  	"form_submit" varchar,
  	"form_success" varchar,
  	"form_success_body" varchar,
  	"form_error" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_hero_locales" (
  	"breadcrumb_aria_label" varchar,
  	"breadcrumb_home_label" varchar,
  	"breadcrumb_home_href" varchar,
  	"breadcrumb_current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_company_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric DEFAULT 44,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_company" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_company_locales" (
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_who_for_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" "enum__pages_v_blocks_who_for_audiences_key",
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_who_for_audiences_locales" (
  	"label" varchar,
  	"head" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_who_for" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"initial" "enum__pages_v_blocks_who_for_initial" DEFAULT 'employer',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_who_for_locales" (
  	"headline" varchar,
  	"group_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_intro" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_intro_locales" (
  	"text" varchar,
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_address_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_form_want_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_form_want_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_locales" (
  	"form_aria_label" varchar,
  	"form_name_label" varchar,
  	"form_organization_label" varchar,
  	"form_email_label" varchar,
  	"form_email_placeholder" varchar,
  	"form_want_label" varchar,
  	"form_message_label" varchar,
  	"form_submit" varchar,
  	"form_success" varchar,
  	"form_success_body" varchar,
  	"form_error" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_partner_hero_headline" ADD CONSTRAINT "pages_blocks_partner_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_hero_headline_locales" ADD CONSTRAINT "pages_blocks_partner_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_hero" ADD CONSTRAINT "pages_blocks_partner_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_hero_locales" ADD CONSTRAINT "pages_blocks_partner_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_company_logos" ADD CONSTRAINT "pages_blocks_company_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_company_logos" ADD CONSTRAINT "pages_blocks_company_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_company" ADD CONSTRAINT "pages_blocks_company_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_company_locales" ADD CONSTRAINT "pages_blocks_company_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_who_for_audiences" ADD CONSTRAINT "pages_blocks_who_for_audiences_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_who_for_audiences" ADD CONSTRAINT "pages_blocks_who_for_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_who_for"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_who_for_audiences_locales" ADD CONSTRAINT "pages_blocks_who_for_audiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_who_for_audiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_who_for" ADD CONSTRAINT "pages_blocks_who_for_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_who_for_locales" ADD CONSTRAINT "pages_blocks_who_for_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_who_for"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_headline" ADD CONSTRAINT "pages_blocks_partner_contact_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_headline_locales" ADD CONSTRAINT "pages_blocks_partner_contact_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_intro" ADD CONSTRAINT "pages_blocks_partner_contact_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_intro_locales" ADD CONSTRAINT "pages_blocks_partner_contact_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_address" ADD CONSTRAINT "pages_blocks_partner_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_address_locales" ADD CONSTRAINT "pages_blocks_partner_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_address"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_form_want_options" ADD CONSTRAINT "pages_blocks_partner_contact_form_want_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_form_want_options_locales" ADD CONSTRAINT "pages_blocks_partner_contact_form_want_options_locales_pa_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_form_want_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact" ADD CONSTRAINT "pages_blocks_partner_contact_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact" ADD CONSTRAINT "pages_blocks_partner_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_locales" ADD CONSTRAINT "pages_blocks_partner_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero_headline" ADD CONSTRAINT "_pages_v_blocks_partner_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_partner_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero" ADD CONSTRAINT "_pages_v_blocks_partner_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero_locales" ADD CONSTRAINT "_pages_v_blocks_partner_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_company_logos" ADD CONSTRAINT "_pages_v_blocks_company_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_company_logos" ADD CONSTRAINT "_pages_v_blocks_company_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_company" ADD CONSTRAINT "_pages_v_blocks_company_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_company_locales" ADD CONSTRAINT "_pages_v_blocks_company_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_who_for_audiences" ADD CONSTRAINT "_pages_v_blocks_who_for_audiences_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_who_for_audiences" ADD CONSTRAINT "_pages_v_blocks_who_for_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_who_for"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_who_for_audiences_locales" ADD CONSTRAINT "_pages_v_blocks_who_for_audiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_who_for_audiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_who_for" ADD CONSTRAINT "_pages_v_blocks_who_for_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_who_for_locales" ADD CONSTRAINT "_pages_v_blocks_who_for_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_who_for"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_headline" ADD CONSTRAINT "_pages_v_blocks_partner_contact_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_headline_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_headline_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_intro" ADD CONSTRAINT "_pages_v_blocks_partner_contact_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_intro_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_address" ADD CONSTRAINT "_pages_v_blocks_partner_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_address_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_address"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_form_want_options" ADD CONSTRAINT "_pages_v_blocks_partner_contact_form_want_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_form_want_options_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_form_want_options_locales_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_form_want_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact" ADD CONSTRAINT "_pages_v_blocks_partner_contact_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact" ADD CONSTRAINT "_pages_v_blocks_partner_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_partner_hero_headline_order_idx" ON "pages_blocks_partner_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_hero_headline_parent_id_idx" ON "pages_blocks_partner_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_hero_headline_locales_locale_parent_id_" ON "pages_blocks_partner_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_headline_locales_parent_id_idx" ON "pages_blocks_partner_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_order_idx" ON "pages_blocks_partner_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_hero_parent_id_idx" ON "pages_blocks_partner_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_path_idx" ON "pages_blocks_partner_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_partner_hero_locales_locale_parent_id_unique" ON "pages_blocks_partner_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_locales_parent_id_idx" ON "pages_blocks_partner_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_company_logos_order_idx" ON "pages_blocks_company_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_company_logos_parent_id_idx" ON "pages_blocks_company_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_company_logos_logo_idx" ON "pages_blocks_company_logos" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_company_order_idx" ON "pages_blocks_company" USING btree ("_order");
  CREATE INDEX "pages_blocks_company_parent_id_idx" ON "pages_blocks_company" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_company_path_idx" ON "pages_blocks_company" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_company_locales_locale_parent_id_unique" ON "pages_blocks_company_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_company_locales_parent_id_idx" ON "pages_blocks_company_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_who_for_audiences_order_idx" ON "pages_blocks_who_for_audiences" USING btree ("_order");
  CREATE INDEX "pages_blocks_who_for_audiences_parent_id_idx" ON "pages_blocks_who_for_audiences" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_who_for_audiences_image_idx" ON "pages_blocks_who_for_audiences" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_who_for_audiences_locales_locale_parent_id_uniq" ON "pages_blocks_who_for_audiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_who_for_audiences_locales_parent_id_idx" ON "pages_blocks_who_for_audiences_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_who_for_order_idx" ON "pages_blocks_who_for" USING btree ("_order");
  CREATE INDEX "pages_blocks_who_for_parent_id_idx" ON "pages_blocks_who_for" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_who_for_path_idx" ON "pages_blocks_who_for" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_who_for_locales_locale_parent_id_unique" ON "pages_blocks_who_for_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_who_for_locales_parent_id_idx" ON "pages_blocks_who_for_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_headline_order_idx" ON "pages_blocks_partner_contact_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_contact_headline_parent_id_idx" ON "pages_blocks_partner_contact_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_contact_headline_locales_locale_parent_" ON "pages_blocks_partner_contact_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_headline_locales_parent_id_idx" ON "pages_blocks_partner_contact_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_intro_order_idx" ON "pages_blocks_partner_contact_intro" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_contact_intro_parent_id_idx" ON "pages_blocks_partner_contact_intro" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_contact_intro_locales_locale_parent_id_" ON "pages_blocks_partner_contact_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_intro_locales_parent_id_idx" ON "pages_blocks_partner_contact_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_address_order_idx" ON "pages_blocks_partner_contact_address" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_contact_address_parent_id_idx" ON "pages_blocks_partner_contact_address" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_contact_address_locales_locale_parent_i" ON "pages_blocks_partner_contact_address_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_address_locales_parent_id_idx" ON "pages_blocks_partner_contact_address_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_form_want_options_order_idx" ON "pages_blocks_partner_contact_form_want_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_contact_form_want_options_parent_id_idx" ON "pages_blocks_partner_contact_form_want_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_contact_form_want_options_locales_local" ON "pages_blocks_partner_contact_form_want_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_form_want_options_locales_p_idx" ON "pages_blocks_partner_contact_form_want_options_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_order_idx" ON "pages_blocks_partner_contact" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_contact_parent_id_idx" ON "pages_blocks_partner_contact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_path_idx" ON "pages_blocks_partner_contact" USING btree ("_path");
  CREATE INDEX "pages_blocks_partner_contact_sticker_idx" ON "pages_blocks_partner_contact" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_contact_locales_locale_parent_id_unique" ON "pages_blocks_partner_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_locales_parent_id_idx" ON "pages_blocks_partner_contact_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_headline_order_idx" ON "_pages_v_blocks_partner_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_hero_headline_parent_id_idx" ON "_pages_v_blocks_partner_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_hero_headline_locales_locale_parent_" ON "_pages_v_blocks_partner_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_partner_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_order_idx" ON "_pages_v_blocks_partner_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_hero_parent_id_idx" ON "_pages_v_blocks_partner_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_path_idx" ON "_pages_v_blocks_partner_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_partner_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_locales_parent_id_idx" ON "_pages_v_blocks_partner_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_company_logos_order_idx" ON "_pages_v_blocks_company_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_company_logos_parent_id_idx" ON "_pages_v_blocks_company_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_company_logos_logo_idx" ON "_pages_v_blocks_company_logos" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_company_order_idx" ON "_pages_v_blocks_company" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_company_parent_id_idx" ON "_pages_v_blocks_company" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_company_path_idx" ON "_pages_v_blocks_company" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_company_locales_locale_parent_id_unique" ON "_pages_v_blocks_company_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_company_locales_parent_id_idx" ON "_pages_v_blocks_company_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_who_for_audiences_order_idx" ON "_pages_v_blocks_who_for_audiences" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_who_for_audiences_parent_id_idx" ON "_pages_v_blocks_who_for_audiences" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_who_for_audiences_image_idx" ON "_pages_v_blocks_who_for_audiences" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_who_for_audiences_locales_locale_parent_id_u" ON "_pages_v_blocks_who_for_audiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_who_for_audiences_locales_parent_id_idx" ON "_pages_v_blocks_who_for_audiences_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_who_for_order_idx" ON "_pages_v_blocks_who_for" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_who_for_parent_id_idx" ON "_pages_v_blocks_who_for" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_who_for_path_idx" ON "_pages_v_blocks_who_for" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_who_for_locales_locale_parent_id_unique" ON "_pages_v_blocks_who_for_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_who_for_locales_parent_id_idx" ON "_pages_v_blocks_who_for_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_headline_order_idx" ON "_pages_v_blocks_partner_contact_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_contact_headline_parent_id_idx" ON "_pages_v_blocks_partner_contact_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_contact_headline_locales_locale_pare" ON "_pages_v_blocks_partner_contact_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_headline_locales_parent__idx" ON "_pages_v_blocks_partner_contact_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_intro_order_idx" ON "_pages_v_blocks_partner_contact_intro" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_contact_intro_parent_id_idx" ON "_pages_v_blocks_partner_contact_intro" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_contact_intro_locales_locale_parent_" ON "_pages_v_blocks_partner_contact_intro_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_intro_locales_parent_id_idx" ON "_pages_v_blocks_partner_contact_intro_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_address_order_idx" ON "_pages_v_blocks_partner_contact_address" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_contact_address_parent_id_idx" ON "_pages_v_blocks_partner_contact_address" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_contact_address_locales_locale_paren" ON "_pages_v_blocks_partner_contact_address_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_address_locales_parent_i_idx" ON "_pages_v_blocks_partner_contact_address_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_form_want_options_order_idx" ON "_pages_v_blocks_partner_contact_form_want_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_contact_form_want_options_parent_id_idx" ON "_pages_v_blocks_partner_contact_form_want_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_contact_form_want_options_locales_lo" ON "_pages_v_blocks_partner_contact_form_want_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_form_want_options_locale_idx" ON "_pages_v_blocks_partner_contact_form_want_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_order_idx" ON "_pages_v_blocks_partner_contact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_contact_parent_id_idx" ON "_pages_v_blocks_partner_contact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_path_idx" ON "_pages_v_blocks_partner_contact" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_partner_contact_sticker_idx" ON "_pages_v_blocks_partner_contact" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_contact_locales_locale_parent_id_uni" ON "_pages_v_blocks_partner_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_locales_parent_id_idx" ON "_pages_v_blocks_partner_contact_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_partner_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_partner_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_hero" CASCADE;
  DROP TABLE "pages_blocks_partner_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_company_logos" CASCADE;
  DROP TABLE "pages_blocks_company" CASCADE;
  DROP TABLE "pages_blocks_company_locales" CASCADE;
  DROP TABLE "pages_blocks_who_for_audiences" CASCADE;
  DROP TABLE "pages_blocks_who_for_audiences_locales" CASCADE;
  DROP TABLE "pages_blocks_who_for" CASCADE;
  DROP TABLE "pages_blocks_who_for_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_headline" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_intro" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_intro_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_address" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_address_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_form_want_options" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_form_want_options_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_company_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_company" CASCADE;
  DROP TABLE "_pages_v_blocks_company_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_who_for_audiences" CASCADE;
  DROP TABLE "_pages_v_blocks_who_for_audiences_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_who_for" CASCADE;
  DROP TABLE "_pages_v_blocks_who_for_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_intro_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_address" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_address_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_form_want_options" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_form_want_options_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_locales" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_who_for_audiences_key";
  DROP TYPE "public"."enum_pages_blocks_who_for_initial";
  DROP TYPE "public"."enum__pages_v_blocks_who_for_audiences_key";
  DROP TYPE "public"."enum__pages_v_blocks_who_for_initial";`)
}
