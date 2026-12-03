import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_signup_tiles_tiles_surface" AS ENUM('cobalt', 'forest');
  CREATE TYPE "public"."enum__pages_v_blocks_signup_tiles_tiles_surface" AS ENUM('cobalt', 'forest');
  CREATE TABLE "pages_blocks_signup_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_signup_breadcrumb_locales" (
  	"aria_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "signup_form_fields_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "signup_form_fields_interest_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "signup_form_fields_language_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "signup_form_fields_language_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "signup_form" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "signup_form_locales" (
  	"aria_label" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"words_intro" varchar,
  	"words_want" varchar,
  	"words_place" varchar,
  	"words_city_end" varchar,
  	"words_write" varchar,
  	"words_at" varchar,
  	"words_end" varchar,
  	"fields_name_label" varchar,
  	"fields_name_placeholder" varchar,
  	"fields_email_label" varchar,
  	"fields_email_placeholder" varchar,
  	"fields_interest_label" varchar,
  	"fields_city_label" varchar,
  	"fields_city_placeholder" varchar,
  	"fields_language_label" varchar,
  	"submit" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_signup_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_signup_steps_steps_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_signup_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_signup_steps_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_signup_tiles_tiles_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_signup_tiles_tiles_lines_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_signup_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_signup_tiles_tiles_surface"
  );
  
  CREATE TABLE "pages_blocks_signup_tiles_tiles_locales" (
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_signup_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_breadcrumb_locales" (
  	"aria_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_signup_form_v_fields_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_signup_form_v_fields_interest_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_signup_form_v_fields_language_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_signup_form_v_fields_language_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_signup_form_v" (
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
  
  CREATE TABLE "_signup_form_v_locales" (
  	"aria_label" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"words_intro" varchar,
  	"words_want" varchar,
  	"words_place" varchar,
  	"words_city_end" varchar,
  	"words_write" varchar,
  	"words_at" varchar,
  	"words_end" varchar,
  	"fields_name_label" varchar,
  	"fields_name_placeholder" varchar,
  	"fields_email_label" varchar,
  	"fields_email_placeholder" varchar,
  	"fields_interest_label" varchar,
  	"fields_city_label" varchar,
  	"fields_city_placeholder" varchar,
  	"fields_language_label" varchar,
  	"submit" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_signup_steps_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_steps_steps_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_signup_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_steps_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_signup_tiles_tiles_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_tiles_tiles_lines_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_signup_tiles_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_signup_tiles_tiles_surface",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_tiles_tiles_locales" (
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_signup_tiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_signup_breadcrumb" ADD CONSTRAINT "pages_blocks_signup_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_signup_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_form_fields_interest_options" ADD CONSTRAINT "signup_form_fields_interest_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_form_fields_interest_options_locales" ADD CONSTRAINT "signup_form_fields_interest_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup_form_fields_interest_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_form_fields_language_options" ADD CONSTRAINT "signup_form_fields_language_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_form_fields_language_options_locales" ADD CONSTRAINT "signup_form_fields_language_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup_form_fields_language_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_form" ADD CONSTRAINT "signup_form_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "signup_form" ADD CONSTRAINT "signup_form_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_form_locales" ADD CONSTRAINT "signup_form_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup_form"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_steps_steps" ADD CONSTRAINT "pages_blocks_signup_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_steps_steps_locales" ADD CONSTRAINT "pages_blocks_signup_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_steps" ADD CONSTRAINT "pages_blocks_signup_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_steps_locales" ADD CONSTRAINT "pages_blocks_signup_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_tiles_tiles_lines" ADD CONSTRAINT "pages_blocks_signup_tiles_tiles_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_tiles_tiles_lines_locales" ADD CONSTRAINT "pages_blocks_signup_tiles_tiles_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_tiles_tiles_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_tiles_tiles" ADD CONSTRAINT "pages_blocks_signup_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_tiles_tiles_locales" ADD CONSTRAINT "pages_blocks_signup_tiles_tiles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_tiles" ADD CONSTRAINT "pages_blocks_signup_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_signup_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_signup_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_form_v_fields_interest_options" ADD CONSTRAINT "_signup_form_v_fields_interest_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_form_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_form_v_fields_interest_options_locales" ADD CONSTRAINT "_signup_form_v_fields_interest_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_form_v_fields_interest_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_form_v_fields_language_options" ADD CONSTRAINT "_signup_form_v_fields_language_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_form_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_form_v_fields_language_options_locales" ADD CONSTRAINT "_signup_form_v_fields_language_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_form_v_fields_language_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_form_v" ADD CONSTRAINT "_signup_form_v_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_signup_form_v" ADD CONSTRAINT "_signup_form_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_form_v_locales" ADD CONSTRAINT "_signup_form_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_form_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_steps_steps" ADD CONSTRAINT "_pages_v_blocks_signup_steps_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_steps_steps_locales" ADD CONSTRAINT "_pages_v_blocks_signup_steps_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_steps_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_steps" ADD CONSTRAINT "_pages_v_blocks_signup_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_steps_locales" ADD CONSTRAINT "_pages_v_blocks_signup_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_tiles_tiles_lines" ADD CONSTRAINT "_pages_v_blocks_signup_tiles_tiles_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_tiles_tiles_lines_locales" ADD CONSTRAINT "_pages_v_blocks_signup_tiles_tiles_lines_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_tiles_tiles_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_tiles_tiles" ADD CONSTRAINT "_pages_v_blocks_signup_tiles_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_tiles_tiles_locales" ADD CONSTRAINT "_pages_v_blocks_signup_tiles_tiles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_tiles_tiles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_tiles" ADD CONSTRAINT "_pages_v_blocks_signup_tiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_signup_breadcrumb_order_idx" ON "pages_blocks_signup_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_breadcrumb_parent_id_idx" ON "pages_blocks_signup_breadcrumb" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_breadcrumb_path_idx" ON "pages_blocks_signup_breadcrumb" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_signup_breadcrumb_locales_locale_parent_id_uniq" ON "pages_blocks_signup_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_signup_breadcrumb_locales_parent_id_idx" ON "pages_blocks_signup_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "signup_form_fields_interest_options_order_idx" ON "signup_form_fields_interest_options" USING btree ("_order");
  CREATE INDEX "signup_form_fields_interest_options_parent_id_idx" ON "signup_form_fields_interest_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "signup_form_fields_interest_options_locales_locale_parent_id" ON "signup_form_fields_interest_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "signup_form_fields_interest_options_locales_parent_id_idx" ON "signup_form_fields_interest_options_locales" USING btree ("_parent_id");
  CREATE INDEX "signup_form_fields_language_options_order_idx" ON "signup_form_fields_language_options" USING btree ("_order");
  CREATE INDEX "signup_form_fields_language_options_parent_id_idx" ON "signup_form_fields_language_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "signup_form_fields_language_options_locales_locale_parent_id" ON "signup_form_fields_language_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "signup_form_fields_language_options_locales_parent_id_idx" ON "signup_form_fields_language_options_locales" USING btree ("_parent_id");
  CREATE INDEX "signup_form_order_idx" ON "signup_form" USING btree ("_order");
  CREATE INDEX "signup_form_parent_id_idx" ON "signup_form" USING btree ("_parent_id");
  CREATE INDEX "signup_form_path_idx" ON "signup_form" USING btree ("_path");
  CREATE INDEX "signup_form_sticker_idx" ON "signup_form" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "signup_form_locales_locale_parent_id_unique" ON "signup_form_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "signup_form_locales_parent_id_idx" ON "signup_form_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_steps_steps_order_idx" ON "pages_blocks_signup_steps_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_steps_steps_parent_id_idx" ON "pages_blocks_signup_steps_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_signup_steps_steps_locales_locale_parent_id_uni" ON "pages_blocks_signup_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_signup_steps_steps_locales_parent_id_idx" ON "pages_blocks_signup_steps_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_steps_order_idx" ON "pages_blocks_signup_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_steps_parent_id_idx" ON "pages_blocks_signup_steps" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_steps_path_idx" ON "pages_blocks_signup_steps" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_signup_steps_locales_locale_parent_id_unique" ON "pages_blocks_signup_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_signup_steps_locales_parent_id_idx" ON "pages_blocks_signup_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_tiles_tiles_lines_order_idx" ON "pages_blocks_signup_tiles_tiles_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_tiles_tiles_lines_parent_id_idx" ON "pages_blocks_signup_tiles_tiles_lines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_signup_tiles_tiles_lines_locales_locale_parent_" ON "pages_blocks_signup_tiles_tiles_lines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_signup_tiles_tiles_lines_locales_parent_id_idx" ON "pages_blocks_signup_tiles_tiles_lines_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_tiles_tiles_order_idx" ON "pages_blocks_signup_tiles_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_tiles_tiles_parent_id_idx" ON "pages_blocks_signup_tiles_tiles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_signup_tiles_tiles_locales_locale_parent_id_uni" ON "pages_blocks_signup_tiles_tiles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_signup_tiles_tiles_locales_parent_id_idx" ON "pages_blocks_signup_tiles_tiles_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_tiles_order_idx" ON "pages_blocks_signup_tiles" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_tiles_parent_id_idx" ON "pages_blocks_signup_tiles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_tiles_path_idx" ON "pages_blocks_signup_tiles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_signup_breadcrumb_order_idx" ON "_pages_v_blocks_signup_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_breadcrumb_parent_id_idx" ON "_pages_v_blocks_signup_breadcrumb" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_breadcrumb_path_idx" ON "_pages_v_blocks_signup_breadcrumb" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_signup_breadcrumb_locales_locale_parent_id_u" ON "_pages_v_blocks_signup_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_breadcrumb_locales_parent_id_idx" ON "_pages_v_blocks_signup_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_signup_form_v_fields_interest_options_order_idx" ON "_signup_form_v_fields_interest_options" USING btree ("_order");
  CREATE INDEX "_signup_form_v_fields_interest_options_parent_id_idx" ON "_signup_form_v_fields_interest_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_signup_form_v_fields_interest_options_locales_locale_parent" ON "_signup_form_v_fields_interest_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_signup_form_v_fields_interest_options_locales_parent_id_idx" ON "_signup_form_v_fields_interest_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_signup_form_v_fields_language_options_order_idx" ON "_signup_form_v_fields_language_options" USING btree ("_order");
  CREATE INDEX "_signup_form_v_fields_language_options_parent_id_idx" ON "_signup_form_v_fields_language_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_signup_form_v_fields_language_options_locales_locale_parent" ON "_signup_form_v_fields_language_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_signup_form_v_fields_language_options_locales_parent_id_idx" ON "_signup_form_v_fields_language_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_signup_form_v_order_idx" ON "_signup_form_v" USING btree ("_order");
  CREATE INDEX "_signup_form_v_parent_id_idx" ON "_signup_form_v" USING btree ("_parent_id");
  CREATE INDEX "_signup_form_v_path_idx" ON "_signup_form_v" USING btree ("_path");
  CREATE INDEX "_signup_form_v_sticker_idx" ON "_signup_form_v" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_signup_form_v_locales_locale_parent_id_unique" ON "_signup_form_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_signup_form_v_locales_parent_id_idx" ON "_signup_form_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_steps_steps_order_idx" ON "_pages_v_blocks_signup_steps_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_steps_steps_parent_id_idx" ON "_pages_v_blocks_signup_steps_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_signup_steps_steps_locales_locale_parent_id_" ON "_pages_v_blocks_signup_steps_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_steps_steps_locales_parent_id_idx" ON "_pages_v_blocks_signup_steps_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_steps_order_idx" ON "_pages_v_blocks_signup_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_steps_parent_id_idx" ON "_pages_v_blocks_signup_steps" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_steps_path_idx" ON "_pages_v_blocks_signup_steps" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_signup_steps_locales_locale_parent_id_unique" ON "_pages_v_blocks_signup_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_steps_locales_parent_id_idx" ON "_pages_v_blocks_signup_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_tiles_tiles_lines_order_idx" ON "_pages_v_blocks_signup_tiles_tiles_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_tiles_tiles_lines_parent_id_idx" ON "_pages_v_blocks_signup_tiles_tiles_lines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_signup_tiles_tiles_lines_locales_locale_pare" ON "_pages_v_blocks_signup_tiles_tiles_lines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_tiles_tiles_lines_locales_parent__idx" ON "_pages_v_blocks_signup_tiles_tiles_lines_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_tiles_tiles_order_idx" ON "_pages_v_blocks_signup_tiles_tiles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_tiles_tiles_parent_id_idx" ON "_pages_v_blocks_signup_tiles_tiles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_signup_tiles_tiles_locales_locale_parent_id_" ON "_pages_v_blocks_signup_tiles_tiles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_tiles_tiles_locales_parent_id_idx" ON "_pages_v_blocks_signup_tiles_tiles_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_tiles_order_idx" ON "_pages_v_blocks_signup_tiles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_tiles_parent_id_idx" ON "_pages_v_blocks_signup_tiles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_tiles_path_idx" ON "_pages_v_blocks_signup_tiles" USING btree ("_path");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_signup_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_signup_breadcrumb_locales" CASCADE;
  DROP TABLE "signup_form_fields_interest_options" CASCADE;
  DROP TABLE "signup_form_fields_interest_options_locales" CASCADE;
  DROP TABLE "signup_form_fields_language_options" CASCADE;
  DROP TABLE "signup_form_fields_language_options_locales" CASCADE;
  DROP TABLE "signup_form" CASCADE;
  DROP TABLE "signup_form_locales" CASCADE;
  DROP TABLE "pages_blocks_signup_steps_steps" CASCADE;
  DROP TABLE "pages_blocks_signup_steps_steps_locales" CASCADE;
  DROP TABLE "pages_blocks_signup_steps" CASCADE;
  DROP TABLE "pages_blocks_signup_steps_locales" CASCADE;
  DROP TABLE "pages_blocks_signup_tiles_tiles_lines" CASCADE;
  DROP TABLE "pages_blocks_signup_tiles_tiles_lines_locales" CASCADE;
  DROP TABLE "pages_blocks_signup_tiles_tiles" CASCADE;
  DROP TABLE "pages_blocks_signup_tiles_tiles_locales" CASCADE;
  DROP TABLE "pages_blocks_signup_tiles" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_breadcrumb_locales" CASCADE;
  DROP TABLE "_signup_form_v_fields_interest_options" CASCADE;
  DROP TABLE "_signup_form_v_fields_interest_options_locales" CASCADE;
  DROP TABLE "_signup_form_v_fields_language_options" CASCADE;
  DROP TABLE "_signup_form_v_fields_language_options_locales" CASCADE;
  DROP TABLE "_signup_form_v" CASCADE;
  DROP TABLE "_signup_form_v_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_steps_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_steps_steps_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_steps_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_tiles_tiles_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_tiles_tiles_lines_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_tiles_tiles" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_tiles_tiles_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_tiles" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_signup_tiles_tiles_surface";
  DROP TYPE "public"."enum__pages_v_blocks_signup_tiles_tiles_surface";`)
}
