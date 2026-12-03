import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_btm_hero_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum_pages_blocks_btm_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_btm_hero_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum__pages_v_blocks_btm_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TABLE "pages_blocks_btm_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_btm_hero_actions_variant" DEFAULT 'ink'
  );
  
  CREATE TABLE "pages_blocks_btm_hero_actions_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btm_hero_locales" (
  	"breadcrumb_aria_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_ways_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_ways_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_ways_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_ways_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btm_ways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_btm_ways_surface" DEFAULT 'paper-warm',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btm_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btm_closing_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btm_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btm_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btm_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_btm_hero_actions_variant" DEFAULT 'ink',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btm_hero_actions_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btm_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btm_hero_locales" (
  	"breadcrumb_aria_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btm_ways_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btm_ways_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btm_ways_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btm_ways_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btm_ways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_btm_ways_surface" DEFAULT 'paper-warm',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btm_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btm_closing_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_btm_hero_headline" ADD CONSTRAINT "pages_blocks_btm_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_hero_headline_locales" ADD CONSTRAINT "pages_blocks_btm_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_hero_actions" ADD CONSTRAINT "pages_blocks_btm_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_hero_actions_locales" ADD CONSTRAINT "pages_blocks_btm_hero_actions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_hero_actions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_hero" ADD CONSTRAINT "pages_blocks_btm_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_hero" ADD CONSTRAINT "pages_blocks_btm_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_hero_locales" ADD CONSTRAINT "pages_blocks_btm_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_ways_headline" ADD CONSTRAINT "pages_blocks_btm_ways_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_ways_headline_locales" ADD CONSTRAINT "pages_blocks_btm_ways_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_ways_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_ways_items" ADD CONSTRAINT "pages_blocks_btm_ways_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_ways_items_locales" ADD CONSTRAINT "pages_blocks_btm_ways_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_ways_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_ways" ADD CONSTRAINT "pages_blocks_btm_ways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_closing" ADD CONSTRAINT "pages_blocks_btm_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btm_closing_locales" ADD CONSTRAINT "pages_blocks_btm_closing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btm_closing"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_hero_headline" ADD CONSTRAINT "_pages_v_blocks_btm_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_btm_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_hero_actions" ADD CONSTRAINT "_pages_v_blocks_btm_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_hero_actions_locales" ADD CONSTRAINT "_pages_v_blocks_btm_hero_actions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_hero_actions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_hero" ADD CONSTRAINT "_pages_v_blocks_btm_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_hero" ADD CONSTRAINT "_pages_v_blocks_btm_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_hero_locales" ADD CONSTRAINT "_pages_v_blocks_btm_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_ways_headline" ADD CONSTRAINT "_pages_v_blocks_btm_ways_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_ways_headline_locales" ADD CONSTRAINT "_pages_v_blocks_btm_ways_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_ways_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_ways_items" ADD CONSTRAINT "_pages_v_blocks_btm_ways_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_ways_items_locales" ADD CONSTRAINT "_pages_v_blocks_btm_ways_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_ways_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_ways" ADD CONSTRAINT "_pages_v_blocks_btm_ways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_closing" ADD CONSTRAINT "_pages_v_blocks_btm_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btm_closing_locales" ADD CONSTRAINT "_pages_v_blocks_btm_closing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btm_closing"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_btm_hero_headline_order_idx" ON "pages_blocks_btm_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_btm_hero_headline_parent_id_idx" ON "pages_blocks_btm_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btm_hero_headline_locales_locale_parent_id_uniq" ON "pages_blocks_btm_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btm_hero_headline_locales_parent_id_idx" ON "pages_blocks_btm_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_hero_actions_order_idx" ON "pages_blocks_btm_hero_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_btm_hero_actions_parent_id_idx" ON "pages_blocks_btm_hero_actions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btm_hero_actions_locales_locale_parent_id_uniqu" ON "pages_blocks_btm_hero_actions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btm_hero_actions_locales_parent_id_idx" ON "pages_blocks_btm_hero_actions_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_hero_order_idx" ON "pages_blocks_btm_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_btm_hero_parent_id_idx" ON "pages_blocks_btm_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_hero_path_idx" ON "pages_blocks_btm_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_btm_hero_image_idx" ON "pages_blocks_btm_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_btm_hero_locales_locale_parent_id_unique" ON "pages_blocks_btm_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btm_hero_locales_parent_id_idx" ON "pages_blocks_btm_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_ways_headline_order_idx" ON "pages_blocks_btm_ways_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_btm_ways_headline_parent_id_idx" ON "pages_blocks_btm_ways_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btm_ways_headline_locales_locale_parent_id_uniq" ON "pages_blocks_btm_ways_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btm_ways_headline_locales_parent_id_idx" ON "pages_blocks_btm_ways_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_ways_items_order_idx" ON "pages_blocks_btm_ways_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_btm_ways_items_parent_id_idx" ON "pages_blocks_btm_ways_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btm_ways_items_locales_locale_parent_id_unique" ON "pages_blocks_btm_ways_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btm_ways_items_locales_parent_id_idx" ON "pages_blocks_btm_ways_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_ways_order_idx" ON "pages_blocks_btm_ways" USING btree ("_order");
  CREATE INDEX "pages_blocks_btm_ways_parent_id_idx" ON "pages_blocks_btm_ways" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_ways_path_idx" ON "pages_blocks_btm_ways" USING btree ("_path");
  CREATE INDEX "pages_blocks_btm_closing_order_idx" ON "pages_blocks_btm_closing" USING btree ("_order");
  CREATE INDEX "pages_blocks_btm_closing_parent_id_idx" ON "pages_blocks_btm_closing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btm_closing_path_idx" ON "pages_blocks_btm_closing" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btm_closing_locales_locale_parent_id_unique" ON "pages_blocks_btm_closing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btm_closing_locales_parent_id_idx" ON "pages_blocks_btm_closing_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_hero_headline_order_idx" ON "_pages_v_blocks_btm_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btm_hero_headline_parent_id_idx" ON "_pages_v_blocks_btm_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btm_hero_headline_locales_locale_parent_id_u" ON "_pages_v_blocks_btm_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_btm_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_hero_actions_order_idx" ON "_pages_v_blocks_btm_hero_actions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btm_hero_actions_parent_id_idx" ON "_pages_v_blocks_btm_hero_actions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btm_hero_actions_locales_locale_parent_id_un" ON "_pages_v_blocks_btm_hero_actions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_hero_actions_locales_parent_id_idx" ON "_pages_v_blocks_btm_hero_actions_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_hero_order_idx" ON "_pages_v_blocks_btm_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btm_hero_parent_id_idx" ON "_pages_v_blocks_btm_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_hero_path_idx" ON "_pages_v_blocks_btm_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_btm_hero_image_idx" ON "_pages_v_blocks_btm_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btm_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_btm_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_hero_locales_parent_id_idx" ON "_pages_v_blocks_btm_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_ways_headline_order_idx" ON "_pages_v_blocks_btm_ways_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btm_ways_headline_parent_id_idx" ON "_pages_v_blocks_btm_ways_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btm_ways_headline_locales_locale_parent_id_u" ON "_pages_v_blocks_btm_ways_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_ways_headline_locales_parent_id_idx" ON "_pages_v_blocks_btm_ways_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_ways_items_order_idx" ON "_pages_v_blocks_btm_ways_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btm_ways_items_parent_id_idx" ON "_pages_v_blocks_btm_ways_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btm_ways_items_locales_locale_parent_id_uniq" ON "_pages_v_blocks_btm_ways_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_ways_items_locales_parent_id_idx" ON "_pages_v_blocks_btm_ways_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_ways_order_idx" ON "_pages_v_blocks_btm_ways" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btm_ways_parent_id_idx" ON "_pages_v_blocks_btm_ways" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_ways_path_idx" ON "_pages_v_blocks_btm_ways" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_btm_closing_order_idx" ON "_pages_v_blocks_btm_closing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btm_closing_parent_id_idx" ON "_pages_v_blocks_btm_closing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_closing_path_idx" ON "_pages_v_blocks_btm_closing" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btm_closing_locales_locale_parent_id_unique" ON "_pages_v_blocks_btm_closing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btm_closing_locales_parent_id_idx" ON "_pages_v_blocks_btm_closing_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_btm_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_btm_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_btm_hero_actions" CASCADE;
  DROP TABLE "pages_blocks_btm_hero_actions_locales" CASCADE;
  DROP TABLE "pages_blocks_btm_hero" CASCADE;
  DROP TABLE "pages_blocks_btm_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_btm_ways_headline" CASCADE;
  DROP TABLE "pages_blocks_btm_ways_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_btm_ways_items" CASCADE;
  DROP TABLE "pages_blocks_btm_ways_items_locales" CASCADE;
  DROP TABLE "pages_blocks_btm_ways" CASCADE;
  DROP TABLE "pages_blocks_btm_closing" CASCADE;
  DROP TABLE "pages_blocks_btm_closing_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_hero_actions" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_hero_actions_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_ways_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_ways_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_ways_items" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_ways_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_ways" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_closing" CASCADE;
  DROP TABLE "_pages_v_blocks_btm_closing_locales" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_btm_hero_actions_variant";
  DROP TYPE "public"."enum_pages_blocks_btm_ways_surface";
  DROP TYPE "public"."enum__pages_v_blocks_btm_hero_actions_variant";
  DROP TYPE "public"."enum__pages_v_blocks_btm_ways_surface";`)
}
