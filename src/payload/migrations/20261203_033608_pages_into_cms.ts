import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_about_what_we_do_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum_pages_blocks_about_team_members_tone" AS ENUM('peach-warm', 'lemon', 'forest', 'cream', 'crimson');
  CREATE TYPE "public"."enum_pages_blocks_about_build_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum_pages_blocks_centers_locations_cities_status" AS ENUM('open', 'soon');
  CREATE TYPE "public"."enum_pages_blocks_centers_stats_stats_surface" AS ENUM('cobalt', 'lemon');
  CREATE TYPE "public"."enum_pages_blocks_btm_hero_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum_pages_blocks_btm_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum_pages_blocks_code_along_about_code_tokens_kind" AS ENUM('comment', 'keyword', 'string');
  CREATE TYPE "public"."enum_pages_blocks_donate_statement_segments_tone" AS ENUM('cobalt', 'forest');
  CREATE TYPE "public"."enum_donate_para_form" AS ENUM('text', 'lines');
  CREATE TYPE "public"."enum_donate_way_kind" AS ENUM('link', 'text', 'details');
  CREATE TYPE "public"."enum_pages_blocks_beyond_ready_week_days_tone" AS ENUM('cobalt', 'paper', 'ink', 'lemon');
  CREATE TYPE "public"."enum_pages_blocks_partner_who_audiences_key" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TYPE "public"."enum_pages_blocks_partner_who_initial" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TYPE "public"."enum_pages_blocks_signup_tiles_tiles_surface" AS ENUM('cobalt', 'forest');
  CREATE TYPE "public"."enum_pages_blocks_volunteer_hero_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum_pages_blocks_volunteer_ways_items_kind" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum_pages_blocks_volunteer_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_about_what_we_do_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_about_team_members_tone" AS ENUM('peach-warm', 'lemon', 'forest', 'cream', 'crimson');
  CREATE TYPE "public"."enum__pages_v_blocks_about_build_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum__pages_v_blocks_centers_locations_cities_status" AS ENUM('open', 'soon');
  CREATE TYPE "public"."enum__pages_v_blocks_centers_stats_stats_surface" AS ENUM('cobalt', 'lemon');
  CREATE TYPE "public"."enum__pages_v_blocks_btm_hero_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum__pages_v_blocks_btm_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_code_along_about_code_tokens_kind" AS ENUM('comment', 'keyword', 'string');
  CREATE TYPE "public"."enum__pages_v_blocks_donate_statement_segments_tone" AS ENUM('cobalt', 'forest');
  CREATE TYPE "public"."enum__donate_para_v_form" AS ENUM('text', 'lines');
  CREATE TYPE "public"."enum__donate_way_v_kind" AS ENUM('link', 'text', 'details');
  CREATE TYPE "public"."enum__pages_v_blocks_beyond_ready_week_days_tone" AS ENUM('cobalt', 'paper', 'ink', 'lemon');
  CREATE TYPE "public"."enum__pages_v_blocks_partner_who_audiences_key" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TYPE "public"."enum__pages_v_blocks_partner_who_initial" AS ENUM('employer', 'team', 'board', 'campus', 'funder', 'community', 'volunteer');
  CREATE TYPE "public"."enum__pages_v_blocks_signup_tiles_tiles_surface" AS ENUM('cobalt', 'forest');
  CREATE TYPE "public"."enum__pages_v_blocks_volunteer_hero_actions_variant" AS ENUM('ink', 'ghost');
  CREATE TYPE "public"."enum__pages_v_blocks_volunteer_ways_items_kind" AS ENUM('text', 'link');
  CREATE TYPE "public"."enum__pages_v_blocks_volunteer_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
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
  
  CREATE TABLE "pages_blocks_centers_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highlight" boolean
  );
  
  CREATE TABLE "pages_blocks_centers_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_centers_hero_locales" (
  	"lede" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"host_label" varchar,
  	"host_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_locations_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"status" "enum_pages_blocks_centers_locations_cities_status"
  );
  
  CREATE TABLE "pages_blocks_centers_locations_cities_locales" (
  	"name" varchar,
  	"status_label" varchar,
  	"detail" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_locations_elsewhere" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_locations_elsewhere_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_centers_locations_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_inside_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_inside_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_inside_strips" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"zoom" numeric
  );
  
  CREATE TABLE "pages_blocks_centers_inside_strips_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_inside" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_centers_inside_locales" (
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"strips_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_stats_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_centers_stats_stats_surface"
  );
  
  CREATE TABLE "pages_blocks_centers_stats_stats_locales" (
  	"value" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_centers_quote" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_centers_quote_locales" (
  	"text" varchar,
  	"attribution" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_join_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_join_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_join_want_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_join_want_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_join" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_centers_join_locales" (
  	"body" varchar,
  	"email_label" varchar,
  	"email_placeholder" varchar,
  	"want_label" varchar,
  	"zip_label" varchar,
  	"zip_placeholder" varchar,
  	"submit" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_centers_bring" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_centers_bring_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"then_image_id" integer,
  	"then_image_position" varchar,
  	"next_image_id" integer,
  	"next_image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_hero_locales" (
  	"current" varchar,
  	"badge" varchar,
  	"accent" varchar,
  	"lede_strong" varchar,
  	"lede_rest" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"then_caption" varchar,
  	"next_caption" varchar,
  	"next_accent" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_glance_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"starts_at" varchar,
  	"time_zone" varchar DEFAULT 'America/New_York',
  	"time_tbd" boolean,
  	"hide_after" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_glance_items_locales" (
  	"label" varchar,
  	"value" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_glance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_glance_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_stages_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_stages_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_stages_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_stages_stages_locales" (
  	"label" varchar,
  	"head" varchar,
  	"body" varchar,
  	"start" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_stages_locales" (
  	"intro" varchar,
  	"group_label" varchar,
  	"start_label" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_path_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_path_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_path_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"upcoming" boolean
  );
  
  CREATE TABLE "pages_blocks_btg_path_steps_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_path" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_path_locales" (
  	"intro" varchar,
  	"diagram_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_story_learners" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_story_learners_locales" (
  	"label" varchar,
  	"then" varchar,
  	"now" varchar,
  	"quote" varchar,
  	"name" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_story_locales" (
  	"group_label" varchar,
  	"then_label" varchar,
  	"now_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_team_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_team_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_team_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_team_people_locales" (
  	"name" varchar,
  	"role" varchar,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_team_locales" (
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"open" boolean
  );
  
  CREATE TABLE "pages_blocks_btg_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_faq_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_apply_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_apply_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_btg_apply" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"aside_cta_external" boolean,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_btg_apply_locales" (
  	"body" varchar,
  	"aside_title" varchar,
  	"aside_meta" varchar,
  	"aside_cta_label" varchar,
  	"aside_cta_href" varchar,
  	"sponsor_strong" varchar,
  	"sponsor_rest" varchar,
  	"sponsor_link_label" varchar,
  	"sponsor_link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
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
  
  CREATE TABLE "pages_blocks_code_along_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"mark" boolean
  );
  
  CREATE TABLE "pages_blocks_code_along_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_hero_lede" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_hero_lede_locales" (
  	"paragraph" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"logo_position" varchar,
  	"logo_size" numeric DEFAULT 240,
  	"still_id" integer,
  	"still_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_hero_locales" (
  	"breadcrumb_label" varchar,
  	"badge" varchar,
  	"credit" varchar,
  	"credit_emphasis" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_streaming" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_streaming_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"play_label" varchar,
  	"play_href" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_stat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_stat_locales" (
  	"badge" varchar,
  	"value" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_episodes_episodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_episodes_episodes_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"href" varchar,
  	"watch" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_episodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_episodes_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_about_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"mark" boolean
  );
  
  CREATE TABLE "pages_blocks_code_along_about_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_about_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_about_body_locales" (
  	"paragraph" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_about_code_tokens" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_code_along_about_code_tokens_kind"
  );
  
  CREATE TABLE "pages_blocks_code_along_about_code_tokens_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_about_code" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_about" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_about_locales" (
  	"badge" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"code_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_hosts_hosts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer
  );
  
  CREATE TABLE "pages_blocks_code_along_hosts_hosts_locales" (
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_hosts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_hosts_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_teach_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"mark" boolean
  );
  
  CREATE TABLE "pages_blocks_code_along_teach_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_teach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_teach_locales" (
  	"badge" varchar,
  	"lede" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_code_along_be_first" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_code_along_be_first_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"label" varchar,
  	"placeholder" varchar,
  	"submit" varchar,
  	"fine" varchar,
  	"fine_emphasis" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_give_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_give_body_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_give" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_donate_give_locales" (
  	"breadcrumb_aria_label" varchar,
  	"breadcrumb_home_label" varchar,
  	"breadcrumb_home_href" varchar,
  	"breadcrumb_current" varchar,
  	"headline_first" varchar,
  	"headline_accent" varchar,
  	"tagline" varchar,
  	"trust" varchar,
  	"other_ways_label" varchar,
  	"other_ways_href" varchar,
  	"fallback_label" varchar,
  	"donorbox_aria_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_statement_segments" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_donate_statement_segments_tone"
  );
  
  CREATE TABLE "pages_blocks_donate_statement_segments_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_donate_film_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_film_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_film" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_donate_film_locales" (
  	"href" varchar,
  	"aria_label" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_ways_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_ways_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "donate_part" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "donate_part_locales" (
  	"text" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "donate_line" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "donate_line_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "donate_para" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"form" "enum_donate_para_form" DEFAULT 'text'
  );
  
  CREATE TABLE "donate_way" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_donate_way_kind"
  );
  
  CREATE TABLE "donate_way_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_ways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "donate_question" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "donate_question_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_donate_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_donate_questions_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero_facts_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_hero_locales" (
  	"breadcrumb_current" varchar,
  	"brand" varchar,
  	"cohort" varchar,
  	"claim_before" varchar,
  	"claim_highlight" varchar,
  	"lede" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"groups_label" varchar,
  	"groups_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_roles_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_roles_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_roles_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"slug" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_roles_roles_locales" (
  	"label" varchar,
  	"problem" varchar,
  	"build" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_roles_locales" (
  	"intro" varchar,
  	"group_label" varchar,
  	"problem_label" varchar,
  	"build_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_skills_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_skills_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_skills_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_skills_skills_locales" (
  	"name" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_skills_locales" (
  	"intro" varchar,
  	"center_label" varchar,
  	"loop_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_week_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_week_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_week_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_beyond_ready_week_days_tone"
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_week_days_locales" (
  	"day" varchar,
  	"off" varchar,
  	"title" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_week" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_week_locales" (
  	"intro" varchar,
  	"closing" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_why_locales" (
  	"headline" varchar,
  	"claim_before" varchar,
  	"claim_highlight" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"open" boolean
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_faq_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join_body_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join_aside_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join_aside_lines_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join_bring_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join_bring_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_ready_join_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"bring_headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_report_frame" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"src" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_impact_report_frame_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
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
  	"breadcrumb_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_company_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric DEFAULT 44
  );
  
  CREATE TABLE "pages_blocks_partner_company" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_company_locales" (
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_who_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_pages_blocks_partner_who_audiences_key",
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_who_audiences_locales" (
  	"label" varchar,
  	"head" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_who" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"initial" "enum_pages_blocks_partner_who_initial" DEFAULT 'employer',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_who_locales" (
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
  
  CREATE TABLE "pages_blocks_partner_contact_want_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_partner_contact_want_options_locales" (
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
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_partner_contact_locales" (
  	"form_label" varchar,
  	"name_label" varchar,
  	"organization_label" varchar,
  	"email_label" varchar,
  	"email_placeholder" varchar,
  	"want_label" varchar,
  	"message_label" varchar,
  	"submit" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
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
  
  CREATE TABLE "pages_blocks_volunteer_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_volunteer_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_volunteer_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"external" boolean,
  	"variant" "enum_pages_blocks_volunteer_hero_actions_variant" DEFAULT 'ink'
  );
  
  CREATE TABLE "pages_blocks_volunteer_hero_actions_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_volunteer_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_volunteer_hero_locales" (
  	"breadcrumb_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_volunteer_ways_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_volunteer_ways_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_volunteer_ways_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_volunteer_ways_items_kind" DEFAULT 'text',
  	"link_external" boolean
  );
  
  CREATE TABLE "pages_blocks_volunteer_ways_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_volunteer_ways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"surface" "enum_pages_blocks_volunteer_ways_surface",
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_volunteer_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_volunteer_closing_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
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
  
  CREATE TABLE "_pages_v_blocks_centers_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"highlight" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_hero" (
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
  
  CREATE TABLE "_pages_v_blocks_centers_hero_locales" (
  	"lede" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"host_label" varchar,
  	"host_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_locations_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"status" "enum__pages_v_blocks_centers_locations_cities_status",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_locations_cities_locales" (
  	"name" varchar,
  	"status_label" varchar,
  	"detail" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_locations_elsewhere" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_locations_elsewhere_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_locations" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_locations_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_inside_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_inside_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_inside_strips" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"zoom" numeric,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_inside_strips_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_inside" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_inside_locales" (
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"strips_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_stats_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_centers_stats_stats_surface",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_stats_stats_locales" (
  	"value" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_quote" (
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
  
  CREATE TABLE "_pages_v_blocks_centers_quote_locales" (
  	"text" varchar,
  	"attribution" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_join_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_join_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_join_want_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_join_want_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_join" (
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
  
  CREATE TABLE "_pages_v_blocks_centers_join_locales" (
  	"body" varchar,
  	"email_label" varchar,
  	"email_placeholder" varchar,
  	"want_label" varchar,
  	"zip_label" varchar,
  	"zip_placeholder" varchar,
  	"submit" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_centers_bring" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_centers_bring_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"then_image_id" integer,
  	"then_image_position" varchar,
  	"next_image_id" integer,
  	"next_image_position" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_hero_locales" (
  	"current" varchar,
  	"badge" varchar,
  	"accent" varchar,
  	"lede_strong" varchar,
  	"lede_rest" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"then_caption" varchar,
  	"next_caption" varchar,
  	"next_accent" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_glance_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"starts_at" varchar,
  	"time_zone" varchar DEFAULT 'America/New_York',
  	"time_tbd" boolean,
  	"hide_after" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_glance_items_locales" (
  	"label" varchar,
  	"value" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_glance" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_glance_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_stages_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_stages_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_stages_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_stages_stages_locales" (
  	"label" varchar,
  	"head" varchar,
  	"body" varchar,
  	"start" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_stages" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_stages_locales" (
  	"intro" varchar,
  	"group_label" varchar,
  	"start_label" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_path_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_path_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_path_steps" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"upcoming" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_path_steps_locales" (
  	"kicker" varchar,
  	"title" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_path" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_path_locales" (
  	"intro" varchar,
  	"diagram_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_story_learners" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_story_learners_locales" (
  	"label" varchar,
  	"then" varchar,
  	"now" varchar,
  	"quote" varchar,
  	"name" varchar,
  	"text" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_story" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_story_locales" (
  	"group_label" varchar,
  	"then_label" varchar,
  	"now_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_team_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_team_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_team_people" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_team_people_locales" (
  	"name" varchar,
  	"role" varchar,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_team" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_team_locales" (
  	"intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"open" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_faq_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_apply_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_apply_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_btg_apply" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"aside_cta_external" boolean,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_btg_apply_locales" (
  	"body" varchar,
  	"aside_title" varchar,
  	"aside_meta" varchar,
  	"aside_cta_label" varchar,
  	"aside_cta_href" varchar,
  	"sponsor_strong" varchar,
  	"sponsor_rest" varchar,
  	"sponsor_link_label" varchar,
  	"sponsor_link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "_pages_v_blocks_code_along_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"mark" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hero_lede" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hero_lede_locales" (
  	"paragraph" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"logo_position" varchar,
  	"logo_size" numeric DEFAULT 240,
  	"still_id" integer,
  	"still_position" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hero_locales" (
  	"breadcrumb_label" varchar,
  	"badge" varchar,
  	"credit" varchar,
  	"credit_emphasis" varchar,
  	"primary_cta_label" varchar,
  	"primary_cta_href" varchar,
  	"secondary_cta_label" varchar,
  	"secondary_cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_streaming" (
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
  
  CREATE TABLE "_pages_v_blocks_code_along_streaming_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"play_label" varchar,
  	"play_href" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_stat" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_stat_locales" (
  	"badge" varchar,
  	"value" varchar,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_episodes_episodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_episodes_episodes_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"href" varchar,
  	"watch" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_episodes" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_episodes_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"mark" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_body_locales" (
  	"paragraph" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_code_tokens" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_code_along_about_code_tokens_kind",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_code_tokens_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_code" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_about_locales" (
  	"badge" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"code_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hosts_hosts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hosts_hosts_locales" (
  	"name" varchar,
  	"role" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hosts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_hosts_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_teach_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"mark" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_teach_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_teach" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_teach_locales" (
  	"badge" varchar,
  	"lede" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_be_first" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_code_along_be_first_locales" (
  	"badge" varchar,
  	"headline" varchar,
  	"lede" varchar,
  	"label" varchar,
  	"placeholder" varchar,
  	"submit" varchar,
  	"fine" varchar,
  	"fine_emphasis" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_give_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_donate_give_body_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_give" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_donate_give_locales" (
  	"breadcrumb_aria_label" varchar,
  	"breadcrumb_home_label" varchar,
  	"breadcrumb_home_href" varchar,
  	"breadcrumb_current" varchar,
  	"headline_first" varchar,
  	"headline_accent" varchar,
  	"tagline" varchar,
  	"trust" varchar,
  	"other_ways_label" varchar,
  	"other_ways_href" varchar,
  	"fallback_label" varchar,
  	"donorbox_aria_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_statement_segments" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_donate_statement_segments_tone",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_donate_statement_segments_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_donate_film_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_donate_film_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_film" (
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
  
  CREATE TABLE "_pages_v_blocks_donate_film_locales" (
  	"href" varchar,
  	"aria_label" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_ways_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_donate_ways_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_donate_part_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_donate_part_v_locales" (
  	"text" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_donate_line_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_donate_line_v_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_donate_para_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"form" "enum__donate_para_v_form" DEFAULT 'text',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_donate_way_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__donate_way_v_kind",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_donate_way_v_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_ways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_donate_question_v" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_donate_question_v_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_donate_questions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_donate_questions_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero_facts_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero" (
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
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_hero_locales" (
  	"breadcrumb_current" varchar,
  	"brand" varchar,
  	"cohort" varchar,
  	"claim_before" varchar,
  	"claim_highlight" varchar,
  	"lede" varchar,
  	"primary_label" varchar,
  	"primary_href" varchar,
  	"secondary_label" varchar,
  	"secondary_href" varchar,
  	"groups_label" varchar,
  	"groups_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_roles_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_roles_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_roles_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_roles_roles_locales" (
  	"label" varchar,
  	"problem" varchar,
  	"build" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_roles_locales" (
  	"intro" varchar,
  	"group_label" varchar,
  	"problem_label" varchar,
  	"build_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_skills_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_skills_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_skills_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_skills_skills_locales" (
  	"name" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_skills_locales" (
  	"intro" varchar,
  	"center_label" varchar,
  	"loop_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_week_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_week_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_week_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_beyond_ready_week_days_tone",
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_week_days_locales" (
  	"day" varchar,
  	"off" varchar,
  	"title" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_week" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_week_locales" (
  	"intro" varchar,
  	"closing" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_why_locales" (
  	"headline" varchar,
  	"claim_before" varchar,
  	"claim_highlight" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"open" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_faq_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join_body_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join_aside_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join_aside_lines_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join_bring_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join_bring_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_ready_join_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"bring_headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_report_frame" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"src" varchar,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_impact_report_frame_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  	"breadcrumb_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_company_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric DEFAULT 44,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_company" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_company_locales" (
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_who_audiences" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" "enum__pages_v_blocks_partner_who_audiences_key",
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_who_audiences_locales" (
  	"label" varchar,
  	"head" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_partner_who" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"initial" "enum__pages_v_blocks_partner_who_initial" DEFAULT 'employer',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_who_locales" (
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
  
  CREATE TABLE "_pages_v_blocks_partner_contact_want_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_want_options_locales" (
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
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_partner_contact_locales" (
  	"form_label" varchar,
  	"name_label" varchar,
  	"organization_label" varchar,
  	"email_label" varchar,
  	"email_placeholder" varchar,
  	"want_label" varchar,
  	"message_label" varchar,
  	"submit" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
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
  
  CREATE TABLE "_pages_v_blocks_volunteer_hero_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_hero_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_hero_actions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"external" boolean,
  	"variant" "enum__pages_v_blocks_volunteer_hero_actions_variant" DEFAULT 'ink',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_hero_actions_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_hero_locales" (
  	"breadcrumb_label" varchar,
  	"home_label" varchar,
  	"home_href" varchar,
  	"current" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_ways_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_ways_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_ways_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_volunteer_ways_items_kind" DEFAULT 'text',
  	"link_external" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_ways_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_ways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"surface" "enum__pages_v_blocks_volunteer_ways_surface",
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_closing" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_volunteer_closing_locales" (
  	"headline" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages" ADD COLUMN "nav_current" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_nav_current" varchar;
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
  ALTER TABLE "pages_blocks_centers_hero_breadcrumb" ADD CONSTRAINT "pages_blocks_centers_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_hero_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_centers_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_hero_headline" ADD CONSTRAINT "pages_blocks_centers_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_hero_headline_locales" ADD CONSTRAINT "pages_blocks_centers_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_hero" ADD CONSTRAINT "pages_blocks_centers_hero_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_hero" ADD CONSTRAINT "pages_blocks_centers_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_hero_locales" ADD CONSTRAINT "pages_blocks_centers_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_locations_cities" ADD CONSTRAINT "pages_blocks_centers_locations_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_locations_cities_locales" ADD CONSTRAINT "pages_blocks_centers_locations_cities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_locations_cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_locations_elsewhere" ADD CONSTRAINT "pages_blocks_centers_locations_elsewhere_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_locations_elsewhere_locales" ADD CONSTRAINT "pages_blocks_centers_locations_elsewhere_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_locations_elsewhere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_locations" ADD CONSTRAINT "pages_blocks_centers_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_locations_locales" ADD CONSTRAINT "pages_blocks_centers_locations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_inside_headline" ADD CONSTRAINT "pages_blocks_centers_inside_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_inside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_inside_headline_locales" ADD CONSTRAINT "pages_blocks_centers_inside_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_inside_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_inside_strips" ADD CONSTRAINT "pages_blocks_centers_inside_strips_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_inside_strips" ADD CONSTRAINT "pages_blocks_centers_inside_strips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_inside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_inside_strips_locales" ADD CONSTRAINT "pages_blocks_centers_inside_strips_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_inside_strips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_inside" ADD CONSTRAINT "pages_blocks_centers_inside_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_inside_locales" ADD CONSTRAINT "pages_blocks_centers_inside_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_inside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_stats_stats" ADD CONSTRAINT "pages_blocks_centers_stats_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_stats_stats_locales" ADD CONSTRAINT "pages_blocks_centers_stats_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_stats_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_stats" ADD CONSTRAINT "pages_blocks_centers_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_quote" ADD CONSTRAINT "pages_blocks_centers_quote_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_quote" ADD CONSTRAINT "pages_blocks_centers_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_quote_locales" ADD CONSTRAINT "pages_blocks_centers_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_join_headline" ADD CONSTRAINT "pages_blocks_centers_join_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_join_headline_locales" ADD CONSTRAINT "pages_blocks_centers_join_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_join_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_join_want_options" ADD CONSTRAINT "pages_blocks_centers_join_want_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_join_want_options_locales" ADD CONSTRAINT "pages_blocks_centers_join_want_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_join_want_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_join" ADD CONSTRAINT "pages_blocks_centers_join_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_join" ADD CONSTRAINT "pages_blocks_centers_join_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_join_locales" ADD CONSTRAINT "pages_blocks_centers_join_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_bring" ADD CONSTRAINT "pages_blocks_centers_bring_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_centers_bring_locales" ADD CONSTRAINT "pages_blocks_centers_bring_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_centers_bring"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero_breadcrumb" ADD CONSTRAINT "pages_blocks_btg_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_btg_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero_headline" ADD CONSTRAINT "pages_blocks_btg_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero_headline_locales" ADD CONSTRAINT "pages_blocks_btg_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero" ADD CONSTRAINT "pages_blocks_btg_hero_then_image_id_media_id_fk" FOREIGN KEY ("then_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero" ADD CONSTRAINT "pages_blocks_btg_hero_next_image_id_media_id_fk" FOREIGN KEY ("next_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero" ADD CONSTRAINT "pages_blocks_btg_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_hero_locales" ADD CONSTRAINT "pages_blocks_btg_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_glance_items" ADD CONSTRAINT "pages_blocks_btg_glance_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_glance_items_locales" ADD CONSTRAINT "pages_blocks_btg_glance_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_glance_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_glance" ADD CONSTRAINT "pages_blocks_btg_glance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_glance_locales" ADD CONSTRAINT "pages_blocks_btg_glance_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_stages_headline" ADD CONSTRAINT "pages_blocks_btg_stages_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_stages_headline_locales" ADD CONSTRAINT "pages_blocks_btg_stages_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_stages_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_stages_stages" ADD CONSTRAINT "pages_blocks_btg_stages_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_stages_stages_locales" ADD CONSTRAINT "pages_blocks_btg_stages_stages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_stages_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_stages" ADD CONSTRAINT "pages_blocks_btg_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_stages_locales" ADD CONSTRAINT "pages_blocks_btg_stages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_path_headline" ADD CONSTRAINT "pages_blocks_btg_path_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_path"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_path_headline_locales" ADD CONSTRAINT "pages_blocks_btg_path_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_path_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_path_steps" ADD CONSTRAINT "pages_blocks_btg_path_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_path"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_path_steps_locales" ADD CONSTRAINT "pages_blocks_btg_path_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_path_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_path" ADD CONSTRAINT "pages_blocks_btg_path_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_path_locales" ADD CONSTRAINT "pages_blocks_btg_path_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_path"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_story_learners" ADD CONSTRAINT "pages_blocks_btg_story_learners_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_story_learners" ADD CONSTRAINT "pages_blocks_btg_story_learners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_story_learners_locales" ADD CONSTRAINT "pages_blocks_btg_story_learners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_story_learners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_story" ADD CONSTRAINT "pages_blocks_btg_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_story_locales" ADD CONSTRAINT "pages_blocks_btg_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_team_headline" ADD CONSTRAINT "pages_blocks_btg_team_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_team_headline_locales" ADD CONSTRAINT "pages_blocks_btg_team_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_team_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_team_people" ADD CONSTRAINT "pages_blocks_btg_team_people_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_team_people" ADD CONSTRAINT "pages_blocks_btg_team_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_team_people_locales" ADD CONSTRAINT "pages_blocks_btg_team_people_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_team_people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_team" ADD CONSTRAINT "pages_blocks_btg_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_team_locales" ADD CONSTRAINT "pages_blocks_btg_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_faq_items" ADD CONSTRAINT "pages_blocks_btg_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_faq_items_locales" ADD CONSTRAINT "pages_blocks_btg_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_faq" ADD CONSTRAINT "pages_blocks_btg_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_faq_locales" ADD CONSTRAINT "pages_blocks_btg_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_apply_headline" ADD CONSTRAINT "pages_blocks_btg_apply_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_apply"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_apply_headline_locales" ADD CONSTRAINT "pages_blocks_btg_apply_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_apply_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_apply" ADD CONSTRAINT "pages_blocks_btg_apply_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_btg_apply_locales" ADD CONSTRAINT "pages_blocks_btg_apply_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_btg_apply"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "pages_blocks_code_along_hero_breadcrumb" ADD CONSTRAINT "pages_blocks_code_along_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_code_along_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero_headline" ADD CONSTRAINT "pages_blocks_code_along_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero_headline_locales" ADD CONSTRAINT "pages_blocks_code_along_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero_lede" ADD CONSTRAINT "pages_blocks_code_along_hero_lede_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero_lede_locales" ADD CONSTRAINT "pages_blocks_code_along_hero_lede_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero_lede"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero" ADD CONSTRAINT "pages_blocks_code_along_hero_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero" ADD CONSTRAINT "pages_blocks_code_along_hero_still_id_media_id_fk" FOREIGN KEY ("still_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero" ADD CONSTRAINT "pages_blocks_code_along_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hero_locales" ADD CONSTRAINT "pages_blocks_code_along_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_streaming" ADD CONSTRAINT "pages_blocks_code_along_streaming_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_streaming" ADD CONSTRAINT "pages_blocks_code_along_streaming_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_streaming_locales" ADD CONSTRAINT "pages_blocks_code_along_streaming_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_streaming"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_stat" ADD CONSTRAINT "pages_blocks_code_along_stat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_stat_locales" ADD CONSTRAINT "pages_blocks_code_along_stat_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_stat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_episodes_episodes" ADD CONSTRAINT "pages_blocks_code_along_episodes_episodes_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_episodes_episodes" ADD CONSTRAINT "pages_blocks_code_along_episodes_episodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_episodes_episodes_locales" ADD CONSTRAINT "pages_blocks_code_along_episodes_episodes_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_episodes_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_episodes" ADD CONSTRAINT "pages_blocks_code_along_episodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_episodes_locales" ADD CONSTRAINT "pages_blocks_code_along_episodes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_headline" ADD CONSTRAINT "pages_blocks_code_along_about_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_headline_locales" ADD CONSTRAINT "pages_blocks_code_along_about_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_body" ADD CONSTRAINT "pages_blocks_code_along_about_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_body_locales" ADD CONSTRAINT "pages_blocks_code_along_about_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_code_tokens" ADD CONSTRAINT "pages_blocks_code_along_about_code_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_code_tokens_locales" ADD CONSTRAINT "pages_blocks_code_along_about_code_tokens_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about_code_tokens"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_code" ADD CONSTRAINT "pages_blocks_code_along_about_code_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about" ADD CONSTRAINT "pages_blocks_code_along_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_about_locales" ADD CONSTRAINT "pages_blocks_code_along_about_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hosts_hosts" ADD CONSTRAINT "pages_blocks_code_along_hosts_hosts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hosts_hosts" ADD CONSTRAINT "pages_blocks_code_along_hosts_hosts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hosts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hosts_hosts_locales" ADD CONSTRAINT "pages_blocks_code_along_hosts_hosts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hosts_hosts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hosts" ADD CONSTRAINT "pages_blocks_code_along_hosts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_hosts_locales" ADD CONSTRAINT "pages_blocks_code_along_hosts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_hosts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_teach_headline" ADD CONSTRAINT "pages_blocks_code_along_teach_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_teach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_teach_headline_locales" ADD CONSTRAINT "pages_blocks_code_along_teach_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_teach_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_teach" ADD CONSTRAINT "pages_blocks_code_along_teach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_teach_locales" ADD CONSTRAINT "pages_blocks_code_along_teach_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_teach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_be_first" ADD CONSTRAINT "pages_blocks_code_along_be_first_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_code_along_be_first_locales" ADD CONSTRAINT "pages_blocks_code_along_be_first_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_code_along_be_first"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_give_body" ADD CONSTRAINT "pages_blocks_donate_give_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_give"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_give_body_locales" ADD CONSTRAINT "pages_blocks_donate_give_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_give_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_give" ADD CONSTRAINT "pages_blocks_donate_give_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_give_locales" ADD CONSTRAINT "pages_blocks_donate_give_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_give"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_statement_segments" ADD CONSTRAINT "pages_blocks_donate_statement_segments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_statement_segments_locales" ADD CONSTRAINT "pages_blocks_donate_statement_segments_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_statement_segments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_statement" ADD CONSTRAINT "pages_blocks_donate_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_film_headline" ADD CONSTRAINT "pages_blocks_donate_film_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_film"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_film_headline_locales" ADD CONSTRAINT "pages_blocks_donate_film_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_film_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_film" ADD CONSTRAINT "pages_blocks_donate_film_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_film" ADD CONSTRAINT "pages_blocks_donate_film_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_film_locales" ADD CONSTRAINT "pages_blocks_donate_film_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_film"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_ways_headline" ADD CONSTRAINT "pages_blocks_donate_ways_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_ways_headline_locales" ADD CONSTRAINT "pages_blocks_donate_ways_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_ways_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_part" ADD CONSTRAINT "donate_part_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."donate_para"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_part_locales" ADD CONSTRAINT "donate_part_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."donate_part"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_line" ADD CONSTRAINT "donate_line_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."donate_para"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_line_locales" ADD CONSTRAINT "donate_line_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."donate_line"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_para" ADD CONSTRAINT "donate_para_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."donate_way"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_way" ADD CONSTRAINT "donate_way_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_way_locales" ADD CONSTRAINT "donate_way_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."donate_way"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_ways" ADD CONSTRAINT "pages_blocks_donate_ways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_question" ADD CONSTRAINT "donate_question_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "donate_question_locales" ADD CONSTRAINT "donate_question_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."donate_question"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_questions" ADD CONSTRAINT "pages_blocks_donate_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_donate_questions_locales" ADD CONSTRAINT "pages_blocks_donate_questions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_donate_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero_breadcrumb" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_breadcrumb_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero_title" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero_title_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_title_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_hero_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero_facts" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero_facts_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_hero_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_hero_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_roles_headline" ADD CONSTRAINT "pages_blocks_beyond_ready_roles_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_roles_headline_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_roles_headline_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_roles_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_roles_roles" ADD CONSTRAINT "pages_blocks_beyond_ready_roles_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_roles_roles_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_roles_roles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_roles_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_roles" ADD CONSTRAINT "pages_blocks_beyond_ready_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_roles_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_roles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_skills_headline" ADD CONSTRAINT "pages_blocks_beyond_ready_skills_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_skills_headline_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_skills_headline_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_skills_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_skills_skills" ADD CONSTRAINT "pages_blocks_beyond_ready_skills_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_skills_skills_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_skills_skills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_skills_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_skills" ADD CONSTRAINT "pages_blocks_beyond_ready_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_skills_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_skills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_week_headline" ADD CONSTRAINT "pages_blocks_beyond_ready_week_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_week_headline_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_week_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_week_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_week_days" ADD CONSTRAINT "pages_blocks_beyond_ready_week_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_week_days_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_week_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_week_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_week" ADD CONSTRAINT "pages_blocks_beyond_ready_week_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_week_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_week_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_why" ADD CONSTRAINT "pages_blocks_beyond_ready_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_why_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_faq_items" ADD CONSTRAINT "pages_blocks_beyond_ready_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_faq_items_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_faq" ADD CONSTRAINT "pages_blocks_beyond_ready_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_faq_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join_body" ADD CONSTRAINT "pages_blocks_beyond_ready_join_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join_body_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_join_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_join_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join_aside_lines" ADD CONSTRAINT "pages_blocks_beyond_ready_join_aside_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join_aside_lines_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_join_aside_lines_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_join_aside_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join_bring_items" ADD CONSTRAINT "pages_blocks_beyond_ready_join_bring_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join_bring_items_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_join_bring_items_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_join_bring_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join" ADD CONSTRAINT "pages_blocks_beyond_ready_join_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_ready_join_locales" ADD CONSTRAINT "pages_blocks_beyond_ready_join_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_report_frame" ADD CONSTRAINT "pages_blocks_impact_report_frame_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_report_frame_locales" ADD CONSTRAINT "pages_blocks_impact_report_frame_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_report_frame"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_hero_headline" ADD CONSTRAINT "pages_blocks_partner_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_hero_headline_locales" ADD CONSTRAINT "pages_blocks_partner_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_hero" ADD CONSTRAINT "pages_blocks_partner_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_hero_locales" ADD CONSTRAINT "pages_blocks_partner_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_company_logos" ADD CONSTRAINT "pages_blocks_partner_company_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_company_logos" ADD CONSTRAINT "pages_blocks_partner_company_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_company" ADD CONSTRAINT "pages_blocks_partner_company_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_company_locales" ADD CONSTRAINT "pages_blocks_partner_company_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_who_audiences" ADD CONSTRAINT "pages_blocks_partner_who_audiences_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_who_audiences" ADD CONSTRAINT "pages_blocks_partner_who_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_who"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_who_audiences_locales" ADD CONSTRAINT "pages_blocks_partner_who_audiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_who_audiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_who" ADD CONSTRAINT "pages_blocks_partner_who_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_who_locales" ADD CONSTRAINT "pages_blocks_partner_who_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_who"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_headline" ADD CONSTRAINT "pages_blocks_partner_contact_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_headline_locales" ADD CONSTRAINT "pages_blocks_partner_contact_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_intro" ADD CONSTRAINT "pages_blocks_partner_contact_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_intro_locales" ADD CONSTRAINT "pages_blocks_partner_contact_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_address" ADD CONSTRAINT "pages_blocks_partner_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_address_locales" ADD CONSTRAINT "pages_blocks_partner_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_address"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_want_options" ADD CONSTRAINT "pages_blocks_partner_contact_want_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_want_options_locales" ADD CONSTRAINT "pages_blocks_partner_contact_want_options_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact_want_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact" ADD CONSTRAINT "pages_blocks_partner_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_partner_contact_locales" ADD CONSTRAINT "pages_blocks_partner_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "pages_blocks_volunteer_hero_headline" ADD CONSTRAINT "pages_blocks_volunteer_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_hero_headline_locales" ADD CONSTRAINT "pages_blocks_volunteer_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_hero_actions" ADD CONSTRAINT "pages_blocks_volunteer_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_hero_actions_locales" ADD CONSTRAINT "pages_blocks_volunteer_hero_actions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_hero_actions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_hero" ADD CONSTRAINT "pages_blocks_volunteer_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_hero_locales" ADD CONSTRAINT "pages_blocks_volunteer_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_ways_headline" ADD CONSTRAINT "pages_blocks_volunteer_ways_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_ways_headline_locales" ADD CONSTRAINT "pages_blocks_volunteer_ways_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_ways_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_ways_items" ADD CONSTRAINT "pages_blocks_volunteer_ways_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_ways_items_locales" ADD CONSTRAINT "pages_blocks_volunteer_ways_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_ways_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_ways" ADD CONSTRAINT "pages_blocks_volunteer_ways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_closing" ADD CONSTRAINT "pages_blocks_volunteer_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_volunteer_closing_locales" ADD CONSTRAINT "pages_blocks_volunteer_closing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_volunteer_closing"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "_pages_v_blocks_centers_hero_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_centers_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_hero_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_centers_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_hero_headline" ADD CONSTRAINT "_pages_v_blocks_centers_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_centers_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_hero" ADD CONSTRAINT "_pages_v_blocks_centers_hero_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_hero" ADD CONSTRAINT "_pages_v_blocks_centers_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_hero_locales" ADD CONSTRAINT "_pages_v_blocks_centers_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_locations_cities" ADD CONSTRAINT "_pages_v_blocks_centers_locations_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_locations_cities_locales" ADD CONSTRAINT "_pages_v_blocks_centers_locations_cities_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_locations_cities"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_locations_elsewhere" ADD CONSTRAINT "_pages_v_blocks_centers_locations_elsewhere_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_locations_elsewhere_locales" ADD CONSTRAINT "_pages_v_blocks_centers_locations_elsewhere_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_locations_elsewhere"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_locations" ADD CONSTRAINT "_pages_v_blocks_centers_locations_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_locations_locales" ADD CONSTRAINT "_pages_v_blocks_centers_locations_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_inside_headline" ADD CONSTRAINT "_pages_v_blocks_centers_inside_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_inside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_inside_headline_locales" ADD CONSTRAINT "_pages_v_blocks_centers_inside_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_inside_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_inside_strips" ADD CONSTRAINT "_pages_v_blocks_centers_inside_strips_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_inside_strips" ADD CONSTRAINT "_pages_v_blocks_centers_inside_strips_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_inside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_inside_strips_locales" ADD CONSTRAINT "_pages_v_blocks_centers_inside_strips_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_inside_strips"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_inside" ADD CONSTRAINT "_pages_v_blocks_centers_inside_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_inside_locales" ADD CONSTRAINT "_pages_v_blocks_centers_inside_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_inside"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_stats_stats" ADD CONSTRAINT "_pages_v_blocks_centers_stats_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_stats_stats_locales" ADD CONSTRAINT "_pages_v_blocks_centers_stats_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_stats_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_stats" ADD CONSTRAINT "_pages_v_blocks_centers_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_quote" ADD CONSTRAINT "_pages_v_blocks_centers_quote_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_quote" ADD CONSTRAINT "_pages_v_blocks_centers_quote_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_quote_locales" ADD CONSTRAINT "_pages_v_blocks_centers_quote_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_quote"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_join_headline" ADD CONSTRAINT "_pages_v_blocks_centers_join_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_join_headline_locales" ADD CONSTRAINT "_pages_v_blocks_centers_join_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_join_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_join_want_options" ADD CONSTRAINT "_pages_v_blocks_centers_join_want_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_join_want_options_locales" ADD CONSTRAINT "_pages_v_blocks_centers_join_want_options_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_join_want_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_join" ADD CONSTRAINT "_pages_v_blocks_centers_join_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_join" ADD CONSTRAINT "_pages_v_blocks_centers_join_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_join_locales" ADD CONSTRAINT "_pages_v_blocks_centers_join_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_bring" ADD CONSTRAINT "_pages_v_blocks_centers_bring_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_centers_bring_locales" ADD CONSTRAINT "_pages_v_blocks_centers_bring_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_centers_bring"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_btg_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_btg_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero_headline" ADD CONSTRAINT "_pages_v_blocks_btg_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_btg_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero" ADD CONSTRAINT "_pages_v_blocks_btg_hero_then_image_id_media_id_fk" FOREIGN KEY ("then_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero" ADD CONSTRAINT "_pages_v_blocks_btg_hero_next_image_id_media_id_fk" FOREIGN KEY ("next_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero" ADD CONSTRAINT "_pages_v_blocks_btg_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_hero_locales" ADD CONSTRAINT "_pages_v_blocks_btg_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_glance_items" ADD CONSTRAINT "_pages_v_blocks_btg_glance_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_glance_items_locales" ADD CONSTRAINT "_pages_v_blocks_btg_glance_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_glance_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_glance" ADD CONSTRAINT "_pages_v_blocks_btg_glance_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_glance_locales" ADD CONSTRAINT "_pages_v_blocks_btg_glance_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_glance"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_stages_headline" ADD CONSTRAINT "_pages_v_blocks_btg_stages_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_stages_headline_locales" ADD CONSTRAINT "_pages_v_blocks_btg_stages_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_stages_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_stages_stages" ADD CONSTRAINT "_pages_v_blocks_btg_stages_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_stages_stages_locales" ADD CONSTRAINT "_pages_v_blocks_btg_stages_stages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_stages_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_stages" ADD CONSTRAINT "_pages_v_blocks_btg_stages_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_stages_locales" ADD CONSTRAINT "_pages_v_blocks_btg_stages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_stages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_path_headline" ADD CONSTRAINT "_pages_v_blocks_btg_path_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_path"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_path_headline_locales" ADD CONSTRAINT "_pages_v_blocks_btg_path_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_path_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_path_steps" ADD CONSTRAINT "_pages_v_blocks_btg_path_steps_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_path"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_path_steps_locales" ADD CONSTRAINT "_pages_v_blocks_btg_path_steps_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_path_steps"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_path" ADD CONSTRAINT "_pages_v_blocks_btg_path_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_path_locales" ADD CONSTRAINT "_pages_v_blocks_btg_path_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_path"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_story_learners" ADD CONSTRAINT "_pages_v_blocks_btg_story_learners_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_story_learners" ADD CONSTRAINT "_pages_v_blocks_btg_story_learners_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_story_learners_locales" ADD CONSTRAINT "_pages_v_blocks_btg_story_learners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_story_learners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_story" ADD CONSTRAINT "_pages_v_blocks_btg_story_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_story_locales" ADD CONSTRAINT "_pages_v_blocks_btg_story_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_story"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_team_headline" ADD CONSTRAINT "_pages_v_blocks_btg_team_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_team_headline_locales" ADD CONSTRAINT "_pages_v_blocks_btg_team_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_team_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_team_people" ADD CONSTRAINT "_pages_v_blocks_btg_team_people_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_team_people" ADD CONSTRAINT "_pages_v_blocks_btg_team_people_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_team_people_locales" ADD CONSTRAINT "_pages_v_blocks_btg_team_people_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_team_people"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_team" ADD CONSTRAINT "_pages_v_blocks_btg_team_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_team_locales" ADD CONSTRAINT "_pages_v_blocks_btg_team_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_team"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_faq_items" ADD CONSTRAINT "_pages_v_blocks_btg_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_faq_items_locales" ADD CONSTRAINT "_pages_v_blocks_btg_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_faq" ADD CONSTRAINT "_pages_v_blocks_btg_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_faq_locales" ADD CONSTRAINT "_pages_v_blocks_btg_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_apply_headline" ADD CONSTRAINT "_pages_v_blocks_btg_apply_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_apply"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_apply_headline_locales" ADD CONSTRAINT "_pages_v_blocks_btg_apply_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_apply_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_apply" ADD CONSTRAINT "_pages_v_blocks_btg_apply_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_btg_apply_locales" ADD CONSTRAINT "_pages_v_blocks_btg_apply_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_btg_apply"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "_pages_v_blocks_code_along_hero_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_breadcrumb_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_headline" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_headline_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_lede" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_lede_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_lede_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_lede_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero_lede"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_still_id_media_id_fk" FOREIGN KEY ("still_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hero_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_streaming" ADD CONSTRAINT "_pages_v_blocks_code_along_streaming_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_streaming" ADD CONSTRAINT "_pages_v_blocks_code_along_streaming_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_streaming_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_streaming_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_streaming"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_stat" ADD CONSTRAINT "_pages_v_blocks_code_along_stat_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_stat_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_stat_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_stat"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_episodes_episodes" ADD CONSTRAINT "_pages_v_blocks_code_along_episodes_episodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_episodes_episodes" ADD CONSTRAINT "_pages_v_blocks_code_along_episodes_episodes_image__fb1a1531_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_episodes_episodes_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_episodes_episodes_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_episodes_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_episodes" ADD CONSTRAINT "_pages_v_blocks_code_along_episodes_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_episodes_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_episodes_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_episodes"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_headline" ADD CONSTRAINT "_pages_v_blocks_code_along_about_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_headline_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_about_headline_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_body" ADD CONSTRAINT "_pages_v_blocks_code_along_about_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_body_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_about_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_code_tokens" ADD CONSTRAINT "_pages_v_blocks_code_along_about_code_tokens_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_code_tokens_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_about_code_tokens_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about_code_tokens"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_code" ADD CONSTRAINT "_pages_v_blocks_code_along_about_code_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about" ADD CONSTRAINT "_pages_v_blocks_code_along_about_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_about_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_about_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hosts_hosts" ADD CONSTRAINT "_pages_v_blocks_code_along_hosts_hosts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hosts_hosts" ADD CONSTRAINT "_pages_v_blocks_code_along_hosts_hosts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hosts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hosts_hosts_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_hosts_hosts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hosts_hosts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hosts" ADD CONSTRAINT "_pages_v_blocks_code_along_hosts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_hosts_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_hosts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_hosts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_teach_headline" ADD CONSTRAINT "_pages_v_blocks_code_along_teach_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_teach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_teach_headline_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_teach_headline_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_teach_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_teach" ADD CONSTRAINT "_pages_v_blocks_code_along_teach_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_teach_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_teach_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_teach"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_be_first" ADD CONSTRAINT "_pages_v_blocks_code_along_be_first_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_code_along_be_first_locales" ADD CONSTRAINT "_pages_v_blocks_code_along_be_first_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_code_along_be_first"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_give_body" ADD CONSTRAINT "_pages_v_blocks_donate_give_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_give"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_give_body_locales" ADD CONSTRAINT "_pages_v_blocks_donate_give_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_give_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_give" ADD CONSTRAINT "_pages_v_blocks_donate_give_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_give_locales" ADD CONSTRAINT "_pages_v_blocks_donate_give_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_give"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_statement_segments" ADD CONSTRAINT "_pages_v_blocks_donate_statement_segments_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_statement_segments_locales" ADD CONSTRAINT "_pages_v_blocks_donate_statement_segments_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_statement_segments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_statement" ADD CONSTRAINT "_pages_v_blocks_donate_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_film_headline" ADD CONSTRAINT "_pages_v_blocks_donate_film_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_film"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_film_headline_locales" ADD CONSTRAINT "_pages_v_blocks_donate_film_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_film_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_film" ADD CONSTRAINT "_pages_v_blocks_donate_film_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_film" ADD CONSTRAINT "_pages_v_blocks_donate_film_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_film_locales" ADD CONSTRAINT "_pages_v_blocks_donate_film_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_film"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_ways_headline" ADD CONSTRAINT "_pages_v_blocks_donate_ways_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_ways_headline_locales" ADD CONSTRAINT "_pages_v_blocks_donate_ways_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_ways_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_part_v" ADD CONSTRAINT "_donate_part_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_donate_para_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_part_v_locales" ADD CONSTRAINT "_donate_part_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_donate_part_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_line_v" ADD CONSTRAINT "_donate_line_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_donate_para_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_line_v_locales" ADD CONSTRAINT "_donate_line_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_donate_line_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_para_v" ADD CONSTRAINT "_donate_para_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_donate_way_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_way_v" ADD CONSTRAINT "_donate_way_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_way_v_locales" ADD CONSTRAINT "_donate_way_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_donate_way_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_ways" ADD CONSTRAINT "_pages_v_blocks_donate_ways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_question_v" ADD CONSTRAINT "_donate_question_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_donate_question_v_locales" ADD CONSTRAINT "_donate_question_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_donate_question_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_questions" ADD CONSTRAINT "_pages_v_blocks_donate_questions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_donate_questions_locales" ADD CONSTRAINT "_pages_v_blocks_donate_questions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_donate_questions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero_title" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero_title_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_title_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_hero_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero_facts" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero_facts_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_hero_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_hero_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_roles_headline" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_roles_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_roles_headline_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_roles_headline_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_roles_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_roles_roles" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_roles_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_roles_roles_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_roles_roles_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_roles_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_roles" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_roles_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_roles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_skills_headline" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_skills_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_skills_headline_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_skills_headline_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_skills_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_skills_skills" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_skills_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_skills_skills_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_skills_skills_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_skills_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_skills" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_skills_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_skills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_week_headline" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_week_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_week_headline_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_week_headline_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_week_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_week_days" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_week_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_week_days_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_week_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_week_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_week" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_week_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_week_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_week_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_why" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_why_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_faq_items" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_faq_items_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_faq" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_faq_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join_body" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join_body_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_join_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join_aside_lines" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_aside_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join_aside_lines_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_aside_lines_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_join_aside_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join_bring_items" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_bring_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join_bring_items_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_bring_items_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_join_bring_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_ready_join_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_ready_join_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_ready_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_report_frame" ADD CONSTRAINT "_pages_v_blocks_impact_report_frame_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_report_frame_locales" ADD CONSTRAINT "_pages_v_blocks_impact_report_frame_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_report_frame"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero_headline" ADD CONSTRAINT "_pages_v_blocks_partner_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_partner_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero" ADD CONSTRAINT "_pages_v_blocks_partner_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_hero_locales" ADD CONSTRAINT "_pages_v_blocks_partner_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_company_logos" ADD CONSTRAINT "_pages_v_blocks_partner_company_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_company_logos" ADD CONSTRAINT "_pages_v_blocks_partner_company_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_company" ADD CONSTRAINT "_pages_v_blocks_partner_company_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_company_locales" ADD CONSTRAINT "_pages_v_blocks_partner_company_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_company"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_who_audiences" ADD CONSTRAINT "_pages_v_blocks_partner_who_audiences_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_who_audiences" ADD CONSTRAINT "_pages_v_blocks_partner_who_audiences_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_who"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_who_audiences_locales" ADD CONSTRAINT "_pages_v_blocks_partner_who_audiences_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_who_audiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_who" ADD CONSTRAINT "_pages_v_blocks_partner_who_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_who_locales" ADD CONSTRAINT "_pages_v_blocks_partner_who_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_who"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_headline" ADD CONSTRAINT "_pages_v_blocks_partner_contact_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_headline_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_headline_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_intro" ADD CONSTRAINT "_pages_v_blocks_partner_contact_intro_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_intro_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_intro_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_intro"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_address" ADD CONSTRAINT "_pages_v_blocks_partner_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_address_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_address"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_want_options" ADD CONSTRAINT "_pages_v_blocks_partner_contact_want_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_want_options_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_want_options_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact_want_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact" ADD CONSTRAINT "_pages_v_blocks_partner_contact_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_partner_contact_locales" ADD CONSTRAINT "_pages_v_blocks_partner_contact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_partner_contact"("id") ON DELETE cascade ON UPDATE no action;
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
  ALTER TABLE "_pages_v_blocks_volunteer_hero_headline" ADD CONSTRAINT "_pages_v_blocks_volunteer_hero_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_volunteer_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_hero_actions" ADD CONSTRAINT "_pages_v_blocks_volunteer_hero_actions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_hero_actions_locales" ADD CONSTRAINT "_pages_v_blocks_volunteer_hero_actions_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_hero_actions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_hero" ADD CONSTRAINT "_pages_v_blocks_volunteer_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_hero_locales" ADD CONSTRAINT "_pages_v_blocks_volunteer_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_ways_headline" ADD CONSTRAINT "_pages_v_blocks_volunteer_ways_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_ways_headline_locales" ADD CONSTRAINT "_pages_v_blocks_volunteer_ways_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_ways_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_ways_items" ADD CONSTRAINT "_pages_v_blocks_volunteer_ways_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_ways"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_ways_items_locales" ADD CONSTRAINT "_pages_v_blocks_volunteer_ways_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_ways_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_ways" ADD CONSTRAINT "_pages_v_blocks_volunteer_ways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_closing" ADD CONSTRAINT "_pages_v_blocks_volunteer_closing_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_volunteer_closing_locales" ADD CONSTRAINT "_pages_v_blocks_volunteer_closing_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_volunteer_closing"("id") ON DELETE cascade ON UPDATE no action;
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
  CREATE INDEX "pages_blocks_centers_hero_breadcrumb_order_idx" ON "pages_blocks_centers_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_hero_breadcrumb_parent_id_idx" ON "pages_blocks_centers_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_hero_breadcrumb_locales_locale_parent_i" ON "pages_blocks_centers_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_hero_breadcrumb_locales_parent_id_idx" ON "pages_blocks_centers_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_hero_headline_order_idx" ON "pages_blocks_centers_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_hero_headline_parent_id_idx" ON "pages_blocks_centers_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_hero_headline_locales_locale_parent_id_" ON "pages_blocks_centers_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_hero_headline_locales_parent_id_idx" ON "pages_blocks_centers_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_hero_order_idx" ON "pages_blocks_centers_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_hero_parent_id_idx" ON "pages_blocks_centers_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_hero_path_idx" ON "pages_blocks_centers_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_centers_hero_sticker_idx" ON "pages_blocks_centers_hero" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_hero_locales_locale_parent_id_unique" ON "pages_blocks_centers_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_hero_locales_parent_id_idx" ON "pages_blocks_centers_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_locations_cities_order_idx" ON "pages_blocks_centers_locations_cities" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_locations_cities_parent_id_idx" ON "pages_blocks_centers_locations_cities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_locations_cities_locales_locale_parent_" ON "pages_blocks_centers_locations_cities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_locations_cities_locales_parent_id_idx" ON "pages_blocks_centers_locations_cities_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_locations_elsewhere_order_idx" ON "pages_blocks_centers_locations_elsewhere" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_locations_elsewhere_parent_id_idx" ON "pages_blocks_centers_locations_elsewhere" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_locations_elsewhere_locales_locale_pare" ON "pages_blocks_centers_locations_elsewhere_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_locations_elsewhere_locales_parent__idx" ON "pages_blocks_centers_locations_elsewhere_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_locations_order_idx" ON "pages_blocks_centers_locations" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_locations_parent_id_idx" ON "pages_blocks_centers_locations" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_locations_path_idx" ON "pages_blocks_centers_locations" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_centers_locations_locales_locale_parent_id_uniq" ON "pages_blocks_centers_locations_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_locations_locales_parent_id_idx" ON "pages_blocks_centers_locations_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_headline_order_idx" ON "pages_blocks_centers_inside_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_inside_headline_parent_id_idx" ON "pages_blocks_centers_inside_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_inside_headline_locales_locale_parent_i" ON "pages_blocks_centers_inside_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_headline_locales_parent_id_idx" ON "pages_blocks_centers_inside_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_strips_order_idx" ON "pages_blocks_centers_inside_strips" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_inside_strips_parent_id_idx" ON "pages_blocks_centers_inside_strips" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_strips_image_idx" ON "pages_blocks_centers_inside_strips" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_inside_strips_locales_locale_parent_id_" ON "pages_blocks_centers_inside_strips_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_strips_locales_parent_id_idx" ON "pages_blocks_centers_inside_strips_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_order_idx" ON "pages_blocks_centers_inside" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_inside_parent_id_idx" ON "pages_blocks_centers_inside" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_path_idx" ON "pages_blocks_centers_inside" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_centers_inside_locales_locale_parent_id_unique" ON "pages_blocks_centers_inside_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_inside_locales_parent_id_idx" ON "pages_blocks_centers_inside_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_stats_stats_order_idx" ON "pages_blocks_centers_stats_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_stats_stats_parent_id_idx" ON "pages_blocks_centers_stats_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_stats_stats_locales_locale_parent_id_un" ON "pages_blocks_centers_stats_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_stats_stats_locales_parent_id_idx" ON "pages_blocks_centers_stats_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_stats_order_idx" ON "pages_blocks_centers_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_stats_parent_id_idx" ON "pages_blocks_centers_stats" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_stats_path_idx" ON "pages_blocks_centers_stats" USING btree ("_path");
  CREATE INDEX "pages_blocks_centers_quote_order_idx" ON "pages_blocks_centers_quote" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_quote_parent_id_idx" ON "pages_blocks_centers_quote" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_quote_path_idx" ON "pages_blocks_centers_quote" USING btree ("_path");
  CREATE INDEX "pages_blocks_centers_quote_image_idx" ON "pages_blocks_centers_quote" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_quote_locales_locale_parent_id_unique" ON "pages_blocks_centers_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_quote_locales_parent_id_idx" ON "pages_blocks_centers_quote_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_join_headline_order_idx" ON "pages_blocks_centers_join_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_join_headline_parent_id_idx" ON "pages_blocks_centers_join_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_join_headline_locales_locale_parent_id_" ON "pages_blocks_centers_join_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_join_headline_locales_parent_id_idx" ON "pages_blocks_centers_join_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_join_want_options_order_idx" ON "pages_blocks_centers_join_want_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_join_want_options_parent_id_idx" ON "pages_blocks_centers_join_want_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_join_want_options_locales_locale_parent" ON "pages_blocks_centers_join_want_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_join_want_options_locales_parent_id_idx" ON "pages_blocks_centers_join_want_options_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_join_order_idx" ON "pages_blocks_centers_join" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_join_parent_id_idx" ON "pages_blocks_centers_join" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_join_path_idx" ON "pages_blocks_centers_join" USING btree ("_path");
  CREATE INDEX "pages_blocks_centers_join_sticker_idx" ON "pages_blocks_centers_join" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "pages_blocks_centers_join_locales_locale_parent_id_unique" ON "pages_blocks_centers_join_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_join_locales_parent_id_idx" ON "pages_blocks_centers_join_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_bring_order_idx" ON "pages_blocks_centers_bring" USING btree ("_order");
  CREATE INDEX "pages_blocks_centers_bring_parent_id_idx" ON "pages_blocks_centers_bring" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_centers_bring_path_idx" ON "pages_blocks_centers_bring" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_centers_bring_locales_locale_parent_id_unique" ON "pages_blocks_centers_bring_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_centers_bring_locales_parent_id_idx" ON "pages_blocks_centers_bring_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_hero_breadcrumb_order_idx" ON "pages_blocks_btg_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_hero_breadcrumb_parent_id_idx" ON "pages_blocks_btg_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_hero_breadcrumb_locales_locale_parent_id_un" ON "pages_blocks_btg_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_hero_breadcrumb_locales_parent_id_idx" ON "pages_blocks_btg_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_hero_headline_order_idx" ON "pages_blocks_btg_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_hero_headline_parent_id_idx" ON "pages_blocks_btg_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_hero_headline_locales_locale_parent_id_uniq" ON "pages_blocks_btg_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_hero_headline_locales_parent_id_idx" ON "pages_blocks_btg_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_hero_order_idx" ON "pages_blocks_btg_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_hero_parent_id_idx" ON "pages_blocks_btg_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_hero_path_idx" ON "pages_blocks_btg_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_btg_hero_then_image_idx" ON "pages_blocks_btg_hero" USING btree ("then_image_id");
  CREATE INDEX "pages_blocks_btg_hero_next_image_idx" ON "pages_blocks_btg_hero" USING btree ("next_image_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_hero_locales_locale_parent_id_unique" ON "pages_blocks_btg_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_hero_locales_parent_id_idx" ON "pages_blocks_btg_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_glance_items_order_idx" ON "pages_blocks_btg_glance_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_glance_items_parent_id_idx" ON "pages_blocks_btg_glance_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_glance_items_locales_locale_parent_id_uniqu" ON "pages_blocks_btg_glance_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_glance_items_locales_parent_id_idx" ON "pages_blocks_btg_glance_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_glance_order_idx" ON "pages_blocks_btg_glance" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_glance_parent_id_idx" ON "pages_blocks_btg_glance" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_glance_path_idx" ON "pages_blocks_btg_glance" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btg_glance_locales_locale_parent_id_unique" ON "pages_blocks_btg_glance_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_glance_locales_parent_id_idx" ON "pages_blocks_btg_glance_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_stages_headline_order_idx" ON "pages_blocks_btg_stages_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_stages_headline_parent_id_idx" ON "pages_blocks_btg_stages_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_stages_headline_locales_locale_parent_id_un" ON "pages_blocks_btg_stages_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_stages_headline_locales_parent_id_idx" ON "pages_blocks_btg_stages_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_stages_stages_order_idx" ON "pages_blocks_btg_stages_stages" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_stages_stages_parent_id_idx" ON "pages_blocks_btg_stages_stages" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_stages_stages_locales_locale_parent_id_uniq" ON "pages_blocks_btg_stages_stages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_stages_stages_locales_parent_id_idx" ON "pages_blocks_btg_stages_stages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_stages_order_idx" ON "pages_blocks_btg_stages" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_stages_parent_id_idx" ON "pages_blocks_btg_stages" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_stages_path_idx" ON "pages_blocks_btg_stages" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btg_stages_locales_locale_parent_id_unique" ON "pages_blocks_btg_stages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_stages_locales_parent_id_idx" ON "pages_blocks_btg_stages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_path_headline_order_idx" ON "pages_blocks_btg_path_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_path_headline_parent_id_idx" ON "pages_blocks_btg_path_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_path_headline_locales_locale_parent_id_uniq" ON "pages_blocks_btg_path_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_path_headline_locales_parent_id_idx" ON "pages_blocks_btg_path_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_path_steps_order_idx" ON "pages_blocks_btg_path_steps" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_path_steps_parent_id_idx" ON "pages_blocks_btg_path_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_path_steps_locales_locale_parent_id_unique" ON "pages_blocks_btg_path_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_path_steps_locales_parent_id_idx" ON "pages_blocks_btg_path_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_path_order_idx" ON "pages_blocks_btg_path" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_path_parent_id_idx" ON "pages_blocks_btg_path" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_path_path_idx" ON "pages_blocks_btg_path" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btg_path_locales_locale_parent_id_unique" ON "pages_blocks_btg_path_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_path_locales_parent_id_idx" ON "pages_blocks_btg_path_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_story_learners_order_idx" ON "pages_blocks_btg_story_learners" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_story_learners_parent_id_idx" ON "pages_blocks_btg_story_learners" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_story_learners_image_idx" ON "pages_blocks_btg_story_learners" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_story_learners_locales_locale_parent_id_uni" ON "pages_blocks_btg_story_learners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_story_learners_locales_parent_id_idx" ON "pages_blocks_btg_story_learners_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_story_order_idx" ON "pages_blocks_btg_story" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_story_parent_id_idx" ON "pages_blocks_btg_story" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_story_path_idx" ON "pages_blocks_btg_story" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btg_story_locales_locale_parent_id_unique" ON "pages_blocks_btg_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_story_locales_parent_id_idx" ON "pages_blocks_btg_story_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_team_headline_order_idx" ON "pages_blocks_btg_team_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_team_headline_parent_id_idx" ON "pages_blocks_btg_team_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_team_headline_locales_locale_parent_id_uniq" ON "pages_blocks_btg_team_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_team_headline_locales_parent_id_idx" ON "pages_blocks_btg_team_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_team_people_order_idx" ON "pages_blocks_btg_team_people" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_team_people_parent_id_idx" ON "pages_blocks_btg_team_people" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_team_people_image_idx" ON "pages_blocks_btg_team_people" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_team_people_locales_locale_parent_id_unique" ON "pages_blocks_btg_team_people_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_team_people_locales_parent_id_idx" ON "pages_blocks_btg_team_people_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_team_order_idx" ON "pages_blocks_btg_team" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_team_parent_id_idx" ON "pages_blocks_btg_team" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_team_path_idx" ON "pages_blocks_btg_team" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btg_team_locales_locale_parent_id_unique" ON "pages_blocks_btg_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_team_locales_parent_id_idx" ON "pages_blocks_btg_team_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_faq_items_order_idx" ON "pages_blocks_btg_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_faq_items_parent_id_idx" ON "pages_blocks_btg_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_faq_items_locales_locale_parent_id_unique" ON "pages_blocks_btg_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_faq_items_locales_parent_id_idx" ON "pages_blocks_btg_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_faq_order_idx" ON "pages_blocks_btg_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_faq_parent_id_idx" ON "pages_blocks_btg_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_faq_path_idx" ON "pages_blocks_btg_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btg_faq_locales_locale_parent_id_unique" ON "pages_blocks_btg_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_faq_locales_parent_id_idx" ON "pages_blocks_btg_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_apply_headline_order_idx" ON "pages_blocks_btg_apply_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_apply_headline_parent_id_idx" ON "pages_blocks_btg_apply_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_btg_apply_headline_locales_locale_parent_id_uni" ON "pages_blocks_btg_apply_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_apply_headline_locales_parent_id_idx" ON "pages_blocks_btg_apply_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_apply_order_idx" ON "pages_blocks_btg_apply" USING btree ("_order");
  CREATE INDEX "pages_blocks_btg_apply_parent_id_idx" ON "pages_blocks_btg_apply" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_btg_apply_path_idx" ON "pages_blocks_btg_apply" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_btg_apply_locales_locale_parent_id_unique" ON "pages_blocks_btg_apply_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_btg_apply_locales_parent_id_idx" ON "pages_blocks_btg_apply_locales" USING btree ("_parent_id");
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
  CREATE INDEX "pages_blocks_code_along_hero_breadcrumb_order_idx" ON "pages_blocks_code_along_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_hero_breadcrumb_parent_id_idx" ON "pages_blocks_code_along_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_hero_breadcrumb_locales_locale_paren" ON "pages_blocks_code_along_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_breadcrumb_locales_parent_i_idx" ON "pages_blocks_code_along_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_headline_order_idx" ON "pages_blocks_code_along_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_hero_headline_parent_id_idx" ON "pages_blocks_code_along_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_hero_headline_locales_locale_parent_" ON "pages_blocks_code_along_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_headline_locales_parent_id_idx" ON "pages_blocks_code_along_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_lede_order_idx" ON "pages_blocks_code_along_hero_lede" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_hero_lede_parent_id_idx" ON "pages_blocks_code_along_hero_lede" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_hero_lede_locales_locale_parent_id_u" ON "pages_blocks_code_along_hero_lede_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_lede_locales_parent_id_idx" ON "pages_blocks_code_along_hero_lede_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_order_idx" ON "pages_blocks_code_along_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_hero_parent_id_idx" ON "pages_blocks_code_along_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_path_idx" ON "pages_blocks_code_along_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_code_along_hero_logo_idx" ON "pages_blocks_code_along_hero" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_code_along_hero_still_idx" ON "pages_blocks_code_along_hero" USING btree ("still_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_hero_locales_locale_parent_id_unique" ON "pages_blocks_code_along_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_hero_locales_parent_id_idx" ON "pages_blocks_code_along_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_streaming_order_idx" ON "pages_blocks_code_along_streaming" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_streaming_parent_id_idx" ON "pages_blocks_code_along_streaming" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_streaming_path_idx" ON "pages_blocks_code_along_streaming" USING btree ("_path");
  CREATE INDEX "pages_blocks_code_along_streaming_image_idx" ON "pages_blocks_code_along_streaming" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_streaming_locales_locale_parent_id_u" ON "pages_blocks_code_along_streaming_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_streaming_locales_parent_id_idx" ON "pages_blocks_code_along_streaming_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_stat_order_idx" ON "pages_blocks_code_along_stat" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_stat_parent_id_idx" ON "pages_blocks_code_along_stat" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_stat_path_idx" ON "pages_blocks_code_along_stat" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_code_along_stat_locales_locale_parent_id_unique" ON "pages_blocks_code_along_stat_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_stat_locales_parent_id_idx" ON "pages_blocks_code_along_stat_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_episodes_episodes_order_idx" ON "pages_blocks_code_along_episodes_episodes" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_episodes_episodes_parent_id_idx" ON "pages_blocks_code_along_episodes_episodes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_episodes_episodes_image_idx" ON "pages_blocks_code_along_episodes_episodes" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_episodes_episodes_locales_locale_par" ON "pages_blocks_code_along_episodes_episodes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_episodes_episodes_locales_parent_idx" ON "pages_blocks_code_along_episodes_episodes_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_episodes_order_idx" ON "pages_blocks_code_along_episodes" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_episodes_parent_id_idx" ON "pages_blocks_code_along_episodes" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_episodes_path_idx" ON "pages_blocks_code_along_episodes" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_code_along_episodes_locales_locale_parent_id_un" ON "pages_blocks_code_along_episodes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_episodes_locales_parent_id_idx" ON "pages_blocks_code_along_episodes_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_headline_order_idx" ON "pages_blocks_code_along_about_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_about_headline_parent_id_idx" ON "pages_blocks_code_along_about_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_about_headline_locales_locale_parent" ON "pages_blocks_code_along_about_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_headline_locales_parent_id_idx" ON "pages_blocks_code_along_about_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_body_order_idx" ON "pages_blocks_code_along_about_body" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_about_body_parent_id_idx" ON "pages_blocks_code_along_about_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_about_body_locales_locale_parent_id_" ON "pages_blocks_code_along_about_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_body_locales_parent_id_idx" ON "pages_blocks_code_along_about_body_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_code_tokens_order_idx" ON "pages_blocks_code_along_about_code_tokens" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_about_code_tokens_parent_id_idx" ON "pages_blocks_code_along_about_code_tokens" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_about_code_tokens_locales_locale_par" ON "pages_blocks_code_along_about_code_tokens_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_code_tokens_locales_parent_idx" ON "pages_blocks_code_along_about_code_tokens_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_code_order_idx" ON "pages_blocks_code_along_about_code" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_about_code_parent_id_idx" ON "pages_blocks_code_along_about_code" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_order_idx" ON "pages_blocks_code_along_about" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_about_parent_id_idx" ON "pages_blocks_code_along_about" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_path_idx" ON "pages_blocks_code_along_about" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_code_along_about_locales_locale_parent_id_uniqu" ON "pages_blocks_code_along_about_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_about_locales_parent_id_idx" ON "pages_blocks_code_along_about_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hosts_hosts_order_idx" ON "pages_blocks_code_along_hosts_hosts" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_hosts_hosts_parent_id_idx" ON "pages_blocks_code_along_hosts_hosts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hosts_hosts_image_idx" ON "pages_blocks_code_along_hosts_hosts" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_hosts_hosts_locales_locale_parent_id" ON "pages_blocks_code_along_hosts_hosts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_hosts_hosts_locales_parent_id_idx" ON "pages_blocks_code_along_hosts_hosts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hosts_order_idx" ON "pages_blocks_code_along_hosts" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_hosts_parent_id_idx" ON "pages_blocks_code_along_hosts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_hosts_path_idx" ON "pages_blocks_code_along_hosts" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_code_along_hosts_locales_locale_parent_id_uniqu" ON "pages_blocks_code_along_hosts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_hosts_locales_parent_id_idx" ON "pages_blocks_code_along_hosts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_teach_headline_order_idx" ON "pages_blocks_code_along_teach_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_teach_headline_parent_id_idx" ON "pages_blocks_code_along_teach_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_code_along_teach_headline_locales_locale_parent" ON "pages_blocks_code_along_teach_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_teach_headline_locales_parent_id_idx" ON "pages_blocks_code_along_teach_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_teach_order_idx" ON "pages_blocks_code_along_teach" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_teach_parent_id_idx" ON "pages_blocks_code_along_teach" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_teach_path_idx" ON "pages_blocks_code_along_teach" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_code_along_teach_locales_locale_parent_id_uniqu" ON "pages_blocks_code_along_teach_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_teach_locales_parent_id_idx" ON "pages_blocks_code_along_teach_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_be_first_order_idx" ON "pages_blocks_code_along_be_first" USING btree ("_order");
  CREATE INDEX "pages_blocks_code_along_be_first_parent_id_idx" ON "pages_blocks_code_along_be_first" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_code_along_be_first_path_idx" ON "pages_blocks_code_along_be_first" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_code_along_be_first_locales_locale_parent_id_un" ON "pages_blocks_code_along_be_first_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_code_along_be_first_locales_parent_id_idx" ON "pages_blocks_code_along_be_first_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_give_body_order_idx" ON "pages_blocks_donate_give_body" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_give_body_parent_id_idx" ON "pages_blocks_donate_give_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_donate_give_body_locales_locale_parent_id_uniqu" ON "pages_blocks_donate_give_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_donate_give_body_locales_parent_id_idx" ON "pages_blocks_donate_give_body_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_give_order_idx" ON "pages_blocks_donate_give" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_give_parent_id_idx" ON "pages_blocks_donate_give" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_give_path_idx" ON "pages_blocks_donate_give" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_donate_give_locales_locale_parent_id_unique" ON "pages_blocks_donate_give_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_donate_give_locales_parent_id_idx" ON "pages_blocks_donate_give_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_statement_segments_order_idx" ON "pages_blocks_donate_statement_segments" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_statement_segments_parent_id_idx" ON "pages_blocks_donate_statement_segments" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_donate_statement_segments_locales_locale_parent" ON "pages_blocks_donate_statement_segments_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_donate_statement_segments_locales_parent_id_idx" ON "pages_blocks_donate_statement_segments_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_statement_order_idx" ON "pages_blocks_donate_statement" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_statement_parent_id_idx" ON "pages_blocks_donate_statement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_statement_path_idx" ON "pages_blocks_donate_statement" USING btree ("_path");
  CREATE INDEX "pages_blocks_donate_film_headline_order_idx" ON "pages_blocks_donate_film_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_film_headline_parent_id_idx" ON "pages_blocks_donate_film_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_donate_film_headline_locales_locale_parent_id_u" ON "pages_blocks_donate_film_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_donate_film_headline_locales_parent_id_idx" ON "pages_blocks_donate_film_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_film_order_idx" ON "pages_blocks_donate_film" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_film_parent_id_idx" ON "pages_blocks_donate_film" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_film_path_idx" ON "pages_blocks_donate_film" USING btree ("_path");
  CREATE INDEX "pages_blocks_donate_film_image_idx" ON "pages_blocks_donate_film" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_donate_film_locales_locale_parent_id_unique" ON "pages_blocks_donate_film_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_donate_film_locales_parent_id_idx" ON "pages_blocks_donate_film_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_ways_headline_order_idx" ON "pages_blocks_donate_ways_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_ways_headline_parent_id_idx" ON "pages_blocks_donate_ways_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_donate_ways_headline_locales_locale_parent_id_u" ON "pages_blocks_donate_ways_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_donate_ways_headline_locales_parent_id_idx" ON "pages_blocks_donate_ways_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "donate_part_order_idx" ON "donate_part" USING btree ("_order");
  CREATE INDEX "donate_part_parent_id_idx" ON "donate_part" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "donate_part_locales_locale_parent_id_unique" ON "donate_part_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "donate_part_locales_parent_id_idx" ON "donate_part_locales" USING btree ("_parent_id");
  CREATE INDEX "donate_line_order_idx" ON "donate_line" USING btree ("_order");
  CREATE INDEX "donate_line_parent_id_idx" ON "donate_line" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "donate_line_locales_locale_parent_id_unique" ON "donate_line_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "donate_line_locales_parent_id_idx" ON "donate_line_locales" USING btree ("_parent_id");
  CREATE INDEX "donate_para_order_idx" ON "donate_para" USING btree ("_order");
  CREATE INDEX "donate_para_parent_id_idx" ON "donate_para" USING btree ("_parent_id");
  CREATE INDEX "donate_way_order_idx" ON "donate_way" USING btree ("_order");
  CREATE INDEX "donate_way_parent_id_idx" ON "donate_way" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "donate_way_locales_locale_parent_id_unique" ON "donate_way_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "donate_way_locales_parent_id_idx" ON "donate_way_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_ways_order_idx" ON "pages_blocks_donate_ways" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_ways_parent_id_idx" ON "pages_blocks_donate_ways" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_ways_path_idx" ON "pages_blocks_donate_ways" USING btree ("_path");
  CREATE INDEX "donate_question_order_idx" ON "donate_question" USING btree ("_order");
  CREATE INDEX "donate_question_parent_id_idx" ON "donate_question" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "donate_question_locales_locale_parent_id_unique" ON "donate_question_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "donate_question_locales_parent_id_idx" ON "donate_question_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_questions_order_idx" ON "pages_blocks_donate_questions" USING btree ("_order");
  CREATE INDEX "pages_blocks_donate_questions_parent_id_idx" ON "pages_blocks_donate_questions" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_donate_questions_path_idx" ON "pages_blocks_donate_questions" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_donate_questions_locales_locale_parent_id_uniqu" ON "pages_blocks_donate_questions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_donate_questions_locales_parent_id_idx" ON "pages_blocks_donate_questions_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_breadcrumb_order_idx" ON "pages_blocks_beyond_ready_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_hero_breadcrumb_parent_id_idx" ON "pages_blocks_beyond_ready_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_hero_breadcrumb_locales_locale_par" ON "pages_blocks_beyond_ready_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_breadcrumb_locales_parent_idx" ON "pages_blocks_beyond_ready_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_title_order_idx" ON "pages_blocks_beyond_ready_hero_title" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_hero_title_parent_id_idx" ON "pages_blocks_beyond_ready_hero_title" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_hero_title_locales_locale_parent_i" ON "pages_blocks_beyond_ready_hero_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_title_locales_parent_id_idx" ON "pages_blocks_beyond_ready_hero_title_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_facts_order_idx" ON "pages_blocks_beyond_ready_hero_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_hero_facts_parent_id_idx" ON "pages_blocks_beyond_ready_hero_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_hero_facts_locales_locale_parent_i" ON "pages_blocks_beyond_ready_hero_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_facts_locales_parent_id_idx" ON "pages_blocks_beyond_ready_hero_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_order_idx" ON "pages_blocks_beyond_ready_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_hero_parent_id_idx" ON "pages_blocks_beyond_ready_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_path_idx" ON "pages_blocks_beyond_ready_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_beyond_ready_hero_image_idx" ON "pages_blocks_beyond_ready_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_hero_locales_locale_parent_id_uniq" ON "pages_blocks_beyond_ready_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_hero_locales_parent_id_idx" ON "pages_blocks_beyond_ready_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_roles_headline_order_idx" ON "pages_blocks_beyond_ready_roles_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_roles_headline_parent_id_idx" ON "pages_blocks_beyond_ready_roles_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_roles_headline_locales_locale_pare" ON "pages_blocks_beyond_ready_roles_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_roles_headline_locales_parent__idx" ON "pages_blocks_beyond_ready_roles_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_roles_roles_order_idx" ON "pages_blocks_beyond_ready_roles_roles" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_roles_roles_parent_id_idx" ON "pages_blocks_beyond_ready_roles_roles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_roles_roles_locales_locale_parent_" ON "pages_blocks_beyond_ready_roles_roles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_roles_roles_locales_parent_id_idx" ON "pages_blocks_beyond_ready_roles_roles_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_roles_order_idx" ON "pages_blocks_beyond_ready_roles" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_roles_parent_id_idx" ON "pages_blocks_beyond_ready_roles" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_roles_path_idx" ON "pages_blocks_beyond_ready_roles" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_roles_locales_locale_parent_id_uni" ON "pages_blocks_beyond_ready_roles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_roles_locales_parent_id_idx" ON "pages_blocks_beyond_ready_roles_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_skills_headline_order_idx" ON "pages_blocks_beyond_ready_skills_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_skills_headline_parent_id_idx" ON "pages_blocks_beyond_ready_skills_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_skills_headline_locales_locale_par" ON "pages_blocks_beyond_ready_skills_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_skills_headline_locales_parent_idx" ON "pages_blocks_beyond_ready_skills_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_skills_skills_order_idx" ON "pages_blocks_beyond_ready_skills_skills" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_skills_skills_parent_id_idx" ON "pages_blocks_beyond_ready_skills_skills" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_skills_skills_locales_locale_paren" ON "pages_blocks_beyond_ready_skills_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_skills_skills_locales_parent_i_idx" ON "pages_blocks_beyond_ready_skills_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_skills_order_idx" ON "pages_blocks_beyond_ready_skills" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_skills_parent_id_idx" ON "pages_blocks_beyond_ready_skills" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_skills_path_idx" ON "pages_blocks_beyond_ready_skills" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_skills_locales_locale_parent_id_un" ON "pages_blocks_beyond_ready_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_skills_locales_parent_id_idx" ON "pages_blocks_beyond_ready_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_week_headline_order_idx" ON "pages_blocks_beyond_ready_week_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_week_headline_parent_id_idx" ON "pages_blocks_beyond_ready_week_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_week_headline_locales_locale_paren" ON "pages_blocks_beyond_ready_week_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_week_headline_locales_parent_i_idx" ON "pages_blocks_beyond_ready_week_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_week_days_order_idx" ON "pages_blocks_beyond_ready_week_days" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_week_days_parent_id_idx" ON "pages_blocks_beyond_ready_week_days" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_week_days_locales_locale_parent_id" ON "pages_blocks_beyond_ready_week_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_week_days_locales_parent_id_idx" ON "pages_blocks_beyond_ready_week_days_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_week_order_idx" ON "pages_blocks_beyond_ready_week" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_week_parent_id_idx" ON "pages_blocks_beyond_ready_week" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_week_path_idx" ON "pages_blocks_beyond_ready_week" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_week_locales_locale_parent_id_uniq" ON "pages_blocks_beyond_ready_week_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_week_locales_parent_id_idx" ON "pages_blocks_beyond_ready_week_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_why_order_idx" ON "pages_blocks_beyond_ready_why" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_why_parent_id_idx" ON "pages_blocks_beyond_ready_why" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_why_path_idx" ON "pages_blocks_beyond_ready_why" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_why_locales_locale_parent_id_uniqu" ON "pages_blocks_beyond_ready_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_why_locales_parent_id_idx" ON "pages_blocks_beyond_ready_why_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_faq_items_order_idx" ON "pages_blocks_beyond_ready_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_faq_items_parent_id_idx" ON "pages_blocks_beyond_ready_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_faq_items_locales_locale_parent_id" ON "pages_blocks_beyond_ready_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_faq_items_locales_parent_id_idx" ON "pages_blocks_beyond_ready_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_faq_order_idx" ON "pages_blocks_beyond_ready_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_faq_parent_id_idx" ON "pages_blocks_beyond_ready_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_faq_path_idx" ON "pages_blocks_beyond_ready_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_faq_locales_locale_parent_id_uniqu" ON "pages_blocks_beyond_ready_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_faq_locales_parent_id_idx" ON "pages_blocks_beyond_ready_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_body_order_idx" ON "pages_blocks_beyond_ready_join_body" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_join_body_parent_id_idx" ON "pages_blocks_beyond_ready_join_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_join_body_locales_locale_parent_id" ON "pages_blocks_beyond_ready_join_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_body_locales_parent_id_idx" ON "pages_blocks_beyond_ready_join_body_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_aside_lines_order_idx" ON "pages_blocks_beyond_ready_join_aside_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_join_aside_lines_parent_id_idx" ON "pages_blocks_beyond_ready_join_aside_lines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_join_aside_lines_locales_locale_pa" ON "pages_blocks_beyond_ready_join_aside_lines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_aside_lines_locales_paren_idx" ON "pages_blocks_beyond_ready_join_aside_lines_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_bring_items_order_idx" ON "pages_blocks_beyond_ready_join_bring_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_join_bring_items_parent_id_idx" ON "pages_blocks_beyond_ready_join_bring_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_join_bring_items_locales_locale_pa" ON "pages_blocks_beyond_ready_join_bring_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_bring_items_locales_paren_idx" ON "pages_blocks_beyond_ready_join_bring_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_order_idx" ON "pages_blocks_beyond_ready_join" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_ready_join_parent_id_idx" ON "pages_blocks_beyond_ready_join" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_path_idx" ON "pages_blocks_beyond_ready_join" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_ready_join_locales_locale_parent_id_uniq" ON "pages_blocks_beyond_ready_join_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_ready_join_locales_parent_id_idx" ON "pages_blocks_beyond_ready_join_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_report_frame_order_idx" ON "pages_blocks_impact_report_frame" USING btree ("_order");
  CREATE INDEX "pages_blocks_impact_report_frame_parent_id_idx" ON "pages_blocks_impact_report_frame" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_impact_report_frame_path_idx" ON "pages_blocks_impact_report_frame" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_impact_report_frame_locales_locale_parent_id_un" ON "pages_blocks_impact_report_frame_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_report_frame_locales_parent_id_idx" ON "pages_blocks_impact_report_frame_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_headline_order_idx" ON "pages_blocks_partner_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_hero_headline_parent_id_idx" ON "pages_blocks_partner_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_hero_headline_locales_locale_parent_id_" ON "pages_blocks_partner_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_headline_locales_parent_id_idx" ON "pages_blocks_partner_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_order_idx" ON "pages_blocks_partner_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_hero_parent_id_idx" ON "pages_blocks_partner_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_path_idx" ON "pages_blocks_partner_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_partner_hero_locales_locale_parent_id_unique" ON "pages_blocks_partner_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_hero_locales_parent_id_idx" ON "pages_blocks_partner_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_company_logos_order_idx" ON "pages_blocks_partner_company_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_company_logos_parent_id_idx" ON "pages_blocks_partner_company_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_company_logos_logo_idx" ON "pages_blocks_partner_company_logos" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_partner_company_order_idx" ON "pages_blocks_partner_company" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_company_parent_id_idx" ON "pages_blocks_partner_company" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_company_path_idx" ON "pages_blocks_partner_company" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_partner_company_locales_locale_parent_id_unique" ON "pages_blocks_partner_company_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_company_locales_parent_id_idx" ON "pages_blocks_partner_company_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_who_audiences_order_idx" ON "pages_blocks_partner_who_audiences" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_who_audiences_parent_id_idx" ON "pages_blocks_partner_who_audiences" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_who_audiences_image_idx" ON "pages_blocks_partner_who_audiences" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_who_audiences_locales_locale_parent_id_" ON "pages_blocks_partner_who_audiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_who_audiences_locales_parent_id_idx" ON "pages_blocks_partner_who_audiences_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_who_order_idx" ON "pages_blocks_partner_who" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_who_parent_id_idx" ON "pages_blocks_partner_who" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_who_path_idx" ON "pages_blocks_partner_who" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_partner_who_locales_locale_parent_id_unique" ON "pages_blocks_partner_who_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_who_locales_parent_id_idx" ON "pages_blocks_partner_who_locales" USING btree ("_parent_id");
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
  CREATE INDEX "pages_blocks_partner_contact_want_options_order_idx" ON "pages_blocks_partner_contact_want_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_contact_want_options_parent_id_idx" ON "pages_blocks_partner_contact_want_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_partner_contact_want_options_locales_locale_par" ON "pages_blocks_partner_contact_want_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_want_options_locales_parent_idx" ON "pages_blocks_partner_contact_want_options_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_order_idx" ON "pages_blocks_partner_contact" USING btree ("_order");
  CREATE INDEX "pages_blocks_partner_contact_parent_id_idx" ON "pages_blocks_partner_contact" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_path_idx" ON "pages_blocks_partner_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_partner_contact_locales_locale_parent_id_unique" ON "pages_blocks_partner_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_partner_contact_locales_parent_id_idx" ON "pages_blocks_partner_contact_locales" USING btree ("_parent_id");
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
  CREATE INDEX "pages_blocks_volunteer_hero_headline_order_idx" ON "pages_blocks_volunteer_hero_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_volunteer_hero_headline_parent_id_idx" ON "pages_blocks_volunteer_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_volunteer_hero_headline_locales_locale_parent_i" ON "pages_blocks_volunteer_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_volunteer_hero_headline_locales_parent_id_idx" ON "pages_blocks_volunteer_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_hero_actions_order_idx" ON "pages_blocks_volunteer_hero_actions" USING btree ("_order");
  CREATE INDEX "pages_blocks_volunteer_hero_actions_parent_id_idx" ON "pages_blocks_volunteer_hero_actions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_volunteer_hero_actions_locales_locale_parent_id" ON "pages_blocks_volunteer_hero_actions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_volunteer_hero_actions_locales_parent_id_idx" ON "pages_blocks_volunteer_hero_actions_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_hero_order_idx" ON "pages_blocks_volunteer_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_volunteer_hero_parent_id_idx" ON "pages_blocks_volunteer_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_hero_path_idx" ON "pages_blocks_volunteer_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_volunteer_hero_locales_locale_parent_id_unique" ON "pages_blocks_volunteer_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_volunteer_hero_locales_parent_id_idx" ON "pages_blocks_volunteer_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_ways_headline_order_idx" ON "pages_blocks_volunteer_ways_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_volunteer_ways_headline_parent_id_idx" ON "pages_blocks_volunteer_ways_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_volunteer_ways_headline_locales_locale_parent_i" ON "pages_blocks_volunteer_ways_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_volunteer_ways_headline_locales_parent_id_idx" ON "pages_blocks_volunteer_ways_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_ways_items_order_idx" ON "pages_blocks_volunteer_ways_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_volunteer_ways_items_parent_id_idx" ON "pages_blocks_volunteer_ways_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_volunteer_ways_items_locales_locale_parent_id_u" ON "pages_blocks_volunteer_ways_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_volunteer_ways_items_locales_parent_id_idx" ON "pages_blocks_volunteer_ways_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_ways_order_idx" ON "pages_blocks_volunteer_ways" USING btree ("_order");
  CREATE INDEX "pages_blocks_volunteer_ways_parent_id_idx" ON "pages_blocks_volunteer_ways" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_ways_path_idx" ON "pages_blocks_volunteer_ways" USING btree ("_path");
  CREATE INDEX "pages_blocks_volunteer_closing_order_idx" ON "pages_blocks_volunteer_closing" USING btree ("_order");
  CREATE INDEX "pages_blocks_volunteer_closing_parent_id_idx" ON "pages_blocks_volunteer_closing" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_volunteer_closing_path_idx" ON "pages_blocks_volunteer_closing" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_volunteer_closing_locales_locale_parent_id_uniq" ON "pages_blocks_volunteer_closing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_volunteer_closing_locales_parent_id_idx" ON "pages_blocks_volunteer_closing_locales" USING btree ("_parent_id");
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
  CREATE INDEX "_pages_v_blocks_about_build_locales_parent_id_idx" ON "_pages_v_blocks_about_build_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_hero_breadcrumb_order_idx" ON "_pages_v_blocks_centers_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_hero_breadcrumb_parent_id_idx" ON "_pages_v_blocks_centers_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_hero_breadcrumb_locales_locale_paren" ON "_pages_v_blocks_centers_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_hero_breadcrumb_locales_parent_i_idx" ON "_pages_v_blocks_centers_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_hero_headline_order_idx" ON "_pages_v_blocks_centers_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_hero_headline_parent_id_idx" ON "_pages_v_blocks_centers_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_hero_headline_locales_locale_parent_" ON "_pages_v_blocks_centers_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_centers_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_hero_order_idx" ON "_pages_v_blocks_centers_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_hero_parent_id_idx" ON "_pages_v_blocks_centers_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_hero_path_idx" ON "_pages_v_blocks_centers_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_centers_hero_sticker_idx" ON "_pages_v_blocks_centers_hero" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_centers_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_hero_locales_parent_id_idx" ON "_pages_v_blocks_centers_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_locations_cities_order_idx" ON "_pages_v_blocks_centers_locations_cities" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_locations_cities_parent_id_idx" ON "_pages_v_blocks_centers_locations_cities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_locations_cities_locales_locale_pare" ON "_pages_v_blocks_centers_locations_cities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_locations_cities_locales_parent__idx" ON "_pages_v_blocks_centers_locations_cities_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_locations_elsewhere_order_idx" ON "_pages_v_blocks_centers_locations_elsewhere" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_locations_elsewhere_parent_id_idx" ON "_pages_v_blocks_centers_locations_elsewhere" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_locations_elsewhere_locales_locale_p" ON "_pages_v_blocks_centers_locations_elsewhere_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_locations_elsewhere_locales_pare_idx" ON "_pages_v_blocks_centers_locations_elsewhere_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_locations_order_idx" ON "_pages_v_blocks_centers_locations" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_locations_parent_id_idx" ON "_pages_v_blocks_centers_locations" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_locations_path_idx" ON "_pages_v_blocks_centers_locations" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_locations_locales_locale_parent_id_u" ON "_pages_v_blocks_centers_locations_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_locations_locales_parent_id_idx" ON "_pages_v_blocks_centers_locations_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_headline_order_idx" ON "_pages_v_blocks_centers_inside_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_inside_headline_parent_id_idx" ON "_pages_v_blocks_centers_inside_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_inside_headline_locales_locale_paren" ON "_pages_v_blocks_centers_inside_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_headline_locales_parent_i_idx" ON "_pages_v_blocks_centers_inside_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_strips_order_idx" ON "_pages_v_blocks_centers_inside_strips" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_inside_strips_parent_id_idx" ON "_pages_v_blocks_centers_inside_strips" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_strips_image_idx" ON "_pages_v_blocks_centers_inside_strips" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_inside_strips_locales_locale_parent_" ON "_pages_v_blocks_centers_inside_strips_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_strips_locales_parent_id_idx" ON "_pages_v_blocks_centers_inside_strips_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_order_idx" ON "_pages_v_blocks_centers_inside" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_inside_parent_id_idx" ON "_pages_v_blocks_centers_inside" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_path_idx" ON "_pages_v_blocks_centers_inside" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_inside_locales_locale_parent_id_uniq" ON "_pages_v_blocks_centers_inside_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_inside_locales_parent_id_idx" ON "_pages_v_blocks_centers_inside_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_stats_stats_order_idx" ON "_pages_v_blocks_centers_stats_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_stats_stats_parent_id_idx" ON "_pages_v_blocks_centers_stats_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_stats_stats_locales_locale_parent_id" ON "_pages_v_blocks_centers_stats_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_stats_stats_locales_parent_id_idx" ON "_pages_v_blocks_centers_stats_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_stats_order_idx" ON "_pages_v_blocks_centers_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_stats_parent_id_idx" ON "_pages_v_blocks_centers_stats" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_stats_path_idx" ON "_pages_v_blocks_centers_stats" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_centers_quote_order_idx" ON "_pages_v_blocks_centers_quote" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_quote_parent_id_idx" ON "_pages_v_blocks_centers_quote" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_quote_path_idx" ON "_pages_v_blocks_centers_quote" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_centers_quote_image_idx" ON "_pages_v_blocks_centers_quote" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_quote_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_centers_quote_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_quote_locales_parent_id_idx" ON "_pages_v_blocks_centers_quote_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_join_headline_order_idx" ON "_pages_v_blocks_centers_join_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_join_headline_parent_id_idx" ON "_pages_v_blocks_centers_join_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_join_headline_locales_locale_parent_" ON "_pages_v_blocks_centers_join_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_join_headline_locales_parent_id_idx" ON "_pages_v_blocks_centers_join_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_join_want_options_order_idx" ON "_pages_v_blocks_centers_join_want_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_join_want_options_parent_id_idx" ON "_pages_v_blocks_centers_join_want_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_join_want_options_locales_locale_par" ON "_pages_v_blocks_centers_join_want_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_join_want_options_locales_parent_idx" ON "_pages_v_blocks_centers_join_want_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_join_order_idx" ON "_pages_v_blocks_centers_join" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_join_parent_id_idx" ON "_pages_v_blocks_centers_join" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_join_path_idx" ON "_pages_v_blocks_centers_join" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_centers_join_sticker_idx" ON "_pages_v_blocks_centers_join" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_join_locales_locale_parent_id_unique" ON "_pages_v_blocks_centers_join_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_join_locales_parent_id_idx" ON "_pages_v_blocks_centers_join_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_bring_order_idx" ON "_pages_v_blocks_centers_bring" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_centers_bring_parent_id_idx" ON "_pages_v_blocks_centers_bring" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_bring_path_idx" ON "_pages_v_blocks_centers_bring" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_centers_bring_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_centers_bring_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_centers_bring_locales_parent_id_idx" ON "_pages_v_blocks_centers_bring_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_breadcrumb_order_idx" ON "_pages_v_blocks_btg_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_hero_breadcrumb_parent_id_idx" ON "_pages_v_blocks_btg_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_hero_breadcrumb_locales_locale_parent_id" ON "_pages_v_blocks_btg_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_breadcrumb_locales_parent_id_idx" ON "_pages_v_blocks_btg_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_headline_order_idx" ON "_pages_v_blocks_btg_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_hero_headline_parent_id_idx" ON "_pages_v_blocks_btg_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_hero_headline_locales_locale_parent_id_u" ON "_pages_v_blocks_btg_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_btg_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_order_idx" ON "_pages_v_blocks_btg_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_hero_parent_id_idx" ON "_pages_v_blocks_btg_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_path_idx" ON "_pages_v_blocks_btg_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_btg_hero_then_image_idx" ON "_pages_v_blocks_btg_hero" USING btree ("then_image_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_next_image_idx" ON "_pages_v_blocks_btg_hero" USING btree ("next_image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_hero_locales_parent_id_idx" ON "_pages_v_blocks_btg_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_glance_items_order_idx" ON "_pages_v_blocks_btg_glance_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_glance_items_parent_id_idx" ON "_pages_v_blocks_btg_glance_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_glance_items_locales_locale_parent_id_un" ON "_pages_v_blocks_btg_glance_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_glance_items_locales_parent_id_idx" ON "_pages_v_blocks_btg_glance_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_glance_order_idx" ON "_pages_v_blocks_btg_glance" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_glance_parent_id_idx" ON "_pages_v_blocks_btg_glance" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_glance_path_idx" ON "_pages_v_blocks_btg_glance" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_glance_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_glance_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_glance_locales_parent_id_idx" ON "_pages_v_blocks_btg_glance_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_stages_headline_order_idx" ON "_pages_v_blocks_btg_stages_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_stages_headline_parent_id_idx" ON "_pages_v_blocks_btg_stages_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_stages_headline_locales_locale_parent_id" ON "_pages_v_blocks_btg_stages_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_stages_headline_locales_parent_id_idx" ON "_pages_v_blocks_btg_stages_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_stages_stages_order_idx" ON "_pages_v_blocks_btg_stages_stages" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_stages_stages_parent_id_idx" ON "_pages_v_blocks_btg_stages_stages" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_stages_stages_locales_locale_parent_id_u" ON "_pages_v_blocks_btg_stages_stages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_stages_stages_locales_parent_id_idx" ON "_pages_v_blocks_btg_stages_stages_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_stages_order_idx" ON "_pages_v_blocks_btg_stages" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_stages_parent_id_idx" ON "_pages_v_blocks_btg_stages" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_stages_path_idx" ON "_pages_v_blocks_btg_stages" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_stages_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_stages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_stages_locales_parent_id_idx" ON "_pages_v_blocks_btg_stages_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_path_headline_order_idx" ON "_pages_v_blocks_btg_path_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_path_headline_parent_id_idx" ON "_pages_v_blocks_btg_path_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_path_headline_locales_locale_parent_id_u" ON "_pages_v_blocks_btg_path_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_path_headline_locales_parent_id_idx" ON "_pages_v_blocks_btg_path_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_path_steps_order_idx" ON "_pages_v_blocks_btg_path_steps" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_path_steps_parent_id_idx" ON "_pages_v_blocks_btg_path_steps" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_path_steps_locales_locale_parent_id_uniq" ON "_pages_v_blocks_btg_path_steps_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_path_steps_locales_parent_id_idx" ON "_pages_v_blocks_btg_path_steps_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_path_order_idx" ON "_pages_v_blocks_btg_path" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_path_parent_id_idx" ON "_pages_v_blocks_btg_path" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_path_path_idx" ON "_pages_v_blocks_btg_path" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_path_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_path_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_path_locales_parent_id_idx" ON "_pages_v_blocks_btg_path_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_story_learners_order_idx" ON "_pages_v_blocks_btg_story_learners" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_story_learners_parent_id_idx" ON "_pages_v_blocks_btg_story_learners" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_story_learners_image_idx" ON "_pages_v_blocks_btg_story_learners" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_story_learners_locales_locale_parent_id_" ON "_pages_v_blocks_btg_story_learners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_story_learners_locales_parent_id_idx" ON "_pages_v_blocks_btg_story_learners_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_story_order_idx" ON "_pages_v_blocks_btg_story" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_story_parent_id_idx" ON "_pages_v_blocks_btg_story" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_story_path_idx" ON "_pages_v_blocks_btg_story" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_story_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_story_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_story_locales_parent_id_idx" ON "_pages_v_blocks_btg_story_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_headline_order_idx" ON "_pages_v_blocks_btg_team_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_team_headline_parent_id_idx" ON "_pages_v_blocks_btg_team_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_team_headline_locales_locale_parent_id_u" ON "_pages_v_blocks_btg_team_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_headline_locales_parent_id_idx" ON "_pages_v_blocks_btg_team_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_people_order_idx" ON "_pages_v_blocks_btg_team_people" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_team_people_parent_id_idx" ON "_pages_v_blocks_btg_team_people" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_people_image_idx" ON "_pages_v_blocks_btg_team_people" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_team_people_locales_locale_parent_id_uni" ON "_pages_v_blocks_btg_team_people_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_people_locales_parent_id_idx" ON "_pages_v_blocks_btg_team_people_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_order_idx" ON "_pages_v_blocks_btg_team" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_team_parent_id_idx" ON "_pages_v_blocks_btg_team" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_path_idx" ON "_pages_v_blocks_btg_team" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_team_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_team_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_team_locales_parent_id_idx" ON "_pages_v_blocks_btg_team_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_faq_items_order_idx" ON "_pages_v_blocks_btg_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_faq_items_parent_id_idx" ON "_pages_v_blocks_btg_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_faq_items_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_btg_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_faq_items_locales_parent_id_idx" ON "_pages_v_blocks_btg_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_faq_order_idx" ON "_pages_v_blocks_btg_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_faq_parent_id_idx" ON "_pages_v_blocks_btg_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_faq_path_idx" ON "_pages_v_blocks_btg_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_faq_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_faq_locales_parent_id_idx" ON "_pages_v_blocks_btg_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_apply_headline_order_idx" ON "_pages_v_blocks_btg_apply_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_apply_headline_parent_id_idx" ON "_pages_v_blocks_btg_apply_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_apply_headline_locales_locale_parent_id_" ON "_pages_v_blocks_btg_apply_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_apply_headline_locales_parent_id_idx" ON "_pages_v_blocks_btg_apply_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_apply_order_idx" ON "_pages_v_blocks_btg_apply" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_btg_apply_parent_id_idx" ON "_pages_v_blocks_btg_apply" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_apply_path_idx" ON "_pages_v_blocks_btg_apply" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_btg_apply_locales_locale_parent_id_unique" ON "_pages_v_blocks_btg_apply_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_btg_apply_locales_parent_id_idx" ON "_pages_v_blocks_btg_apply_locales" USING btree ("_parent_id");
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
  CREATE INDEX "_pages_v_blocks_btm_closing_locales_parent_id_idx" ON "_pages_v_blocks_btm_closing_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_order_idx" ON "_pages_v_blocks_code_along_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_parent_id_idx" ON "_pages_v_blocks_code_along_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_locales_locale_pa" ON "_pages_v_blocks_code_along_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_breadcrumb_locales_paren_idx" ON "_pages_v_blocks_code_along_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_headline_order_idx" ON "_pages_v_blocks_code_along_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_hero_headline_parent_id_idx" ON "_pages_v_blocks_code_along_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_hero_headline_locales_locale_pare" ON "_pages_v_blocks_code_along_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_headline_locales_parent__idx" ON "_pages_v_blocks_code_along_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_lede_order_idx" ON "_pages_v_blocks_code_along_hero_lede" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_hero_lede_parent_id_idx" ON "_pages_v_blocks_code_along_hero_lede" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_hero_lede_locales_locale_parent_i" ON "_pages_v_blocks_code_along_hero_lede_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_lede_locales_parent_id_idx" ON "_pages_v_blocks_code_along_hero_lede_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_order_idx" ON "_pages_v_blocks_code_along_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_hero_parent_id_idx" ON "_pages_v_blocks_code_along_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_path_idx" ON "_pages_v_blocks_code_along_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_code_along_hero_logo_idx" ON "_pages_v_blocks_code_along_hero" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_still_idx" ON "_pages_v_blocks_code_along_hero" USING btree ("still_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_hero_locales_locale_parent_id_uni" ON "_pages_v_blocks_code_along_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hero_locales_parent_id_idx" ON "_pages_v_blocks_code_along_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_streaming_order_idx" ON "_pages_v_blocks_code_along_streaming" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_streaming_parent_id_idx" ON "_pages_v_blocks_code_along_streaming" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_streaming_path_idx" ON "_pages_v_blocks_code_along_streaming" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_code_along_streaming_image_idx" ON "_pages_v_blocks_code_along_streaming" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_streaming_locales_locale_parent_i" ON "_pages_v_blocks_code_along_streaming_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_streaming_locales_parent_id_idx" ON "_pages_v_blocks_code_along_streaming_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_stat_order_idx" ON "_pages_v_blocks_code_along_stat" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_stat_parent_id_idx" ON "_pages_v_blocks_code_along_stat" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_stat_path_idx" ON "_pages_v_blocks_code_along_stat" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_stat_locales_locale_parent_id_uni" ON "_pages_v_blocks_code_along_stat_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_stat_locales_parent_id_idx" ON "_pages_v_blocks_code_along_stat_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_episodes_order_idx" ON "_pages_v_blocks_code_along_episodes_episodes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_episodes_parent_id_idx" ON "_pages_v_blocks_code_along_episodes_episodes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_episodes_image_idx" ON "_pages_v_blocks_code_along_episodes_episodes" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_episodes_episodes_locales_locale_" ON "_pages_v_blocks_code_along_episodes_episodes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_episodes_locales_par_idx" ON "_pages_v_blocks_code_along_episodes_episodes_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_order_idx" ON "_pages_v_blocks_code_along_episodes" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_parent_id_idx" ON "_pages_v_blocks_code_along_episodes" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_path_idx" ON "_pages_v_blocks_code_along_episodes" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_episodes_locales_locale_parent_id" ON "_pages_v_blocks_code_along_episodes_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_episodes_locales_parent_id_idx" ON "_pages_v_blocks_code_along_episodes_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_headline_order_idx" ON "_pages_v_blocks_code_along_about_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_about_headline_parent_id_idx" ON "_pages_v_blocks_code_along_about_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_about_headline_locales_locale_par" ON "_pages_v_blocks_code_along_about_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_headline_locales_parent_idx" ON "_pages_v_blocks_code_along_about_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_body_order_idx" ON "_pages_v_blocks_code_along_about_body" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_about_body_parent_id_idx" ON "_pages_v_blocks_code_along_about_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_about_body_locales_locale_parent_" ON "_pages_v_blocks_code_along_about_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_body_locales_parent_id_idx" ON "_pages_v_blocks_code_along_about_body_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_code_tokens_order_idx" ON "_pages_v_blocks_code_along_about_code_tokens" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_about_code_tokens_parent_id_idx" ON "_pages_v_blocks_code_along_about_code_tokens" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_about_code_tokens_locales_locale_" ON "_pages_v_blocks_code_along_about_code_tokens_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_code_tokens_locales_par_idx" ON "_pages_v_blocks_code_along_about_code_tokens_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_code_order_idx" ON "_pages_v_blocks_code_along_about_code" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_about_code_parent_id_idx" ON "_pages_v_blocks_code_along_about_code" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_order_idx" ON "_pages_v_blocks_code_along_about" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_about_parent_id_idx" ON "_pages_v_blocks_code_along_about" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_path_idx" ON "_pages_v_blocks_code_along_about" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_about_locales_locale_parent_id_un" ON "_pages_v_blocks_code_along_about_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_about_locales_parent_id_idx" ON "_pages_v_blocks_code_along_about_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_hosts_order_idx" ON "_pages_v_blocks_code_along_hosts_hosts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_hosts_parent_id_idx" ON "_pages_v_blocks_code_along_hosts_hosts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_hosts_image_idx" ON "_pages_v_blocks_code_along_hosts_hosts" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_hosts_hosts_locales_locale_parent" ON "_pages_v_blocks_code_along_hosts_hosts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_hosts_locales_parent_id_idx" ON "_pages_v_blocks_code_along_hosts_hosts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_order_idx" ON "_pages_v_blocks_code_along_hosts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_parent_id_idx" ON "_pages_v_blocks_code_along_hosts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_path_idx" ON "_pages_v_blocks_code_along_hosts" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_hosts_locales_locale_parent_id_un" ON "_pages_v_blocks_code_along_hosts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_hosts_locales_parent_id_idx" ON "_pages_v_blocks_code_along_hosts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_teach_headline_order_idx" ON "_pages_v_blocks_code_along_teach_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_teach_headline_parent_id_idx" ON "_pages_v_blocks_code_along_teach_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_teach_headline_locales_locale_par" ON "_pages_v_blocks_code_along_teach_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_teach_headline_locales_parent_idx" ON "_pages_v_blocks_code_along_teach_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_teach_order_idx" ON "_pages_v_blocks_code_along_teach" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_teach_parent_id_idx" ON "_pages_v_blocks_code_along_teach" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_teach_path_idx" ON "_pages_v_blocks_code_along_teach" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_teach_locales_locale_parent_id_un" ON "_pages_v_blocks_code_along_teach_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_teach_locales_parent_id_idx" ON "_pages_v_blocks_code_along_teach_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_be_first_order_idx" ON "_pages_v_blocks_code_along_be_first" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_code_along_be_first_parent_id_idx" ON "_pages_v_blocks_code_along_be_first" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_be_first_path_idx" ON "_pages_v_blocks_code_along_be_first" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_code_along_be_first_locales_locale_parent_id" ON "_pages_v_blocks_code_along_be_first_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_code_along_be_first_locales_parent_id_idx" ON "_pages_v_blocks_code_along_be_first_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_give_body_order_idx" ON "_pages_v_blocks_donate_give_body" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_give_body_parent_id_idx" ON "_pages_v_blocks_donate_give_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_donate_give_body_locales_locale_parent_id_un" ON "_pages_v_blocks_donate_give_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_give_body_locales_parent_id_idx" ON "_pages_v_blocks_donate_give_body_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_give_order_idx" ON "_pages_v_blocks_donate_give" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_give_parent_id_idx" ON "_pages_v_blocks_donate_give" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_give_path_idx" ON "_pages_v_blocks_donate_give" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_donate_give_locales_locale_parent_id_unique" ON "_pages_v_blocks_donate_give_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_give_locales_parent_id_idx" ON "_pages_v_blocks_donate_give_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_statement_segments_order_idx" ON "_pages_v_blocks_donate_statement_segments" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_statement_segments_parent_id_idx" ON "_pages_v_blocks_donate_statement_segments" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_donate_statement_segments_locales_locale_par" ON "_pages_v_blocks_donate_statement_segments_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_statement_segments_locales_parent_idx" ON "_pages_v_blocks_donate_statement_segments_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_statement_order_idx" ON "_pages_v_blocks_donate_statement" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_statement_parent_id_idx" ON "_pages_v_blocks_donate_statement" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_statement_path_idx" ON "_pages_v_blocks_donate_statement" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_donate_film_headline_order_idx" ON "_pages_v_blocks_donate_film_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_film_headline_parent_id_idx" ON "_pages_v_blocks_donate_film_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_donate_film_headline_locales_locale_parent_i" ON "_pages_v_blocks_donate_film_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_film_headline_locales_parent_id_idx" ON "_pages_v_blocks_donate_film_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_film_order_idx" ON "_pages_v_blocks_donate_film" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_film_parent_id_idx" ON "_pages_v_blocks_donate_film" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_film_path_idx" ON "_pages_v_blocks_donate_film" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_donate_film_image_idx" ON "_pages_v_blocks_donate_film" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_donate_film_locales_locale_parent_id_unique" ON "_pages_v_blocks_donate_film_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_film_locales_parent_id_idx" ON "_pages_v_blocks_donate_film_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_ways_headline_order_idx" ON "_pages_v_blocks_donate_ways_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_ways_headline_parent_id_idx" ON "_pages_v_blocks_donate_ways_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_donate_ways_headline_locales_locale_parent_i" ON "_pages_v_blocks_donate_ways_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_ways_headline_locales_parent_id_idx" ON "_pages_v_blocks_donate_ways_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_donate_part_v_order_idx" ON "_donate_part_v" USING btree ("_order");
  CREATE INDEX "_donate_part_v_parent_id_idx" ON "_donate_part_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_donate_part_v_locales_locale_parent_id_unique" ON "_donate_part_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_donate_part_v_locales_parent_id_idx" ON "_donate_part_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_donate_line_v_order_idx" ON "_donate_line_v" USING btree ("_order");
  CREATE INDEX "_donate_line_v_parent_id_idx" ON "_donate_line_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_donate_line_v_locales_locale_parent_id_unique" ON "_donate_line_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_donate_line_v_locales_parent_id_idx" ON "_donate_line_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_donate_para_v_order_idx" ON "_donate_para_v" USING btree ("_order");
  CREATE INDEX "_donate_para_v_parent_id_idx" ON "_donate_para_v" USING btree ("_parent_id");
  CREATE INDEX "_donate_way_v_order_idx" ON "_donate_way_v" USING btree ("_order");
  CREATE INDEX "_donate_way_v_parent_id_idx" ON "_donate_way_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_donate_way_v_locales_locale_parent_id_unique" ON "_donate_way_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_donate_way_v_locales_parent_id_idx" ON "_donate_way_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_ways_order_idx" ON "_pages_v_blocks_donate_ways" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_ways_parent_id_idx" ON "_pages_v_blocks_donate_ways" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_ways_path_idx" ON "_pages_v_blocks_donate_ways" USING btree ("_path");
  CREATE INDEX "_donate_question_v_order_idx" ON "_donate_question_v" USING btree ("_order");
  CREATE INDEX "_donate_question_v_parent_id_idx" ON "_donate_question_v" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_donate_question_v_locales_locale_parent_id_unique" ON "_donate_question_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_donate_question_v_locales_parent_id_idx" ON "_donate_question_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_questions_order_idx" ON "_pages_v_blocks_donate_questions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_donate_questions_parent_id_idx" ON "_pages_v_blocks_donate_questions" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_questions_path_idx" ON "_pages_v_blocks_donate_questions" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_donate_questions_locales_locale_parent_id_un" ON "_pages_v_blocks_donate_questions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_donate_questions_locales_parent_id_idx" ON "_pages_v_blocks_donate_questions_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_breadcrumb_order_idx" ON "_pages_v_blocks_beyond_ready_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_breadcrumb_parent_id_idx" ON "_pages_v_blocks_beyond_ready_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales_locale_" ON "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales_par_idx" ON "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_title_order_idx" ON "_pages_v_blocks_beyond_ready_hero_title" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_title_parent_id_idx" ON "_pages_v_blocks_beyond_ready_hero_title" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_hero_title_locales_locale_paren" ON "_pages_v_blocks_beyond_ready_hero_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_title_locales_parent_i_idx" ON "_pages_v_blocks_beyond_ready_hero_title_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_facts_order_idx" ON "_pages_v_blocks_beyond_ready_hero_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_facts_parent_id_idx" ON "_pages_v_blocks_beyond_ready_hero_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_hero_facts_locales_locale_paren" ON "_pages_v_blocks_beyond_ready_hero_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_facts_locales_parent_i_idx" ON "_pages_v_blocks_beyond_ready_hero_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_order_idx" ON "_pages_v_blocks_beyond_ready_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_parent_id_idx" ON "_pages_v_blocks_beyond_ready_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_path_idx" ON "_pages_v_blocks_beyond_ready_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_image_idx" ON "_pages_v_blocks_beyond_ready_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_hero_locales_locale_parent_id_u" ON "_pages_v_blocks_beyond_ready_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_hero_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_headline_order_idx" ON "_pages_v_blocks_beyond_ready_roles_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_headline_parent_id_idx" ON "_pages_v_blocks_beyond_ready_roles_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_roles_headline_locales_locale_p" ON "_pages_v_blocks_beyond_ready_roles_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_headline_locales_pare_idx" ON "_pages_v_blocks_beyond_ready_roles_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_roles_order_idx" ON "_pages_v_blocks_beyond_ready_roles_roles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_roles_parent_id_idx" ON "_pages_v_blocks_beyond_ready_roles_roles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_roles_roles_locales_locale_pare" ON "_pages_v_blocks_beyond_ready_roles_roles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_roles_locales_parent__idx" ON "_pages_v_blocks_beyond_ready_roles_roles_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_order_idx" ON "_pages_v_blocks_beyond_ready_roles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_parent_id_idx" ON "_pages_v_blocks_beyond_ready_roles" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_path_idx" ON "_pages_v_blocks_beyond_ready_roles" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_roles_locales_locale_parent_id_" ON "_pages_v_blocks_beyond_ready_roles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_roles_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_roles_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_headline_order_idx" ON "_pages_v_blocks_beyond_ready_skills_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_headline_parent_id_idx" ON "_pages_v_blocks_beyond_ready_skills_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_skills_headline_locales_locale_" ON "_pages_v_blocks_beyond_ready_skills_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_headline_locales_par_idx" ON "_pages_v_blocks_beyond_ready_skills_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_skills_order_idx" ON "_pages_v_blocks_beyond_ready_skills_skills" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_skills_parent_id_idx" ON "_pages_v_blocks_beyond_ready_skills_skills" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_skills_skills_locales_locale_pa" ON "_pages_v_blocks_beyond_ready_skills_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_skills_locales_paren_idx" ON "_pages_v_blocks_beyond_ready_skills_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_order_idx" ON "_pages_v_blocks_beyond_ready_skills" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_parent_id_idx" ON "_pages_v_blocks_beyond_ready_skills" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_path_idx" ON "_pages_v_blocks_beyond_ready_skills" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_skills_locales_locale_parent_id" ON "_pages_v_blocks_beyond_ready_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_skills_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_headline_order_idx" ON "_pages_v_blocks_beyond_ready_week_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_headline_parent_id_idx" ON "_pages_v_blocks_beyond_ready_week_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_week_headline_locales_locale_pa" ON "_pages_v_blocks_beyond_ready_week_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_headline_locales_paren_idx" ON "_pages_v_blocks_beyond_ready_week_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_days_order_idx" ON "_pages_v_blocks_beyond_ready_week_days" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_days_parent_id_idx" ON "_pages_v_blocks_beyond_ready_week_days" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_week_days_locales_locale_parent" ON "_pages_v_blocks_beyond_ready_week_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_days_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_week_days_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_order_idx" ON "_pages_v_blocks_beyond_ready_week" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_parent_id_idx" ON "_pages_v_blocks_beyond_ready_week" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_path_idx" ON "_pages_v_blocks_beyond_ready_week" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_week_locales_locale_parent_id_u" ON "_pages_v_blocks_beyond_ready_week_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_week_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_week_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_why_order_idx" ON "_pages_v_blocks_beyond_ready_why" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_why_parent_id_idx" ON "_pages_v_blocks_beyond_ready_why" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_why_path_idx" ON "_pages_v_blocks_beyond_ready_why" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_why_locales_locale_parent_id_un" ON "_pages_v_blocks_beyond_ready_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_why_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_why_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_faq_items_order_idx" ON "_pages_v_blocks_beyond_ready_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_faq_items_parent_id_idx" ON "_pages_v_blocks_beyond_ready_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_faq_items_locales_locale_parent" ON "_pages_v_blocks_beyond_ready_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_faq_items_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_faq_order_idx" ON "_pages_v_blocks_beyond_ready_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_faq_parent_id_idx" ON "_pages_v_blocks_beyond_ready_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_faq_path_idx" ON "_pages_v_blocks_beyond_ready_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_faq_locales_locale_parent_id_un" ON "_pages_v_blocks_beyond_ready_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_faq_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_body_order_idx" ON "_pages_v_blocks_beyond_ready_join_body" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_body_parent_id_idx" ON "_pages_v_blocks_beyond_ready_join_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_join_body_locales_locale_parent" ON "_pages_v_blocks_beyond_ready_join_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_body_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_join_body_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_aside_lines_order_idx" ON "_pages_v_blocks_beyond_ready_join_aside_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_aside_lines_parent_id_idx" ON "_pages_v_blocks_beyond_ready_join_aside_lines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_join_aside_lines_locales_locale" ON "_pages_v_blocks_beyond_ready_join_aside_lines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_aside_lines_locales_pa_idx" ON "_pages_v_blocks_beyond_ready_join_aside_lines_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_bring_items_order_idx" ON "_pages_v_blocks_beyond_ready_join_bring_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_bring_items_parent_id_idx" ON "_pages_v_blocks_beyond_ready_join_bring_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_join_bring_items_locales_locale" ON "_pages_v_blocks_beyond_ready_join_bring_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_bring_items_locales_pa_idx" ON "_pages_v_blocks_beyond_ready_join_bring_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_order_idx" ON "_pages_v_blocks_beyond_ready_join" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_parent_id_idx" ON "_pages_v_blocks_beyond_ready_join" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_path_idx" ON "_pages_v_blocks_beyond_ready_join" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_ready_join_locales_locale_parent_id_u" ON "_pages_v_blocks_beyond_ready_join_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_ready_join_locales_parent_id_idx" ON "_pages_v_blocks_beyond_ready_join_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_report_frame_order_idx" ON "_pages_v_blocks_impact_report_frame" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_impact_report_frame_parent_id_idx" ON "_pages_v_blocks_impact_report_frame" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_report_frame_path_idx" ON "_pages_v_blocks_impact_report_frame" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_report_frame_locales_locale_parent_id" ON "_pages_v_blocks_impact_report_frame_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_report_frame_locales_parent_id_idx" ON "_pages_v_blocks_impact_report_frame_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_headline_order_idx" ON "_pages_v_blocks_partner_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_hero_headline_parent_id_idx" ON "_pages_v_blocks_partner_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_hero_headline_locales_locale_parent_" ON "_pages_v_blocks_partner_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_partner_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_order_idx" ON "_pages_v_blocks_partner_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_hero_parent_id_idx" ON "_pages_v_blocks_partner_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_path_idx" ON "_pages_v_blocks_partner_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_partner_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_hero_locales_parent_id_idx" ON "_pages_v_blocks_partner_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_company_logos_order_idx" ON "_pages_v_blocks_partner_company_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_company_logos_parent_id_idx" ON "_pages_v_blocks_partner_company_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_company_logos_logo_idx" ON "_pages_v_blocks_partner_company_logos" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_partner_company_order_idx" ON "_pages_v_blocks_partner_company" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_company_parent_id_idx" ON "_pages_v_blocks_partner_company" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_company_path_idx" ON "_pages_v_blocks_partner_company" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_company_locales_locale_parent_id_uni" ON "_pages_v_blocks_partner_company_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_company_locales_parent_id_idx" ON "_pages_v_blocks_partner_company_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_who_audiences_order_idx" ON "_pages_v_blocks_partner_who_audiences" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_who_audiences_parent_id_idx" ON "_pages_v_blocks_partner_who_audiences" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_who_audiences_image_idx" ON "_pages_v_blocks_partner_who_audiences" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_who_audiences_locales_locale_parent_" ON "_pages_v_blocks_partner_who_audiences_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_who_audiences_locales_parent_id_idx" ON "_pages_v_blocks_partner_who_audiences_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_who_order_idx" ON "_pages_v_blocks_partner_who" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_who_parent_id_idx" ON "_pages_v_blocks_partner_who" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_who_path_idx" ON "_pages_v_blocks_partner_who" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_who_locales_locale_parent_id_unique" ON "_pages_v_blocks_partner_who_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_who_locales_parent_id_idx" ON "_pages_v_blocks_partner_who_locales" USING btree ("_parent_id");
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
  CREATE INDEX "_pages_v_blocks_partner_contact_want_options_order_idx" ON "_pages_v_blocks_partner_contact_want_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_contact_want_options_parent_id_idx" ON "_pages_v_blocks_partner_contact_want_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_contact_want_options_locales_locale_" ON "_pages_v_blocks_partner_contact_want_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_want_options_locales_par_idx" ON "_pages_v_blocks_partner_contact_want_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_order_idx" ON "_pages_v_blocks_partner_contact" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_partner_contact_parent_id_idx" ON "_pages_v_blocks_partner_contact" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_path_idx" ON "_pages_v_blocks_partner_contact" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_partner_contact_locales_locale_parent_id_uni" ON "_pages_v_blocks_partner_contact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_partner_contact_locales_parent_id_idx" ON "_pages_v_blocks_partner_contact_locales" USING btree ("_parent_id");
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
  CREATE INDEX "_pages_v_blocks_signup_tiles_path_idx" ON "_pages_v_blocks_signup_tiles" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_headline_order_idx" ON "_pages_v_blocks_volunteer_hero_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_headline_parent_id_idx" ON "_pages_v_blocks_volunteer_hero_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_volunteer_hero_headline_locales_locale_paren" ON "_pages_v_blocks_volunteer_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_headline_locales_parent_i_idx" ON "_pages_v_blocks_volunteer_hero_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_actions_order_idx" ON "_pages_v_blocks_volunteer_hero_actions" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_actions_parent_id_idx" ON "_pages_v_blocks_volunteer_hero_actions" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_volunteer_hero_actions_locales_locale_parent" ON "_pages_v_blocks_volunteer_hero_actions_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_actions_locales_parent_id_idx" ON "_pages_v_blocks_volunteer_hero_actions_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_order_idx" ON "_pages_v_blocks_volunteer_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_parent_id_idx" ON "_pages_v_blocks_volunteer_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_path_idx" ON "_pages_v_blocks_volunteer_hero" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_volunteer_hero_locales_locale_parent_id_uniq" ON "_pages_v_blocks_volunteer_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_hero_locales_parent_id_idx" ON "_pages_v_blocks_volunteer_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_headline_order_idx" ON "_pages_v_blocks_volunteer_ways_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_headline_parent_id_idx" ON "_pages_v_blocks_volunteer_ways_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_volunteer_ways_headline_locales_locale_paren" ON "_pages_v_blocks_volunteer_ways_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_headline_locales_parent_i_idx" ON "_pages_v_blocks_volunteer_ways_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_items_order_idx" ON "_pages_v_blocks_volunteer_ways_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_items_parent_id_idx" ON "_pages_v_blocks_volunteer_ways_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_volunteer_ways_items_locales_locale_parent_i" ON "_pages_v_blocks_volunteer_ways_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_items_locales_parent_id_idx" ON "_pages_v_blocks_volunteer_ways_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_order_idx" ON "_pages_v_blocks_volunteer_ways" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_parent_id_idx" ON "_pages_v_blocks_volunteer_ways" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_ways_path_idx" ON "_pages_v_blocks_volunteer_ways" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_volunteer_closing_order_idx" ON "_pages_v_blocks_volunteer_closing" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_volunteer_closing_parent_id_idx" ON "_pages_v_blocks_volunteer_closing" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_closing_path_idx" ON "_pages_v_blocks_volunteer_closing" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_volunteer_closing_locales_locale_parent_id_u" ON "_pages_v_blocks_volunteer_closing_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_volunteer_closing_locales_parent_id_idx" ON "_pages_v_blocks_volunteer_closing_locales" USING btree ("_parent_id");`)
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
  DROP TABLE "pages_blocks_centers_hero_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_centers_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_centers_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_hero" CASCADE;
  DROP TABLE "pages_blocks_centers_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_locations_cities" CASCADE;
  DROP TABLE "pages_blocks_centers_locations_cities_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_locations_elsewhere" CASCADE;
  DROP TABLE "pages_blocks_centers_locations_elsewhere_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_locations" CASCADE;
  DROP TABLE "pages_blocks_centers_locations_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_inside_headline" CASCADE;
  DROP TABLE "pages_blocks_centers_inside_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_inside_strips" CASCADE;
  DROP TABLE "pages_blocks_centers_inside_strips_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_inside" CASCADE;
  DROP TABLE "pages_blocks_centers_inside_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_stats_stats" CASCADE;
  DROP TABLE "pages_blocks_centers_stats_stats_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_stats" CASCADE;
  DROP TABLE "pages_blocks_centers_quote" CASCADE;
  DROP TABLE "pages_blocks_centers_quote_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_join_headline" CASCADE;
  DROP TABLE "pages_blocks_centers_join_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_join_want_options" CASCADE;
  DROP TABLE "pages_blocks_centers_join_want_options_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_join" CASCADE;
  DROP TABLE "pages_blocks_centers_join_locales" CASCADE;
  DROP TABLE "pages_blocks_centers_bring" CASCADE;
  DROP TABLE "pages_blocks_centers_bring_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_hero_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_btg_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_btg_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_hero" CASCADE;
  DROP TABLE "pages_blocks_btg_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_glance_items" CASCADE;
  DROP TABLE "pages_blocks_btg_glance_items_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_glance" CASCADE;
  DROP TABLE "pages_blocks_btg_glance_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_stages_headline" CASCADE;
  DROP TABLE "pages_blocks_btg_stages_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_stages_stages" CASCADE;
  DROP TABLE "pages_blocks_btg_stages_stages_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_stages" CASCADE;
  DROP TABLE "pages_blocks_btg_stages_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_path_headline" CASCADE;
  DROP TABLE "pages_blocks_btg_path_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_path_steps" CASCADE;
  DROP TABLE "pages_blocks_btg_path_steps_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_path" CASCADE;
  DROP TABLE "pages_blocks_btg_path_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_story_learners" CASCADE;
  DROP TABLE "pages_blocks_btg_story_learners_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_story" CASCADE;
  DROP TABLE "pages_blocks_btg_story_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_team_headline" CASCADE;
  DROP TABLE "pages_blocks_btg_team_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_team_people" CASCADE;
  DROP TABLE "pages_blocks_btg_team_people_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_team" CASCADE;
  DROP TABLE "pages_blocks_btg_team_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_faq_items" CASCADE;
  DROP TABLE "pages_blocks_btg_faq_items_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_faq" CASCADE;
  DROP TABLE "pages_blocks_btg_faq_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_apply_headline" CASCADE;
  DROP TABLE "pages_blocks_btg_apply_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_btg_apply" CASCADE;
  DROP TABLE "pages_blocks_btg_apply_locales" CASCADE;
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
  DROP TABLE "pages_blocks_code_along_hero_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero_lede" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero_lede_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero" CASCADE;
  DROP TABLE "pages_blocks_code_along_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_streaming" CASCADE;
  DROP TABLE "pages_blocks_code_along_streaming_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_stat" CASCADE;
  DROP TABLE "pages_blocks_code_along_stat_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_episodes_episodes" CASCADE;
  DROP TABLE "pages_blocks_code_along_episodes_episodes_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_episodes" CASCADE;
  DROP TABLE "pages_blocks_code_along_episodes_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_headline" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_body" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_body_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_code_tokens" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_code_tokens_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_code" CASCADE;
  DROP TABLE "pages_blocks_code_along_about" CASCADE;
  DROP TABLE "pages_blocks_code_along_about_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_hosts_hosts" CASCADE;
  DROP TABLE "pages_blocks_code_along_hosts_hosts_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_hosts" CASCADE;
  DROP TABLE "pages_blocks_code_along_hosts_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_teach_headline" CASCADE;
  DROP TABLE "pages_blocks_code_along_teach_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_teach" CASCADE;
  DROP TABLE "pages_blocks_code_along_teach_locales" CASCADE;
  DROP TABLE "pages_blocks_code_along_be_first" CASCADE;
  DROP TABLE "pages_blocks_code_along_be_first_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_give_body" CASCADE;
  DROP TABLE "pages_blocks_donate_give_body_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_give" CASCADE;
  DROP TABLE "pages_blocks_donate_give_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_statement_segments" CASCADE;
  DROP TABLE "pages_blocks_donate_statement_segments_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_statement" CASCADE;
  DROP TABLE "pages_blocks_donate_film_headline" CASCADE;
  DROP TABLE "pages_blocks_donate_film_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_film" CASCADE;
  DROP TABLE "pages_blocks_donate_film_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_ways_headline" CASCADE;
  DROP TABLE "pages_blocks_donate_ways_headline_locales" CASCADE;
  DROP TABLE "donate_part" CASCADE;
  DROP TABLE "donate_part_locales" CASCADE;
  DROP TABLE "donate_line" CASCADE;
  DROP TABLE "donate_line_locales" CASCADE;
  DROP TABLE "donate_para" CASCADE;
  DROP TABLE "donate_way" CASCADE;
  DROP TABLE "donate_way_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_ways" CASCADE;
  DROP TABLE "donate_question" CASCADE;
  DROP TABLE "donate_question_locales" CASCADE;
  DROP TABLE "pages_blocks_donate_questions" CASCADE;
  DROP TABLE "pages_blocks_donate_questions_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero_title" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero_title_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero_facts" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero_facts_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_roles_headline" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_roles_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_roles_roles" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_roles_roles_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_roles" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_roles_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_skills_headline" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_skills_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_skills_skills" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_skills_skills_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_skills" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_skills_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_week_headline" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_week_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_week_days" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_week_days_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_week" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_week_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_why" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_why_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_faq_items" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_faq_items_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_faq" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_faq_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join_body" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join_body_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join_aside_lines" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join_aside_lines_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join_bring_items" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join_bring_items_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join" CASCADE;
  DROP TABLE "pages_blocks_beyond_ready_join_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_report_frame" CASCADE;
  DROP TABLE "pages_blocks_impact_report_frame_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_partner_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_hero" CASCADE;
  DROP TABLE "pages_blocks_partner_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_company_logos" CASCADE;
  DROP TABLE "pages_blocks_partner_company" CASCADE;
  DROP TABLE "pages_blocks_partner_company_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_who_audiences" CASCADE;
  DROP TABLE "pages_blocks_partner_who_audiences_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_who" CASCADE;
  DROP TABLE "pages_blocks_partner_who_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_headline" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_intro" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_intro_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_address" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_address_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_want_options" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_want_options_locales" CASCADE;
  DROP TABLE "pages_blocks_partner_contact" CASCADE;
  DROP TABLE "pages_blocks_partner_contact_locales" CASCADE;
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
  DROP TABLE "pages_blocks_volunteer_hero_headline" CASCADE;
  DROP TABLE "pages_blocks_volunteer_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_volunteer_hero_actions" CASCADE;
  DROP TABLE "pages_blocks_volunteer_hero_actions_locales" CASCADE;
  DROP TABLE "pages_blocks_volunteer_hero" CASCADE;
  DROP TABLE "pages_blocks_volunteer_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_volunteer_ways_headline" CASCADE;
  DROP TABLE "pages_blocks_volunteer_ways_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_volunteer_ways_items" CASCADE;
  DROP TABLE "pages_blocks_volunteer_ways_items_locales" CASCADE;
  DROP TABLE "pages_blocks_volunteer_ways" CASCADE;
  DROP TABLE "pages_blocks_volunteer_closing" CASCADE;
  DROP TABLE "pages_blocks_volunteer_closing_locales" CASCADE;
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
  DROP TABLE "_pages_v_blocks_centers_hero_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_locations_cities" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_locations_cities_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_locations_elsewhere" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_locations_elsewhere_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_locations" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_locations_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_inside_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_inside_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_inside_strips" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_inside_strips_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_inside" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_inside_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_stats_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_stats_stats_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_quote" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_quote_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_join_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_join_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_join_want_options" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_join_want_options_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_join" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_join_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_bring" CASCADE;
  DROP TABLE "_pages_v_blocks_centers_bring_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_hero_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_glance_items" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_glance_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_glance" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_glance_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_stages_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_stages_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_stages_stages" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_stages_stages_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_stages" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_stages_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_path_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_path_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_path_steps" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_path_steps_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_path" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_path_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_story_learners" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_story_learners_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_story" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_story_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_team_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_team_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_team_people" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_team_people_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_team" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_team_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_faq_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_faq_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_apply_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_apply_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_apply" CASCADE;
  DROP TABLE "_pages_v_blocks_btg_apply_locales" CASCADE;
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
  DROP TABLE "_pages_v_blocks_code_along_hero_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_lede" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_lede_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_streaming" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_streaming_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_stat" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_stat_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_episodes_episodes" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_episodes_episodes_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_episodes" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_episodes_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_body" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_body_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_code_tokens" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_code_tokens_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_code" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_about_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hosts_hosts" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hosts_hosts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hosts" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_hosts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_teach_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_teach_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_teach" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_teach_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_be_first" CASCADE;
  DROP TABLE "_pages_v_blocks_code_along_be_first_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_give_body" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_give_body_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_give" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_give_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_statement_segments" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_statement_segments_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_statement" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_film_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_film_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_film" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_film_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_ways_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_ways_headline_locales" CASCADE;
  DROP TABLE "_donate_part_v" CASCADE;
  DROP TABLE "_donate_part_v_locales" CASCADE;
  DROP TABLE "_donate_line_v" CASCADE;
  DROP TABLE "_donate_line_v_locales" CASCADE;
  DROP TABLE "_donate_para_v" CASCADE;
  DROP TABLE "_donate_way_v" CASCADE;
  DROP TABLE "_donate_way_v_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_ways" CASCADE;
  DROP TABLE "_donate_question_v" CASCADE;
  DROP TABLE "_donate_question_v_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_questions" CASCADE;
  DROP TABLE "_pages_v_blocks_donate_questions_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero_title" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero_title_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero_facts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_roles_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_roles_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_roles_roles" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_roles_roles_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_roles" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_roles_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_skills_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_skills_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_skills_skills" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_skills_skills_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_skills" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_skills_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_week_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_week_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_week_days" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_week_days_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_week" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_week_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_why" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_why_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_faq_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_faq_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join_body" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join_body_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join_aside_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join_aside_lines_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join_bring_items" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join_bring_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_ready_join_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_report_frame" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_report_frame_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_company_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_company" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_company_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_who_audiences" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_who_audiences_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_who" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_who_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_intro" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_intro_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_address" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_address_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_want_options" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_want_options_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact" CASCADE;
  DROP TABLE "_pages_v_blocks_partner_contact_locales" CASCADE;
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
  DROP TABLE "_pages_v_blocks_volunteer_hero_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_hero_actions" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_hero_actions_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_ways_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_ways_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_ways_items" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_ways_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_ways" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_closing" CASCADE;
  DROP TABLE "_pages_v_blocks_volunteer_closing_locales" CASCADE;
  ALTER TABLE "pages" DROP COLUMN "nav_current";
  ALTER TABLE "_pages_v" DROP COLUMN "version_nav_current";
  DROP TYPE "public"."enum_pages_blocks_about_what_we_do_cards_surface";
  DROP TYPE "public"."enum_pages_blocks_about_team_members_tone";
  DROP TYPE "public"."enum_pages_blocks_about_build_actions_variant";
  DROP TYPE "public"."enum_pages_blocks_centers_locations_cities_status";
  DROP TYPE "public"."enum_pages_blocks_centers_stats_stats_surface";
  DROP TYPE "public"."enum_pages_blocks_btm_hero_actions_variant";
  DROP TYPE "public"."enum_pages_blocks_btm_ways_surface";
  DROP TYPE "public"."enum_pages_blocks_code_along_about_code_tokens_kind";
  DROP TYPE "public"."enum_pages_blocks_donate_statement_segments_tone";
  DROP TYPE "public"."enum_donate_para_form";
  DROP TYPE "public"."enum_donate_way_kind";
  DROP TYPE "public"."enum_pages_blocks_beyond_ready_week_days_tone";
  DROP TYPE "public"."enum_pages_blocks_partner_who_audiences_key";
  DROP TYPE "public"."enum_pages_blocks_partner_who_initial";
  DROP TYPE "public"."enum_pages_blocks_signup_tiles_tiles_surface";
  DROP TYPE "public"."enum_pages_blocks_volunteer_hero_actions_variant";
  DROP TYPE "public"."enum_pages_blocks_volunteer_ways_items_kind";
  DROP TYPE "public"."enum_pages_blocks_volunteer_ways_surface";
  DROP TYPE "public"."enum__pages_v_blocks_about_what_we_do_cards_surface";
  DROP TYPE "public"."enum__pages_v_blocks_about_team_members_tone";
  DROP TYPE "public"."enum__pages_v_blocks_about_build_actions_variant";
  DROP TYPE "public"."enum__pages_v_blocks_centers_locations_cities_status";
  DROP TYPE "public"."enum__pages_v_blocks_centers_stats_stats_surface";
  DROP TYPE "public"."enum__pages_v_blocks_btm_hero_actions_variant";
  DROP TYPE "public"."enum__pages_v_blocks_btm_ways_surface";
  DROP TYPE "public"."enum__pages_v_blocks_code_along_about_code_tokens_kind";
  DROP TYPE "public"."enum__pages_v_blocks_donate_statement_segments_tone";
  DROP TYPE "public"."enum__donate_para_v_form";
  DROP TYPE "public"."enum__donate_way_v_kind";
  DROP TYPE "public"."enum__pages_v_blocks_beyond_ready_week_days_tone";
  DROP TYPE "public"."enum__pages_v_blocks_partner_who_audiences_key";
  DROP TYPE "public"."enum__pages_v_blocks_partner_who_initial";
  DROP TYPE "public"."enum__pages_v_blocks_signup_tiles_tiles_surface";
  DROP TYPE "public"."enum__pages_v_blocks_volunteer_hero_actions_variant";
  DROP TYPE "public"."enum__pages_v_blocks_volunteer_ways_items_kind";
  DROP TYPE "public"."enum__pages_v_blocks_volunteer_ways_surface";`)
}
