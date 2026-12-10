import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_impact_network_captions_tone" AS ENUM('cobalt', 'forest', 'ink');
  CREATE TYPE "public"."enum_pages_blocks_impact_stories_stories_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'dark-cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum_pages_blocks_impact_stories_stories_image_side" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum__pages_v_blocks_impact_network_captions_tone" AS ENUM('cobalt', 'forest', 'ink');
  CREATE TYPE "public"."enum__pages_v_blocks_impact_stories_stories_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'dark-cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_impact_stories_stories_image_side" AS ENUM('left', 'right');
  CREATE TABLE "pages_blocks_impact_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"accent" boolean
  );
  
  CREATE TABLE "pages_blocks_impact_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_impact_hero_locales" (
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_network_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_impact_network_captions_tone"
  );
  
  CREATE TABLE "pages_blocks_impact_network_captions_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_network" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_impact_network_locales" (
  	"aria_label" varchar,
  	"hub_value" varchar,
  	"hub_label" varchar,
  	"passed_value" varchar,
  	"passed_label" varchar,
  	"reach_value" varchar,
  	"reach_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_stories_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_stories_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_stories_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_impact_stories_stories_surface",
  	"image_id" integer,
  	"image_position" varchar,
  	"image_side" "enum_pages_blocks_impact_stories_stories_image_side"
  );
  
  CREATE TABLE "pages_blocks_impact_stories_stories_locales" (
  	"meta" varchar,
  	"title" varchar,
  	"body" varchar,
  	"stats" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_impact_stories_locales" (
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_quotes_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_quotes_slides_locales" (
  	"quote" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_impact_quotes_locales" (
  	"group_label" varchar,
  	"dots_label" varchar,
  	"dot_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_partners_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_partners_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_partners_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric
  );
  
  CREATE TABLE "pages_blocks_impact_partners_partners_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_impact_partners_locales" (
  	"aside_title" varchar,
  	"aside_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"accent" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_hero_locales" (
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_network_captions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_impact_network_captions_tone",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_network_captions_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_network" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_network_locales" (
  	"aria_label" varchar,
  	"hub_value" varchar,
  	"hub_label" varchar,
  	"passed_value" varchar,
  	"passed_label" varchar,
  	"reach_value" varchar,
  	"reach_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stories_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stories_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stories_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_impact_stories_stories_surface",
  	"image_id" integer,
  	"image_position" varchar,
  	"image_side" "enum__pages_v_blocks_impact_stories_stories_image_side",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stories_stories_locales" (
  	"meta" varchar,
  	"title" varchar,
  	"body" varchar,
  	"stats" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stories" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stories_locales" (
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_quotes_slides" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_quotes_slides_locales" (
  	"quote" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_quotes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_quotes_locales" (
  	"group_label" varchar,
  	"dots_label" varchar,
  	"dot_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_partners_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_partners_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_partners_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_partners_partners_locales" (
  	"name" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_partners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_partners_locales" (
  	"aside_title" varchar,
  	"aside_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_report" ADD COLUMN "spaced" boolean;
  ALTER TABLE "_pages_v_blocks_report" ADD COLUMN "spaced" boolean;
  ALTER TABLE "pages_blocks_impact_hero_headline" ADD CONSTRAINT "pages_blocks_impact_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_hero_headline_locales" ADD CONSTRAINT "pages_blocks_impact_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_hero" ADD CONSTRAINT "pages_blocks_impact_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_hero_locales" ADD CONSTRAINT "pages_blocks_impact_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_network_captions" ADD CONSTRAINT "pages_blocks_impact_network_captions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_network"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_network_captions_locales" ADD CONSTRAINT "pages_blocks_impact_network_captions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_network_captions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_network" ADD CONSTRAINT "pages_blocks_impact_network_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_network_locales" ADD CONSTRAINT "pages_blocks_impact_network_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_network"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stories_headline" ADD CONSTRAINT "pages_blocks_impact_stories_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stories_headline_locales" ADD CONSTRAINT "pages_blocks_impact_stories_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stories_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stories_stories" ADD CONSTRAINT "pages_blocks_impact_stories_stories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stories_stories" ADD CONSTRAINT "pages_blocks_impact_stories_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stories_stories_locales" ADD CONSTRAINT "pages_blocks_impact_stories_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stories" ADD CONSTRAINT "pages_blocks_impact_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stories_locales" ADD CONSTRAINT "pages_blocks_impact_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_quotes_slides" ADD CONSTRAINT "pages_blocks_impact_quotes_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_quotes_slides_locales" ADD CONSTRAINT "pages_blocks_impact_quotes_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_quotes_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_quotes" ADD CONSTRAINT "pages_blocks_impact_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_quotes_locales" ADD CONSTRAINT "pages_blocks_impact_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_partners_headline" ADD CONSTRAINT "pages_blocks_impact_partners_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_partners_headline_locales" ADD CONSTRAINT "pages_blocks_impact_partners_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_partners_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_partners_partners" ADD CONSTRAINT "pages_blocks_impact_partners_partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_partners_partners" ADD CONSTRAINT "pages_blocks_impact_partners_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_partners_partners_locales" ADD CONSTRAINT "pages_blocks_impact_partners_partners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_partners_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_partners" ADD CONSTRAINT "pages_blocks_impact_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_partners_locales" ADD CONSTRAINT "pages_blocks_impact_partners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_hero_headline" ADD CONSTRAINT "_pages_v_blocks_impact_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_impact_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_hero" ADD CONSTRAINT "_pages_v_blocks_impact_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_hero_locales" ADD CONSTRAINT "_pages_v_blocks_impact_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_network_captions" ADD CONSTRAINT "_pages_v_blocks_impact_network_captions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_network"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_network_captions_locales" ADD CONSTRAINT "_pages_v_blocks_impact_network_captions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_network_captions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_network" ADD CONSTRAINT "_pages_v_blocks_impact_network_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_network_locales" ADD CONSTRAINT "_pages_v_blocks_impact_network_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_network"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stories_headline" ADD CONSTRAINT "_pages_v_blocks_impact_stories_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stories_headline_locales" ADD CONSTRAINT "_pages_v_blocks_impact_stories_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stories_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stories_stories" ADD CONSTRAINT "_pages_v_blocks_impact_stories_stories_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stories_stories" ADD CONSTRAINT "_pages_v_blocks_impact_stories_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stories_stories_locales" ADD CONSTRAINT "_pages_v_blocks_impact_stories_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stories_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stories" ADD CONSTRAINT "_pages_v_blocks_impact_stories_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stories_locales" ADD CONSTRAINT "_pages_v_blocks_impact_stories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_quotes_slides" ADD CONSTRAINT "_pages_v_blocks_impact_quotes_slides_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_quotes_slides_locales" ADD CONSTRAINT "_pages_v_blocks_impact_quotes_slides_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_quotes_slides"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_quotes" ADD CONSTRAINT "_pages_v_blocks_impact_quotes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_quotes_locales" ADD CONSTRAINT "_pages_v_blocks_impact_quotes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_quotes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_partners_headline" ADD CONSTRAINT "_pages_v_blocks_impact_partners_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_partners_headline_locales" ADD CONSTRAINT "_pages_v_blocks_impact_partners_headline_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_partners_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_partners_partners" ADD CONSTRAINT "_pages_v_blocks_impact_partners_partners_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_partners_partners" ADD CONSTRAINT "_pages_v_blocks_impact_partners_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_partners_partners_locales" ADD CONSTRAINT "_pages_v_blocks_impact_partners_partners_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_partners_partners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_partners" ADD CONSTRAINT "_pages_v_blocks_impact_partners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_partners_locales" ADD CONSTRAINT "_pages_v_blocks_impact_partners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_partners"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_impact_hero_headline_order_idx" ON "pages_blocks_impact_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_hero_headline_parent_id_idx" ON "pages_blocks_impact_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_hero_headline_locales_locale_parent_id_u" ON "pages_blocks_impact_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_hero_headline_locales_parent_id_idx" ON "pages_blocks_impact_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_hero_order_idx" ON "pages_blocks_impact_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_hero_parent_id_idx" ON "pages_blocks_impact_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_hero_path_idx" ON "pages_blocks_impact_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_impact_hero_locales_locale_parent_id_unique" ON "pages_blocks_impact_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_hero_locales_parent_id_idx" ON "pages_blocks_impact_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_network_captions_order_idx" ON "pages_blocks_impact_network_captions" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_network_captions_parent_id_idx" ON "pages_blocks_impact_network_captions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_network_captions_locales_locale_parent_i" ON "pages_blocks_impact_network_captions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_network_captions_locales_parent_id_idx" ON "pages_blocks_impact_network_captions_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_network_order_idx" ON "pages_blocks_impact_network" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_network_parent_id_idx" ON "pages_blocks_impact_network" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_network_path_idx" ON "pages_blocks_impact_network" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_impact_network_locales_locale_parent_id_unique" ON "pages_blocks_impact_network_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_network_locales_parent_id_idx" ON "pages_blocks_impact_network_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_headline_order_idx" ON "pages_blocks_impact_stories_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_stories_headline_parent_id_idx" ON "pages_blocks_impact_stories_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_stories_headline_locales_locale_parent_i" ON "pages_blocks_impact_stories_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_headline_locales_parent_id_idx" ON "pages_blocks_impact_stories_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_stories_order_idx" ON "pages_blocks_impact_stories_stories" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_stories_stories_parent_id_idx" ON "pages_blocks_impact_stories_stories" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_stories_image_idx" ON "pages_blocks_impact_stories_stories" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_stories_stories_locales_locale_parent_id" ON "pages_blocks_impact_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_stories_locales_parent_id_idx" ON "pages_blocks_impact_stories_stories_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_order_idx" ON "pages_blocks_impact_stories" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_stories_parent_id_idx" ON "pages_blocks_impact_stories" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_path_idx" ON "pages_blocks_impact_stories" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_impact_stories_locales_locale_parent_id_unique" ON "pages_blocks_impact_stories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_stories_locales_parent_id_idx" ON "pages_blocks_impact_stories_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_quotes_slides_order_idx" ON "pages_blocks_impact_quotes_slides" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_quotes_slides_parent_id_idx" ON "pages_blocks_impact_quotes_slides" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_quotes_slides_locales_locale_parent_id_u" ON "pages_blocks_impact_quotes_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_quotes_slides_locales_parent_id_idx" ON "pages_blocks_impact_quotes_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_quotes_order_idx" ON "pages_blocks_impact_quotes" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_quotes_parent_id_idx" ON "pages_blocks_impact_quotes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_quotes_path_idx" ON "pages_blocks_impact_quotes" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_impact_quotes_locales_locale_parent_id_unique" ON "pages_blocks_impact_quotes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_quotes_locales_parent_id_idx" ON "pages_blocks_impact_quotes_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_headline_order_idx" ON "pages_blocks_impact_partners_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_partners_headline_parent_id_idx" ON "pages_blocks_impact_partners_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_partners_headline_locales_locale_parent_" ON "pages_blocks_impact_partners_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_headline_locales_parent_id_idx" ON "pages_blocks_impact_partners_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_partners_order_idx" ON "pages_blocks_impact_partners_partners" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_partners_partners_parent_id_idx" ON "pages_blocks_impact_partners_partners" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_partners_logo_idx" ON "pages_blocks_impact_partners_partners" USING btree ("logo_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_partners_partners_locales_locale_parent_" ON "pages_blocks_impact_partners_partners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_partners_locales_parent_id_idx" ON "pages_blocks_impact_partners_partners_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_order_idx" ON "pages_blocks_impact_partners" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_partners_parent_id_idx" ON "pages_blocks_impact_partners" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_path_idx" ON "pages_blocks_impact_partners" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_impact_partners_locales_locale_parent_id_unique" ON "pages_blocks_impact_partners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_partners_locales_parent_id_idx" ON "pages_blocks_impact_partners_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_hero_headline_order_idx" ON "_pages_v_blocks_impact_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_hero_headline_parent_id_idx" ON "_pages_v_blocks_impact_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_hero_headline_locales_locale_parent_i" ON "_pages_v_blocks_impact_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_impact_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_hero_order_idx" ON "_pages_v_blocks_impact_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_hero_parent_id_idx" ON "_pages_v_blocks_impact_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_hero_path_idx" ON "_pages_v_blocks_impact_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_impact_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_hero_locales_parent_id_idx" ON "_pages_v_blocks_impact_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_network_captions_order_idx" ON "_pages_v_blocks_impact_network_captions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_network_captions_parent_id_idx" ON "_pages_v_blocks_impact_network_captions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_network_captions_locales_locale_paren" ON "_pages_v_blocks_impact_network_captions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_network_captions_locales_parent_i_idx" ON "_pages_v_blocks_impact_network_captions_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_network_order_idx" ON "_pages_v_blocks_impact_network" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_network_parent_id_idx" ON "_pages_v_blocks_impact_network" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_network_path_idx" ON "_pages_v_blocks_impact_network" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_network_locales_locale_parent_id_uniq" ON "_pages_v_blocks_impact_network_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_network_locales_parent_id_idx" ON "_pages_v_blocks_impact_network_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_headline_order_idx" ON "_pages_v_blocks_impact_stories_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_stories_headline_parent_id_idx" ON "_pages_v_blocks_impact_stories_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_stories_headline_locales_locale_paren" ON "_pages_v_blocks_impact_stories_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_headline_locales_parent_i_idx" ON "_pages_v_blocks_impact_stories_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_stories_order_idx" ON "_pages_v_blocks_impact_stories_stories" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_stories_stories_parent_id_idx" ON "_pages_v_blocks_impact_stories_stories" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_stories_image_idx" ON "_pages_v_blocks_impact_stories_stories" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_stories_stories_locales_locale_parent" ON "_pages_v_blocks_impact_stories_stories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_stories_locales_parent_id_idx" ON "_pages_v_blocks_impact_stories_stories_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_order_idx" ON "_pages_v_blocks_impact_stories" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_stories_parent_id_idx" ON "_pages_v_blocks_impact_stories" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_path_idx" ON "_pages_v_blocks_impact_stories" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_stories_locales_locale_parent_id_uniq" ON "_pages_v_blocks_impact_stories_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stories_locales_parent_id_idx" ON "_pages_v_blocks_impact_stories_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_quotes_slides_order_idx" ON "_pages_v_blocks_impact_quotes_slides" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_quotes_slides_parent_id_idx" ON "_pages_v_blocks_impact_quotes_slides" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_quotes_slides_locales_locale_parent_i" ON "_pages_v_blocks_impact_quotes_slides_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_quotes_slides_locales_parent_id_idx" ON "_pages_v_blocks_impact_quotes_slides_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_quotes_order_idx" ON "_pages_v_blocks_impact_quotes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_quotes_parent_id_idx" ON "_pages_v_blocks_impact_quotes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_quotes_path_idx" ON "_pages_v_blocks_impact_quotes" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_quotes_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_impact_quotes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_quotes_locales_parent_id_idx" ON "_pages_v_blocks_impact_quotes_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_headline_order_idx" ON "_pages_v_blocks_impact_partners_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_partners_headline_parent_id_idx" ON "_pages_v_blocks_impact_partners_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_partners_headline_locales_locale_pare" ON "_pages_v_blocks_impact_partners_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_headline_locales_parent__idx" ON "_pages_v_blocks_impact_partners_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_partners_order_idx" ON "_pages_v_blocks_impact_partners_partners" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_partners_partners_parent_id_idx" ON "_pages_v_blocks_impact_partners_partners" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_partners_logo_idx" ON "_pages_v_blocks_impact_partners_partners" USING btree ("logo_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_partners_partners_locales_locale_pare" ON "_pages_v_blocks_impact_partners_partners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_partners_locales_parent__idx" ON "_pages_v_blocks_impact_partners_partners_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_order_idx" ON "_pages_v_blocks_impact_partners" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_partners_parent_id_idx" ON "_pages_v_blocks_impact_partners" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_path_idx" ON "_pages_v_blocks_impact_partners" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_partners_locales_locale_parent_id_uni" ON "_pages_v_blocks_impact_partners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_partners_locales_parent_id_idx" ON "_pages_v_blocks_impact_partners_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_impact_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_impact_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_hero" CASCADE;
  DROP TABLE "pages_blocks_impact_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_network_captions" CASCADE;
  DROP TABLE "pages_blocks_impact_network_captions_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_network" CASCADE;
  DROP TABLE "pages_blocks_impact_network_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_stories_headline" CASCADE;
  DROP TABLE "pages_blocks_impact_stories_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_stories_stories" CASCADE;
  DROP TABLE "pages_blocks_impact_stories_stories_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_stories" CASCADE;
  DROP TABLE "pages_blocks_impact_stories_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_quotes_slides" CASCADE;
  DROP TABLE "pages_blocks_impact_quotes_slides_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_quotes" CASCADE;
  DROP TABLE "pages_blocks_impact_quotes_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_partners_headline" CASCADE;
  DROP TABLE "pages_blocks_impact_partners_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_partners_partners" CASCADE;
  DROP TABLE "pages_blocks_impact_partners_partners_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_partners" CASCADE;
  DROP TABLE "pages_blocks_impact_partners_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_network_captions" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_network_captions_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_network" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_network_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stories_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stories_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stories_stories" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stories_stories_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stories" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stories_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_quotes_slides" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_quotes_slides_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_quotes" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_quotes_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_partners_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_partners_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_partners_partners" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_partners_partners_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_partners" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_partners_locales" CASCADE;
  ALTER TABLE "pages_blocks_report" DROP COLUMN "spaced";
  ALTER TABLE "_pages_v_blocks_report" DROP COLUMN "spaced";
  DROP TYPE "public"."enum_pages_blocks_impact_network_captions_tone";
  DROP TYPE "public"."enum_pages_blocks_impact_stories_stories_surface";
  DROP TYPE "public"."enum_pages_blocks_impact_stories_stories_image_side";
  DROP TYPE "public"."enum__pages_v_blocks_impact_network_captions_tone";
  DROP TYPE "public"."enum__pages_v_blocks_impact_stories_stories_surface";
  DROP TYPE "public"."enum__pages_v_blocks_impact_stories_stories_image_side";`)
}
