import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_about_what_we_do_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum_pages_blocks_about_team_members_tone" AS ENUM('peach-warm', 'lemon', 'forest', 'cream', 'crimson');
  CREATE TYPE "public"."enum_pages_blocks_about_build_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum__pages_v_blocks_about_what_we_do_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_about_team_members_tone" AS ENUM('peach-warm', 'lemon', 'forest', 'cream', 'crimson');
  CREATE TYPE "public"."enum__pages_v_blocks_about_build_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TABLE "pages_blocks_about_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_hero_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_about_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_hero_locales" (
  	"breadcrumb_home_label" varchar,
  	"breadcrumb_home_href" varchar,
  	"breadcrumb_current" varchar,
  	"lede" varchar,
  	"mission_label" varchar,
  	"mission_body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_founder" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_founder_locales" (
  	"aria_label" varchar,
  	"label" varchar,
  	"aside" varchar,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do_cards_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_about_what_we_do_cards_surface",
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do_cards_locales" (
  	"title" varchar,
  	"number" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_what_we_do_locales" (
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_why_here_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_why_here_columns_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_why_here" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_why_here_locales" (
  	"label" varchar,
  	"statement_before" varchar,
  	"statement_highlight" varchar,
  	"statement_after" varchar,
  	"badge_title" varchar,
  	"badge_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"tone" "enum_pages_blocks_about_team_members_tone",
  	"tilt" numeric
  );
  
  CREATE TABLE "pages_blocks_about_team_members_locales" (
  	"name" varchar,
  	"role" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_team_locales" (
  	"headline" varchar,
  	"list_label" varchar,
  	"prev_label" varchar,
  	"next_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_board_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_board_members_locales" (
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_board" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_board_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_council_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_council_members_locales" (
  	"name" varchar,
  	"affiliation" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_council" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_council_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_report_cover_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_report_cover_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_report_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_report_paragraphs_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"cta_external" boolean,
  	"also_external" boolean,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_report_locales" (
  	"cover_top" varchar,
  	"cover_bottom" varchar,
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"also_label" varchar,
  	"also_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_build_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"variant" "enum_pages_blocks_about_build_actions_variant"
  );
  
  CREATE TABLE "pages_blocks_about_build_actions_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_about_build" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_about_build_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_hero_photos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_hero" (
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
  
  CREATE TABLE "_pages_v_blocks_about_hero_locales" (
  	"breadcrumb_home_label" varchar,
  	"breadcrumb_home_href" varchar,
  	"breadcrumb_current" varchar,
  	"lede" varchar,
  	"mission_label" varchar,
  	"mission_body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_founder" (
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
  
  CREATE TABLE "_pages_v_blocks_about_founder_locales" (
  	"aria_label" varchar,
  	"label" varchar,
  	"aside" varchar,
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do_cards_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do_cards_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_about_what_we_do_cards_surface",
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do_cards_locales" (
  	"title" varchar,
  	"number" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_what_we_do_locales" (
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_why_here_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_why_here_columns_locales" (
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_why_here" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_why_here_locales" (
  	"label" varchar,
  	"statement_before" varchar,
  	"statement_highlight" varchar,
  	"statement_after" varchar,
  	"badge_title" varchar,
  	"badge_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_team_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"tone" "enum__pages_v_blocks_about_team_members_tone",
  	"tilt" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_team_members_locales" (
  	"name" varchar,
  	"role" varchar,
  	"href" varchar,
  	"link_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_team_locales" (
  	"headline" varchar,
  	"list_label" varchar,
  	"prev_label" varchar,
  	"next_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_board_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_board_members_locales" (
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_board" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_board_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_council_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_council_members_locales" (
  	"name" varchar,
  	"affiliation" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_council" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_council_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_report_cover_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_report_cover_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_report_paragraphs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_report_paragraphs_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_report" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"cta_external" boolean,
  	"also_external" boolean,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_report_locales" (
  	"cover_top" varchar,
  	"cover_bottom" varchar,
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"also_label" varchar,
  	"also_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_build_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"variant" "enum__pages_v_blocks_about_build_actions_variant",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_build_actions_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_about_build" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_about_build_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_about_hero_headline" ADD CONSTRAINT "pages_blocks_about_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_hero_headline_locales" ADD CONSTRAINT "pages_blocks_about_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_hero_photos" ADD CONSTRAINT "pages_blocks_about_hero_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_hero_photos" ADD CONSTRAINT "pages_blocks_about_hero_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_hero" ADD CONSTRAINT "pages_blocks_about_hero_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_hero" ADD CONSTRAINT "pages_blocks_about_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_hero_locales" ADD CONSTRAINT "pages_blocks_about_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_founder" ADD CONSTRAINT "pages_blocks_about_founder_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_founder" ADD CONSTRAINT "pages_blocks_about_founder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_founder_locales" ADD CONSTRAINT "pages_blocks_about_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_headline" ADD CONSTRAINT "pages_blocks_about_what_we_do_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_what_we_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_headline_locales" ADD CONSTRAINT "pages_blocks_about_what_we_do_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_what_we_do_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_cards_links" ADD CONSTRAINT "pages_blocks_about_what_we_do_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_what_we_do_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_cards_links_locales" ADD CONSTRAINT "pages_blocks_about_what_we_do_cards_links_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_what_we_do_cards_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_cards" ADD CONSTRAINT "pages_blocks_about_what_we_do_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_cards" ADD CONSTRAINT "pages_blocks_about_what_we_do_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_what_we_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_cards_locales" ADD CONSTRAINT "pages_blocks_about_what_we_do_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_what_we_do_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do" ADD CONSTRAINT "pages_blocks_about_what_we_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_what_we_do_locales" ADD CONSTRAINT "pages_blocks_about_what_we_do_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_what_we_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_why_here_columns" ADD CONSTRAINT "pages_blocks_about_why_here_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_why_here"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_why_here_columns_locales" ADD CONSTRAINT "pages_blocks_about_why_here_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_why_here_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_why_here" ADD CONSTRAINT "pages_blocks_about_why_here_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_why_here" ADD CONSTRAINT "pages_blocks_about_why_here_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_why_here" ADD CONSTRAINT "pages_blocks_about_why_here_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_why_here_locales" ADD CONSTRAINT "pages_blocks_about_why_here_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_why_here"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_team_members" ADD CONSTRAINT "pages_blocks_about_team_members_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_team_members" ADD CONSTRAINT "pages_blocks_about_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_team_members_locales" ADD CONSTRAINT "pages_blocks_about_team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_team" ADD CONSTRAINT "pages_blocks_about_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_team_locales" ADD CONSTRAINT "pages_blocks_about_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_board_members" ADD CONSTRAINT "pages_blocks_about_board_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_board"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_board_members_locales" ADD CONSTRAINT "pages_blocks_about_board_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_board_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_board" ADD CONSTRAINT "pages_blocks_about_board_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_board_locales" ADD CONSTRAINT "pages_blocks_about_board_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_board"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_council_members" ADD CONSTRAINT "pages_blocks_about_council_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_council"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_council_members_locales" ADD CONSTRAINT "pages_blocks_about_council_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_council_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_council" ADD CONSTRAINT "pages_blocks_about_council_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_council_locales" ADD CONSTRAINT "pages_blocks_about_council_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_council"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_report_cover_title" ADD CONSTRAINT "pages_blocks_about_report_cover_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_report_cover_title_locales" ADD CONSTRAINT "pages_blocks_about_report_cover_title_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_report_cover_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_report_paragraphs" ADD CONSTRAINT "pages_blocks_about_report_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_report_paragraphs_locales" ADD CONSTRAINT "pages_blocks_about_report_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_report_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_report" ADD CONSTRAINT "pages_blocks_about_report_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_report" ADD CONSTRAINT "pages_blocks_about_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_report_locales" ADD CONSTRAINT "pages_blocks_about_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_build_actions" ADD CONSTRAINT "pages_blocks_about_build_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_build"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_build_actions_locales" ADD CONSTRAINT "pages_blocks_about_build_actions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_build_actions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_build" ADD CONSTRAINT "pages_blocks_about_build_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_about_build_locales" ADD CONSTRAINT "pages_blocks_about_build_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_about_build"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero_headline" ADD CONSTRAINT "_pages_v_blocks_about_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_about_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero_photos" ADD CONSTRAINT "_pages_v_blocks_about_hero_photos_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero_photos" ADD CONSTRAINT "_pages_v_blocks_about_hero_photos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero" ADD CONSTRAINT "_pages_v_blocks_about_hero_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero" ADD CONSTRAINT "_pages_v_blocks_about_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_hero_locales" ADD CONSTRAINT "_pages_v_blocks_about_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_founder" ADD CONSTRAINT "_pages_v_blocks_about_founder_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_founder" ADD CONSTRAINT "_pages_v_blocks_about_founder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_founder_locales" ADD CONSTRAINT "_pages_v_blocks_about_founder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_founder"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_headline" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_what_we_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_headline_locales" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_headline_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_what_we_do_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_cards_links" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_cards_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_what_we_do_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_cards_links_locales" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_cards_links_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_what_we_do_cards_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_cards" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_cards" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_what_we_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_cards_locales" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_what_we_do_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_what_we_do_locales" ADD CONSTRAINT "_pages_v_blocks_about_what_we_do_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_what_we_do"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_why_here_columns" ADD CONSTRAINT "_pages_v_blocks_about_why_here_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_why_here"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_why_here_columns_locales" ADD CONSTRAINT "_pages_v_blocks_about_why_here_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_why_here_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_why_here" ADD CONSTRAINT "_pages_v_blocks_about_why_here_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_why_here" ADD CONSTRAINT "_pages_v_blocks_about_why_here_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_why_here" ADD CONSTRAINT "_pages_v_blocks_about_why_here_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_why_here_locales" ADD CONSTRAINT "_pages_v_blocks_about_why_here_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_why_here"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_team_members" ADD CONSTRAINT "_pages_v_blocks_about_team_members_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_team_members" ADD CONSTRAINT "_pages_v_blocks_about_team_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_team_members_locales" ADD CONSTRAINT "_pages_v_blocks_about_team_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_team_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_team" ADD CONSTRAINT "_pages_v_blocks_about_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_team_locales" ADD CONSTRAINT "_pages_v_blocks_about_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_board_members" ADD CONSTRAINT "_pages_v_blocks_about_board_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_board"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_board_members_locales" ADD CONSTRAINT "_pages_v_blocks_about_board_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_board_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_board" ADD CONSTRAINT "_pages_v_blocks_about_board_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_board_locales" ADD CONSTRAINT "_pages_v_blocks_about_board_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_board"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_council_members" ADD CONSTRAINT "_pages_v_blocks_about_council_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_council"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_council_members_locales" ADD CONSTRAINT "_pages_v_blocks_about_council_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_council_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_council" ADD CONSTRAINT "_pages_v_blocks_about_council_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_council_locales" ADD CONSTRAINT "_pages_v_blocks_about_council_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_council"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_report_cover_title" ADD CONSTRAINT "_pages_v_blocks_about_report_cover_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_report_cover_title_locales" ADD CONSTRAINT "_pages_v_blocks_about_report_cover_title_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_report_cover_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_report_paragraphs" ADD CONSTRAINT "_pages_v_blocks_about_report_paragraphs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_report_paragraphs_locales" ADD CONSTRAINT "_pages_v_blocks_about_report_paragraphs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_report_paragraphs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_report" ADD CONSTRAINT "_pages_v_blocks_about_report_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_report" ADD CONSTRAINT "_pages_v_blocks_about_report_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_report_locales" ADD CONSTRAINT "_pages_v_blocks_about_report_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_report"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_build_actions" ADD CONSTRAINT "_pages_v_blocks_about_build_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_build"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_build_actions_locales" ADD CONSTRAINT "_pages_v_blocks_about_build_actions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_build_actions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_build" ADD CONSTRAINT "_pages_v_blocks_about_build_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_about_build_locales" ADD CONSTRAINT "_pages_v_blocks_about_build_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_about_build"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_about_hero_headline_order_idx" ON "pages_blocks_about_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_hero_headline_parent_id_idx" ON "pages_blocks_about_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_hero_headline_locales_locale_parent_id_un" ON "pages_blocks_about_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_hero_headline_locales_parent_id_idx" ON "pages_blocks_about_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_hero_photos_order_idx" ON "pages_blocks_about_hero_photos" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_hero_photos_parent_id_idx" ON "pages_blocks_about_hero_photos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_hero_photos_image_idx" ON "pages_blocks_about_hero_photos" USING btree ("image_id");
  CREATE INDEX "pages_blocks_about_hero_order_idx" ON "pages_blocks_about_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_hero_parent_id_idx" ON "pages_blocks_about_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_hero_path_idx" ON "pages_blocks_about_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_hero_sticker_idx" ON "pages_blocks_about_hero" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "pages_blocks_about_hero_locales_locale_parent_id_unique" ON "pages_blocks_about_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_hero_locales_parent_id_idx" ON "pages_blocks_about_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_founder_order_idx" ON "pages_blocks_about_founder" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_founder_parent_id_idx" ON "pages_blocks_about_founder" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_founder_path_idx" ON "pages_blocks_about_founder" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_founder_image_idx" ON "pages_blocks_about_founder" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_about_founder_locales_locale_parent_id_unique" ON "pages_blocks_about_founder_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_founder_locales_parent_id_idx" ON "pages_blocks_about_founder_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_headline_order_idx" ON "pages_blocks_about_what_we_do_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_what_we_do_headline_parent_id_idx" ON "pages_blocks_about_what_we_do_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_what_we_do_headline_locales_locale_parent" ON "pages_blocks_about_what_we_do_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_headline_locales_parent_id_idx" ON "pages_blocks_about_what_we_do_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_cards_links_order_idx" ON "pages_blocks_about_what_we_do_cards_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_what_we_do_cards_links_parent_id_idx" ON "pages_blocks_about_what_we_do_cards_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_what_we_do_cards_links_locales_locale_par" ON "pages_blocks_about_what_we_do_cards_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_cards_links_locales_parent_idx" ON "pages_blocks_about_what_we_do_cards_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_cards_order_idx" ON "pages_blocks_about_what_we_do_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_what_we_do_cards_parent_id_idx" ON "pages_blocks_about_what_we_do_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_cards_image_idx" ON "pages_blocks_about_what_we_do_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_about_what_we_do_cards_locales_locale_parent_id" ON "pages_blocks_about_what_we_do_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_cards_locales_parent_id_idx" ON "pages_blocks_about_what_we_do_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_order_idx" ON "pages_blocks_about_what_we_do" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_what_we_do_parent_id_idx" ON "pages_blocks_about_what_we_do" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_path_idx" ON "pages_blocks_about_what_we_do" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_about_what_we_do_locales_locale_parent_id_uniqu" ON "pages_blocks_about_what_we_do_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_what_we_do_locales_parent_id_idx" ON "pages_blocks_about_what_we_do_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_why_here_columns_order_idx" ON "pages_blocks_about_why_here_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_why_here_columns_parent_id_idx" ON "pages_blocks_about_why_here_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_why_here_columns_locales_locale_parent_id" ON "pages_blocks_about_why_here_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_why_here_columns_locales_parent_id_idx" ON "pages_blocks_about_why_here_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_why_here_order_idx" ON "pages_blocks_about_why_here" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_why_here_parent_id_idx" ON "pages_blocks_about_why_here" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_why_here_path_idx" ON "pages_blocks_about_why_here" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_why_here_image_idx" ON "pages_blocks_about_why_here" USING btree ("image_id");
  CREATE INDEX "pages_blocks_about_why_here_sticker_idx" ON "pages_blocks_about_why_here" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "pages_blocks_about_why_here_locales_locale_parent_id_unique" ON "pages_blocks_about_why_here_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_why_here_locales_parent_id_idx" ON "pages_blocks_about_why_here_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_team_members_order_idx" ON "pages_blocks_about_team_members" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_team_members_parent_id_idx" ON "pages_blocks_about_team_members" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_team_members_image_idx" ON "pages_blocks_about_team_members" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_about_team_members_locales_locale_parent_id_uni" ON "pages_blocks_about_team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_team_members_locales_parent_id_idx" ON "pages_blocks_about_team_members_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_team_order_idx" ON "pages_blocks_about_team" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_team_parent_id_idx" ON "pages_blocks_about_team" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_team_path_idx" ON "pages_blocks_about_team" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_about_team_locales_locale_parent_id_unique" ON "pages_blocks_about_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_team_locales_parent_id_idx" ON "pages_blocks_about_team_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_board_members_order_idx" ON "pages_blocks_about_board_members" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_board_members_parent_id_idx" ON "pages_blocks_about_board_members" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_board_members_locales_locale_parent_id_un" ON "pages_blocks_about_board_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_board_members_locales_parent_id_idx" ON "pages_blocks_about_board_members_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_board_order_idx" ON "pages_blocks_about_board" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_board_parent_id_idx" ON "pages_blocks_about_board" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_board_path_idx" ON "pages_blocks_about_board" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_about_board_locales_locale_parent_id_unique" ON "pages_blocks_about_board_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_board_locales_parent_id_idx" ON "pages_blocks_about_board_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_council_members_order_idx" ON "pages_blocks_about_council_members" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_council_members_parent_id_idx" ON "pages_blocks_about_council_members" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_council_members_locales_locale_parent_id_" ON "pages_blocks_about_council_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_council_members_locales_parent_id_idx" ON "pages_blocks_about_council_members_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_council_order_idx" ON "pages_blocks_about_council" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_council_parent_id_idx" ON "pages_blocks_about_council" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_council_path_idx" ON "pages_blocks_about_council" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_about_council_locales_locale_parent_id_unique" ON "pages_blocks_about_council_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_council_locales_parent_id_idx" ON "pages_blocks_about_council_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_report_cover_title_order_idx" ON "pages_blocks_about_report_cover_title" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_report_cover_title_parent_id_idx" ON "pages_blocks_about_report_cover_title" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_report_cover_title_locales_locale_parent_" ON "pages_blocks_about_report_cover_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_report_cover_title_locales_parent_id_idx" ON "pages_blocks_about_report_cover_title_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_report_paragraphs_order_idx" ON "pages_blocks_about_report_paragraphs" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_report_paragraphs_parent_id_idx" ON "pages_blocks_about_report_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_report_paragraphs_locales_locale_parent_i" ON "pages_blocks_about_report_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_report_paragraphs_locales_parent_id_idx" ON "pages_blocks_about_report_paragraphs_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_report_order_idx" ON "pages_blocks_about_report" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_report_parent_id_idx" ON "pages_blocks_about_report" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_report_path_idx" ON "pages_blocks_about_report" USING btree ("_path");
  CREATE INDEX "pages_blocks_about_report_sticker_idx" ON "pages_blocks_about_report" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "pages_blocks_about_report_locales_locale_parent_id_unique" ON "pages_blocks_about_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_report_locales_parent_id_idx" ON "pages_blocks_about_report_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_build_actions_order_idx" ON "pages_blocks_about_build_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_build_actions_parent_id_idx" ON "pages_blocks_about_build_actions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_about_build_actions_locales_locale_parent_id_un" ON "pages_blocks_about_build_actions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_build_actions_locales_parent_id_idx" ON "pages_blocks_about_build_actions_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_build_order_idx" ON "pages_blocks_about_build" USING btree ("_order");
  CREATE INDEX "pages_blocks_about_build_parent_id_idx" ON "pages_blocks_about_build" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_about_build_path_idx" ON "pages_blocks_about_build" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_about_build_locales_locale_parent_id_unique" ON "pages_blocks_about_build_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_about_build_locales_parent_id_idx" ON "pages_blocks_about_build_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_headline_order_idx" ON "_pages_v_blocks_about_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_hero_headline_parent_id_idx" ON "_pages_v_blocks_about_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_hero_headline_locales_locale_parent_id" ON "_pages_v_blocks_about_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_about_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_photos_order_idx" ON "_pages_v_blocks_about_hero_photos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_hero_photos_parent_id_idx" ON "_pages_v_blocks_about_hero_photos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_photos_image_idx" ON "_pages_v_blocks_about_hero_photos" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_about_hero_order_idx" ON "_pages_v_blocks_about_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_hero_parent_id_idx" ON "_pages_v_blocks_about_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_path_idx" ON "_pages_v_blocks_about_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_hero_sticker_idx" ON "_pages_v_blocks_about_hero" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_about_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_hero_locales_parent_id_idx" ON "_pages_v_blocks_about_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_founder_order_idx" ON "_pages_v_blocks_about_founder" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_founder_parent_id_idx" ON "_pages_v_blocks_about_founder" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_founder_path_idx" ON "_pages_v_blocks_about_founder" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_founder_image_idx" ON "_pages_v_blocks_about_founder" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_founder_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_about_founder_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_founder_locales_parent_id_idx" ON "_pages_v_blocks_about_founder_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_headline_order_idx" ON "_pages_v_blocks_about_what_we_do_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_headline_parent_id_idx" ON "_pages_v_blocks_about_what_we_do_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_what_we_do_headline_locales_locale_par" ON "_pages_v_blocks_about_what_we_do_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_headline_locales_parent_idx" ON "_pages_v_blocks_about_what_we_do_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_cards_links_order_idx" ON "_pages_v_blocks_about_what_we_do_cards_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_cards_links_parent_id_idx" ON "_pages_v_blocks_about_what_we_do_cards_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_what_we_do_cards_links_locales_locale_" ON "_pages_v_blocks_about_what_we_do_cards_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_cards_links_locales_par_idx" ON "_pages_v_blocks_about_what_we_do_cards_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_cards_order_idx" ON "_pages_v_blocks_about_what_we_do_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_cards_parent_id_idx" ON "_pages_v_blocks_about_what_we_do_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_cards_image_idx" ON "_pages_v_blocks_about_what_we_do_cards" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_what_we_do_cards_locales_locale_parent" ON "_pages_v_blocks_about_what_we_do_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_cards_locales_parent_id_idx" ON "_pages_v_blocks_about_what_we_do_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_order_idx" ON "_pages_v_blocks_about_what_we_do" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_parent_id_idx" ON "_pages_v_blocks_about_what_we_do" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_path_idx" ON "_pages_v_blocks_about_what_we_do" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_what_we_do_locales_locale_parent_id_un" ON "_pages_v_blocks_about_what_we_do_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_what_we_do_locales_parent_id_idx" ON "_pages_v_blocks_about_what_we_do_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_why_here_columns_order_idx" ON "_pages_v_blocks_about_why_here_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_why_here_columns_parent_id_idx" ON "_pages_v_blocks_about_why_here_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_why_here_columns_locales_locale_parent" ON "_pages_v_blocks_about_why_here_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_why_here_columns_locales_parent_id_idx" ON "_pages_v_blocks_about_why_here_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_why_here_order_idx" ON "_pages_v_blocks_about_why_here" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_why_here_parent_id_idx" ON "_pages_v_blocks_about_why_here" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_why_here_path_idx" ON "_pages_v_blocks_about_why_here" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_why_here_image_idx" ON "_pages_v_blocks_about_why_here" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_about_why_here_sticker_idx" ON "_pages_v_blocks_about_why_here" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_why_here_locales_locale_parent_id_uniq" ON "_pages_v_blocks_about_why_here_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_why_here_locales_parent_id_idx" ON "_pages_v_blocks_about_why_here_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_team_members_order_idx" ON "_pages_v_blocks_about_team_members" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_team_members_parent_id_idx" ON "_pages_v_blocks_about_team_members" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_team_members_image_idx" ON "_pages_v_blocks_about_team_members" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_team_members_locales_locale_parent_id_" ON "_pages_v_blocks_about_team_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_team_members_locales_parent_id_idx" ON "_pages_v_blocks_about_team_members_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_team_order_idx" ON "_pages_v_blocks_about_team" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_team_parent_id_idx" ON "_pages_v_blocks_about_team" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_team_path_idx" ON "_pages_v_blocks_about_team" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_team_locales_locale_parent_id_unique" ON "_pages_v_blocks_about_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_team_locales_parent_id_idx" ON "_pages_v_blocks_about_team_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_board_members_order_idx" ON "_pages_v_blocks_about_board_members" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_board_members_parent_id_idx" ON "_pages_v_blocks_about_board_members" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_board_members_locales_locale_parent_id" ON "_pages_v_blocks_about_board_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_board_members_locales_parent_id_idx" ON "_pages_v_blocks_about_board_members_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_board_order_idx" ON "_pages_v_blocks_about_board" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_board_parent_id_idx" ON "_pages_v_blocks_about_board" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_board_path_idx" ON "_pages_v_blocks_about_board" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_board_locales_locale_parent_id_unique" ON "_pages_v_blocks_about_board_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_board_locales_parent_id_idx" ON "_pages_v_blocks_about_board_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_council_members_order_idx" ON "_pages_v_blocks_about_council_members" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_council_members_parent_id_idx" ON "_pages_v_blocks_about_council_members" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_council_members_locales_locale_parent_" ON "_pages_v_blocks_about_council_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_council_members_locales_parent_id_idx" ON "_pages_v_blocks_about_council_members_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_council_order_idx" ON "_pages_v_blocks_about_council" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_council_parent_id_idx" ON "_pages_v_blocks_about_council" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_council_path_idx" ON "_pages_v_blocks_about_council" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_council_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_about_council_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_council_locales_parent_id_idx" ON "_pages_v_blocks_about_council_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_report_cover_title_order_idx" ON "_pages_v_blocks_about_report_cover_title" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_report_cover_title_parent_id_idx" ON "_pages_v_blocks_about_report_cover_title" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_report_cover_title_locales_locale_pare" ON "_pages_v_blocks_about_report_cover_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_report_cover_title_locales_parent__idx" ON "_pages_v_blocks_about_report_cover_title_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_report_paragraphs_order_idx" ON "_pages_v_blocks_about_report_paragraphs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_report_paragraphs_parent_id_idx" ON "_pages_v_blocks_about_report_paragraphs" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_report_paragraphs_locales_locale_paren" ON "_pages_v_blocks_about_report_paragraphs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_report_paragraphs_locales_parent_i_idx" ON "_pages_v_blocks_about_report_paragraphs_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_report_order_idx" ON "_pages_v_blocks_about_report" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_report_parent_id_idx" ON "_pages_v_blocks_about_report" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_report_path_idx" ON "_pages_v_blocks_about_report" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_about_report_sticker_idx" ON "_pages_v_blocks_about_report" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_report_locales_locale_parent_id_unique" ON "_pages_v_blocks_about_report_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_report_locales_parent_id_idx" ON "_pages_v_blocks_about_report_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_build_actions_order_idx" ON "_pages_v_blocks_about_build_actions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_build_actions_parent_id_idx" ON "_pages_v_blocks_about_build_actions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_build_actions_locales_locale_parent_id" ON "_pages_v_blocks_about_build_actions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_build_actions_locales_parent_id_idx" ON "_pages_v_blocks_about_build_actions_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_build_order_idx" ON "_pages_v_blocks_about_build" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_about_build_parent_id_idx" ON "_pages_v_blocks_about_build" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_about_build_path_idx" ON "_pages_v_blocks_about_build" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_about_build_locales_locale_parent_id_unique" ON "_pages_v_blocks_about_build_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_about_build_locales_parent_id_idx" ON "_pages_v_blocks_about_build_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_about_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_about_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_about_hero_photos" CASCADE;
  DROP TABLE "pages_blocks_about_hero" CASCADE;
  DROP TABLE "pages_blocks_about_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_about_founder" CASCADE;
  DROP TABLE "pages_blocks_about_founder_locales" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do_headline" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do_cards_links" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do_cards_links_locales" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do_cards" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do" CASCADE;
  DROP TABLE "pages_blocks_about_what_we_do_locales" CASCADE;
  DROP TABLE "pages_blocks_about_why_here_columns" CASCADE;
  DROP TABLE "pages_blocks_about_why_here_columns_locales" CASCADE;
  DROP TABLE "pages_blocks_about_why_here" CASCADE;
  DROP TABLE "pages_blocks_about_why_here_locales" CASCADE;
  DROP TABLE "pages_blocks_about_team_members" CASCADE;
  DROP TABLE "pages_blocks_about_team_members_locales" CASCADE;
  DROP TABLE "pages_blocks_about_team" CASCADE;
  DROP TABLE "pages_blocks_about_team_locales" CASCADE;
  DROP TABLE "pages_blocks_about_board_members" CASCADE;
  DROP TABLE "pages_blocks_about_board_members_locales" CASCADE;
  DROP TABLE "pages_blocks_about_board" CASCADE;
  DROP TABLE "pages_blocks_about_board_locales" CASCADE;
  DROP TABLE "pages_blocks_about_council_members" CASCADE;
  DROP TABLE "pages_blocks_about_council_members_locales" CASCADE;
  DROP TABLE "pages_blocks_about_council" CASCADE;
  DROP TABLE "pages_blocks_about_council_locales" CASCADE;
  DROP TABLE "pages_blocks_about_report_cover_title" CASCADE;
  DROP TABLE "pages_blocks_about_report_cover_title_locales" CASCADE;
  DROP TABLE "pages_blocks_about_report_paragraphs" CASCADE;
  DROP TABLE "pages_blocks_about_report_paragraphs_locales" CASCADE;
  DROP TABLE "pages_blocks_about_report" CASCADE;
  DROP TABLE "pages_blocks_about_report_locales" CASCADE;
  DROP TABLE "pages_blocks_about_build_actions" CASCADE;
  DROP TABLE "pages_blocks_about_build_actions_locales" CASCADE;
  DROP TABLE "pages_blocks_about_build" CASCADE;
  DROP TABLE "pages_blocks_about_build_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_about_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_hero_photos" CASCADE;
  DROP TABLE "_pages_v_blocks_about_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_about_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_founder" CASCADE;
  DROP TABLE "_pages_v_blocks_about_founder_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do_cards_links" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do_cards_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do" CASCADE;
  DROP TABLE "_pages_v_blocks_about_what_we_do_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_why_here_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_about_why_here_columns_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_why_here" CASCADE;
  DROP TABLE "_pages_v_blocks_about_why_here_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_team_members" CASCADE;
  DROP TABLE "_pages_v_blocks_about_team_members_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_team" CASCADE;
  DROP TABLE "_pages_v_blocks_about_team_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_board_members" CASCADE;
  DROP TABLE "_pages_v_blocks_about_board_members_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_board" CASCADE;
  DROP TABLE "_pages_v_blocks_about_board_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_council_members" CASCADE;
  DROP TABLE "_pages_v_blocks_about_council_members_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_council" CASCADE;
  DROP TABLE "_pages_v_blocks_about_council_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_report_cover_title" CASCADE;
  DROP TABLE "_pages_v_blocks_about_report_cover_title_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_report_paragraphs" CASCADE;
  DROP TABLE "_pages_v_blocks_about_report_paragraphs_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_report" CASCADE;
  DROP TABLE "_pages_v_blocks_about_report_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_build_actions" CASCADE;
  DROP TABLE "_pages_v_blocks_about_build_actions_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_about_build" CASCADE;
  DROP TABLE "_pages_v_blocks_about_build_locales" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_about_what_we_do_cards_surface";
  DROP TYPE "public"."enum_pages_blocks_about_team_members_tone";
  DROP TYPE "public"."enum_pages_blocks_about_build_actions_variant";
  DROP TYPE "public"."enum__pages_v_blocks_about_what_we_do_cards_surface";
  DROP TYPE "public"."enum__pages_v_blocks_about_team_members_tone";
  DROP TYPE "public"."enum__pages_v_blocks_about_build_actions_variant";`)
}
