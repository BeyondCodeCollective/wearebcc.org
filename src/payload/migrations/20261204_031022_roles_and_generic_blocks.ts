import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_closing_cta_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum_pages_blocks_rich_text_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_closing_cta_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum_users_sites" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin', 'editor');
  CREATE TABLE "pages_blocks_glance_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_glance_items_locales" (
  	"label" varchar,
  	"value" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_glance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_glance_locales" (
  	"label" varchar DEFAULT 'At a glance',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"open" boolean
  );
  
  CREATE TABLE "pages_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_faq_locales" (
  	"headline" varchar DEFAULT 'Questions.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_closing_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_closing_cta_surface" DEFAULT 'lemon',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_closing_cta_locales" (
  	"headline" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text_paragraphs_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_rich_text_surface" DEFAULT 'paper',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_rich_text_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_thread_band_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_thread_band_colors_locales" (
  	"color" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_thread_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_glance_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_glance_items_locales" (
  	"label" varchar,
  	"value" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_glance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_glance_locales" (
  	"label" varchar DEFAULT 'At a glance',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"open" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_faq_locales" (
  	"headline" varchar DEFAULT 'Questions.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_closing_cta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_closing_cta_surface" DEFAULT 'lemon',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_closing_cta_locales" (
  	"headline" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_paragraphs_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_rich_text_surface" DEFAULT 'paper',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_rich_text_locales" (
  	"label" varchar,
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_thread_band_colors" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_thread_band_colors_locales" (
  	"color" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_thread_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "users_sites" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_users_sites",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "users" ADD COLUMN "role" "enum_users_role" DEFAULT 'editor' NOT NULL;
  -- Accounts that existed before roles keep full access.
  UPDATE "users" SET "role" = 'admin';
  ALTER TABLE "pages_blocks_glance_items" ADD CONSTRAINT "pages_blocks_glance_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_glance_items_locales" ADD CONSTRAINT "pages_blocks_glance_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_glance_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_glance" ADD CONSTRAINT "pages_blocks_glance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_glance_locales" ADD CONSTRAINT "pages_blocks_glance_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items" ADD CONSTRAINT "pages_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_items_locales" ADD CONSTRAINT "pages_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq" ADD CONSTRAINT "pages_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_faq_locales" ADD CONSTRAINT "pages_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_closing_cta" ADD CONSTRAINT "pages_blocks_closing_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_closing_cta_locales" ADD CONSTRAINT "pages_blocks_closing_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_closing_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_paragraphs" ADD CONSTRAINT "pages_blocks_rich_text_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_paragraphs_locales" ADD CONSTRAINT "pages_blocks_rich_text_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text" ADD CONSTRAINT "pages_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_rich_text_locales" ADD CONSTRAINT "pages_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_thread_band_colors" ADD CONSTRAINT "pages_blocks_thread_band_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_thread_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_thread_band_colors_locales" ADD CONSTRAINT "pages_blocks_thread_band_colors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_thread_band_colors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_thread_band" ADD CONSTRAINT "pages_blocks_thread_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_glance_items" ADD CONSTRAINT "_pages_v_blocks_glance_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_glance_items_locales" ADD CONSTRAINT "_pages_v_blocks_glance_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_glance_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_glance" ADD CONSTRAINT "_pages_v_blocks_glance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_glance_locales" ADD CONSTRAINT "_pages_v_blocks_glance_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items" ADD CONSTRAINT "_pages_v_blocks_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_items_locales" ADD CONSTRAINT "_pages_v_blocks_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq" ADD CONSTRAINT "_pages_v_blocks_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_faq_locales" ADD CONSTRAINT "_pages_v_blocks_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_closing_cta" ADD CONSTRAINT "_pages_v_blocks_closing_cta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_closing_cta_locales" ADD CONSTRAINT "_pages_v_blocks_closing_cta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_closing_cta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_paragraphs" ADD CONSTRAINT "_pages_v_blocks_rich_text_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_paragraphs_locales" ADD CONSTRAINT "_pages_v_blocks_rich_text_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text" ADD CONSTRAINT "_pages_v_blocks_rich_text_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_rich_text_locales" ADD CONSTRAINT "_pages_v_blocks_rich_text_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_rich_text"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_thread_band_colors" ADD CONSTRAINT "_pages_v_blocks_thread_band_colors_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_thread_band"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_thread_band_colors_locales" ADD CONSTRAINT "_pages_v_blocks_thread_band_colors_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_thread_band_colors"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_thread_band" ADD CONSTRAINT "_pages_v_blocks_thread_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sites" ADD CONSTRAINT "users_sites_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_glance_items_order_idx" ON "pages_blocks_glance_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_glance_items_parent_id_idx" ON "pages_blocks_glance_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_glance_items_locales_locale_parent_id_unique" ON "pages_blocks_glance_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_glance_items_locales_parent_id_idx" ON "pages_blocks_glance_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_glance_order_idx" ON "pages_blocks_glance" USING btree ("_order");
  CREATE INDEX "pages_blocks_glance_parent_id_idx" ON "pages_blocks_glance" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_glance_path_idx" ON "pages_blocks_glance" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_glance_locales_locale_parent_id_unique" ON "pages_blocks_glance_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_glance_locales_parent_id_idx" ON "pages_blocks_glance_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_items_order_idx" ON "pages_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_items_parent_id_idx" ON "pages_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_faq_items_locales_locale_parent_id_unique" ON "pages_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_faq_items_locales_parent_id_idx" ON "pages_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_order_idx" ON "pages_blocks_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_faq_parent_id_idx" ON "pages_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_faq_path_idx" ON "pages_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_faq_locales_locale_parent_id_unique" ON "pages_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_faq_locales_parent_id_idx" ON "pages_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_closing_cta_order_idx" ON "pages_blocks_closing_cta" USING btree ("_order");
  CREATE INDEX "pages_blocks_closing_cta_parent_id_idx" ON "pages_blocks_closing_cta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_closing_cta_path_idx" ON "pages_blocks_closing_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_closing_cta_locales_locale_parent_id_unique" ON "pages_blocks_closing_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_closing_cta_locales_parent_id_idx" ON "pages_blocks_closing_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_paragraphs_order_idx" ON "pages_blocks_rich_text_paragraphs" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_paragraphs_parent_id_idx" ON "pages_blocks_rich_text_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_rich_text_paragraphs_locales_locale_parent_id_u" ON "pages_blocks_rich_text_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_rich_text_paragraphs_locales_parent_id_idx" ON "pages_blocks_rich_text_paragraphs_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_order_idx" ON "pages_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "pages_blocks_rich_text_parent_id_idx" ON "pages_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_rich_text_path_idx" ON "pages_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_rich_text_locales_locale_parent_id_unique" ON "pages_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_rich_text_locales_parent_id_idx" ON "pages_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_thread_band_colors_order_idx" ON "pages_blocks_thread_band_colors" USING btree ("_order");
  CREATE INDEX "pages_blocks_thread_band_colors_parent_id_idx" ON "pages_blocks_thread_band_colors" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_thread_band_colors_locales_locale_parent_id_uni" ON "pages_blocks_thread_band_colors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_thread_band_colors_locales_parent_id_idx" ON "pages_blocks_thread_band_colors_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_thread_band_order_idx" ON "pages_blocks_thread_band" USING btree ("_order");
  CREATE INDEX "pages_blocks_thread_band_parent_id_idx" ON "pages_blocks_thread_band" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_thread_band_path_idx" ON "pages_blocks_thread_band" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_glance_items_order_idx" ON "_pages_v_blocks_glance_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_glance_items_parent_id_idx" ON "_pages_v_blocks_glance_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_glance_items_locales_locale_parent_id_unique" ON "_pages_v_blocks_glance_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_glance_items_locales_parent_id_idx" ON "_pages_v_blocks_glance_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_glance_order_idx" ON "_pages_v_blocks_glance" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_glance_parent_id_idx" ON "_pages_v_blocks_glance" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_glance_path_idx" ON "_pages_v_blocks_glance" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_glance_locales_locale_parent_id_unique" ON "_pages_v_blocks_glance_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_glance_locales_parent_id_idx" ON "_pages_v_blocks_glance_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_order_idx" ON "_pages_v_blocks_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_items_parent_id_idx" ON "_pages_v_blocks_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_items_locales_locale_parent_id_unique" ON "_pages_v_blocks_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_items_locales_parent_id_idx" ON "_pages_v_blocks_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_order_idx" ON "_pages_v_blocks_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_faq_parent_id_idx" ON "_pages_v_blocks_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_path_idx" ON "_pages_v_blocks_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_faq_locales_locale_parent_id_unique" ON "_pages_v_blocks_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_faq_locales_parent_id_idx" ON "_pages_v_blocks_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_closing_cta_order_idx" ON "_pages_v_blocks_closing_cta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_closing_cta_parent_id_idx" ON "_pages_v_blocks_closing_cta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_closing_cta_path_idx" ON "_pages_v_blocks_closing_cta" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_closing_cta_locales_locale_parent_id_unique" ON "_pages_v_blocks_closing_cta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_closing_cta_locales_parent_id_idx" ON "_pages_v_blocks_closing_cta_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_paragraphs_order_idx" ON "_pages_v_blocks_rich_text_paragraphs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_paragraphs_parent_id_idx" ON "_pages_v_blocks_rich_text_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_rich_text_paragraphs_locales_locale_parent_i" ON "_pages_v_blocks_rich_text_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_paragraphs_locales_parent_id_idx" ON "_pages_v_blocks_rich_text_paragraphs_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_order_idx" ON "_pages_v_blocks_rich_text" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_rich_text_parent_id_idx" ON "_pages_v_blocks_rich_text" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_path_idx" ON "_pages_v_blocks_rich_text" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_rich_text_locales_locale_parent_id_unique" ON "_pages_v_blocks_rich_text_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_rich_text_locales_parent_id_idx" ON "_pages_v_blocks_rich_text_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_thread_band_colors_order_idx" ON "_pages_v_blocks_thread_band_colors" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_thread_band_colors_parent_id_idx" ON "_pages_v_blocks_thread_band_colors" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_thread_band_colors_locales_locale_parent_id_" ON "_pages_v_blocks_thread_band_colors_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_thread_band_colors_locales_parent_id_idx" ON "_pages_v_blocks_thread_band_colors_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_thread_band_order_idx" ON "_pages_v_blocks_thread_band" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_thread_band_parent_id_idx" ON "_pages_v_blocks_thread_band" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_thread_band_path_idx" ON "_pages_v_blocks_thread_band" USING btree ("_path");
  CREATE INDEX "users_sites_order_idx" ON "users_sites" USING btree ("order");
  CREATE INDEX "users_sites_parent_idx" ON "users_sites" USING btree ("parent_id");
  ALTER TABLE "media" DROP COLUMN "_objectkey";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_glance_items" CASCADE;
  DROP TABLE "pages_blocks_glance_items_locales" CASCADE;
  DROP TABLE "pages_blocks_glance" CASCADE;
  DROP TABLE "pages_blocks_glance_locales" CASCADE;
  DROP TABLE "pages_blocks_faq_items" CASCADE;
  DROP TABLE "pages_blocks_faq_items_locales" CASCADE;
  DROP TABLE "pages_blocks_faq" CASCADE;
  DROP TABLE "pages_blocks_faq_locales" CASCADE;
  DROP TABLE "pages_blocks_closing_cta" CASCADE;
  DROP TABLE "pages_blocks_closing_cta_locales" CASCADE;
  DROP TABLE "pages_blocks_rich_text_paragraphs" CASCADE;
  DROP TABLE "pages_blocks_rich_text_paragraphs_locales" CASCADE;
  DROP TABLE "pages_blocks_rich_text" CASCADE;
  DROP TABLE "pages_blocks_rich_text_locales" CASCADE;
  DROP TABLE "pages_blocks_thread_band_colors" CASCADE;
  DROP TABLE "pages_blocks_thread_band_colors_locales" CASCADE;
  DROP TABLE "pages_blocks_thread_band" CASCADE;
  DROP TABLE "_pages_v_blocks_glance_items" CASCADE;
  DROP TABLE "_pages_v_blocks_glance_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_glance" CASCADE;
  DROP TABLE "_pages_v_blocks_glance_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_faq_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_closing_cta" CASCADE;
  DROP TABLE "_pages_v_blocks_closing_cta_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_paragraphs" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_paragraphs_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text" CASCADE;
  DROP TABLE "_pages_v_blocks_rich_text_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_thread_band_colors" CASCADE;
  DROP TABLE "_pages_v_blocks_thread_band_colors_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_thread_band" CASCADE;
  DROP TABLE "users_sites" CASCADE;
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;
  ALTER TABLE "users" DROP COLUMN "role";
  DROP TYPE "public"."enum_pages_blocks_closing_cta_surface";
  DROP TYPE "public"."enum_pages_blocks_rich_text_surface";
  DROP TYPE "public"."enum__pages_v_blocks_closing_cta_surface";
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_surface";
  DROP TYPE "public"."enum_users_sites";
  DROP TYPE "public"."enum_users_role";`)
}
