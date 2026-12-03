import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum__pages_v_published_locale" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum_events_tags" AS ENUM('virtual', 'in-person', 'linkedin-live', 'open', 'invite-only');
  CREATE TYPE "public"."enum_events_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum_events_flyer_tone" AS ENUM('green', 'cobalt', 'lemon', 'crimson', 'peach');
  CREATE TYPE "public"."enum_events_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_version_tags" AS ENUM('virtual', 'in-person', 'linkedin-live', 'open', 'invite-only');
  CREATE TYPE "public"."enum__events_v_version_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum__events_v_version_flyer_tone" AS ENUM('green', 'cobalt', 'lemon', 'crimson', 'peach');
  CREATE TYPE "public"."enum__events_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__events_v_published_locale" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum_programs_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum_programs_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__programs_v_version_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum__programs_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__programs_v_published_locale" AS ENUM('en', 'es');
  CREATE TYPE "public"."enum_news_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum_news_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_v_version_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum__news_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__news_v_published_locale" AS ENUM('en', 'es');
  CREATE TABLE "pages_blocks_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_hero_locales" (
  	"lede" varchar,
  	"form_label" varchar,
  	"form_placeholder" varchar,
  	"form_submit" varchar,
  	"form_helper" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_next_up_locales" (
  	"label" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_program_list_programs_tags_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_program_list_programs_locales" (
  	"title" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_program_list_more_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_program_list_locales" (
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"promise_body" varchar,
  	"more_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards_locales" (
  	"cta" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_card_grid_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_event_list_locales" (
  	"headline" varchar,
  	"note" varchar,
  	"filter_label" varchar,
  	"empty_text" varchar,
  	"empty_reset" varchar,
  	"calendar_label" varchar,
  	"calendar_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_statement_locales" (
  	"headline" varchar,
  	"headline_highlight" varchar,
  	"label" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_stats_stats_locales" (
  	"value" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_impact_stats_locales" (
  	"headline" varchar,
  	"quote_label" varchar,
  	"quote_text" varchar,
  	"quote_attribution" varchar,
  	"quote_link_label" varchar,
  	"quote_link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_media_split_locales" (
  	"headline" varchar,
  	"body" varchar,
  	"label" varchar,
  	"play_label" varchar,
  	"play_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_logo_wall_locales" (
  	"label" varchar,
  	"aria_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_audience_columns_columns_locales" (
  	"label" varchar,
  	"title" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_audience_columns_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "signup_sentence_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "signup_sentence_interest_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "signup_sentence_language_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "signup_sentence_language_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "signup" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "signup_locales" (
  	"aria_label" varchar,
  	"sentence_intro" varchar,
  	"sentence_name_label" varchar,
  	"sentence_name_placeholder" varchar,
  	"sentence_want" varchar,
  	"sentence_interest_label" varchar,
  	"sentence_place" varchar,
  	"sentence_city_label" varchar,
  	"sentence_city_placeholder" varchar,
  	"sentence_city_end" varchar,
  	"sentence_write" varchar,
  	"sentence_language_label" varchar,
  	"sentence_at" varchar,
  	"sentence_email_label" varchar,
  	"sentence_email_placeholder" varchar,
  	"sentence_end" varchar,
  	"submit" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_locales" (
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"events_id" integer
  );
  
  CREATE TABLE "_pages_v_blocks_hero_headline_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_hero_locales" (
  	"lede" varchar,
  	"form_label" varchar,
  	"form_placeholder" varchar,
  	"form_submit" varchar,
  	"form_helper" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_next_up_locales" (
  	"label" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_program_list_programs_tags_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_program_list_programs_locales" (
  	"title" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_program_list_more_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_program_list_locales" (
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"promise_body" varchar,
  	"more_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards_locales" (
  	"cta" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_locales" (
  	"headline" varchar,
  	"note" varchar,
  	"filter_label" varchar,
  	"empty_text" varchar,
  	"empty_reset" varchar,
  	"calendar_label" varchar,
  	"calendar_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_statement_locales" (
  	"headline" varchar,
  	"headline_highlight" varchar,
  	"label" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stats_stats_locales" (
  	"value" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_impact_stats_locales" (
  	"headline" varchar,
  	"quote_label" varchar,
  	"quote_text" varchar,
  	"quote_attribution" varchar,
  	"quote_link_label" varchar,
  	"quote_link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_media_split_locales" (
  	"headline" varchar,
  	"body" varchar,
  	"label" varchar,
  	"play_label" varchar,
  	"play_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_logo_wall_locales" (
  	"label" varchar,
  	"aria_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_audience_columns_columns_locales" (
  	"label" varchar,
  	"title" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_audience_columns_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_signup_v_sentence_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_signup_v_sentence_interest_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_signup_v_sentence_language_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_signup_v_sentence_language_options_locales" (
  	"option" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_signup_v" (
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
  
  CREATE TABLE "_signup_v_locales" (
  	"aria_label" varchar,
  	"sentence_intro" varchar,
  	"sentence_name_label" varchar,
  	"sentence_name_placeholder" varchar,
  	"sentence_want" varchar,
  	"sentence_interest_label" varchar,
  	"sentence_place" varchar,
  	"sentence_city_label" varchar,
  	"sentence_city_placeholder" varchar,
  	"sentence_city_end" varchar,
  	"sentence_write" varchar,
  	"sentence_language_label" varchar,
  	"sentence_at" varchar,
  	"sentence_email_label" varchar,
  	"sentence_email_placeholder" varchar,
  	"sentence_end" varchar,
  	"submit" varchar,
  	"note" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_locales" (
  	"version_title" varchar,
  	"version_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"events_id" integer
  );
  
  CREATE TABLE "events_tags" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_events_tags",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "events_meta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "events_meta_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "events_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "events_facts_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site" "enum_events_site" DEFAULT 'bcc',
  	"event_id" varchar,
  	"starts_at" varchar,
  	"time_zone" varchar DEFAULT 'America/New_York',
  	"time_tbd" boolean,
  	"hide_after" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"hidden" varchar,
  	"flyer_tone" "enum_events_flyer_tone",
  	"flyer_tilt" numeric,
  	"flyer_hidden" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_events_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "events_locales" (
  	"title" varchar,
  	"description" varchar,
  	"date_label_eyebrow" varchar,
  	"date_label_value" varchar,
  	"signup_label" varchar,
  	"signup_href" varchar,
  	"page_description" varchar,
  	"description_tail_lead" varchar,
  	"description_tail_rest" varchar,
  	"flyer_text" varchar,
  	"recap_label" varchar,
  	"recap_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v_version_tags" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__events_v_version_tags",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_events_v_version_meta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v_version_meta_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v_version_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_events_v_version_facts_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_events_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_site" "enum__events_v_version_site" DEFAULT 'bcc',
  	"version_event_id" varchar,
  	"version_starts_at" varchar,
  	"version_time_zone" varchar DEFAULT 'America/New_York',
  	"version_time_tbd" boolean,
  	"version_hide_after" varchar,
  	"version_image_id" integer,
  	"version_image_position" varchar,
  	"version_hidden" varchar,
  	"version_flyer_tone" "enum__events_v_version_flyer_tone",
  	"version_flyer_tilt" numeric,
  	"version_flyer_hidden" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__events_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__events_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_events_v_locales" (
  	"version_title" varchar,
  	"version_description" varchar,
  	"version_date_label_eyebrow" varchar,
  	"version_date_label_value" varchar,
  	"version_signup_label" varchar,
  	"version_signup_href" varchar,
  	"version_page_description" varchar,
  	"version_description_tail_lead" varchar,
  	"version_description_tail_rest" varchar,
  	"version_flyer_text" varchar,
  	"version_recap_label" varchar,
  	"version_recap_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "programs_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"hide_after" varchar
  );
  
  CREATE TABLE "programs_tags_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "programs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site" "enum_programs_site" DEFAULT 'bcc',
  	"slug" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_programs_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "programs_locales" (
  	"title" varchar,
  	"nav_description" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v_version_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"hide_after" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_programs_v_version_tags_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_programs_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_site" "enum__programs_v_version_site" DEFAULT 'bcc',
  	"version_slug" varchar,
  	"version_image_id" integer,
  	"version_image_position" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__programs_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__programs_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_programs_v_locales" (
  	"version_title" varchar,
  	"version_nav_description" varchar,
  	"version_description" varchar,
  	"version_cta_label" varchar,
  	"version_cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "news_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "news_links_locales" (
  	"label" varchar,
  	"description" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "news_video_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "news_video_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "news" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site" "enum_news_site" DEFAULT 'bcc',
  	"slug" varchar,
  	"date" timestamp(3) with time zone,
  	"image_id" integer,
  	"image_position" varchar,
  	"video_src" varchar,
  	"video_poster_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_news_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "news_locales" (
  	"title" varchar,
  	"category" varchar,
  	"excerpt" varchar,
  	"author" varchar,
  	"body" jsonb,
  	"video_body" varchar,
  	"video_duration" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_news_v_version_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_news_v_version_links_locales" (
  	"label" varchar,
  	"description" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_news_v_version_video_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_news_v_version_video_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_news_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_site" "enum__news_v_version_site" DEFAULT 'bcc',
  	"version_slug" varchar,
  	"version_date" timestamp(3) with time zone,
  	"version_image_id" integer,
  	"version_image_position" varchar,
  	"version_video_src" varchar,
  	"version_video_poster_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__news_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__news_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE "_news_v_locales" (
  	"version_title" varchar,
  	"version_category" varchar,
  	"version_excerpt" varchar,
  	"version_author" varchar,
  	"version_body" jsonb,
  	"version_video_body" varchar,
  	"version_video_duration" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "header_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "header_strip_locales" (
  	"text" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header_nav_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "header_nav_children_locales" (
  	"title" varchar NOT NULL,
  	"description" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "header_nav_locales" (
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "header_quick_links_locales" (
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_locales" (
  	"home_label" varchar NOT NULL,
  	"nav_label" varchar NOT NULL,
  	"menu_label" varchar NOT NULL,
  	"cta_label" varchar NOT NULL,
  	"cta_href" varchar NOT NULL,
  	"donate_label" varchar NOT NULL,
  	"donate_href" varchar NOT NULL,
  	"campaign" varchar NOT NULL,
  	"languages_label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "footer_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"external" boolean
  );
  
  CREATE TABLE "footer_columns_links_locales" (
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_columns_locales" (
  	"title" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_contact_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_contact_address_locales" (
  	"line" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "footer_legal_locales" (
  	"line" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_locales" (
  	"tagline" varchar NOT NULL,
  	"nav_label" varchar NOT NULL,
  	"contact_title" varchar NOT NULL,
  	"contact_phone_label" varchar NOT NULL,
  	"contact_phone_href" varchar NOT NULL,
  	"contact_email_label" varchar NOT NULL,
  	"contact_email_href" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_event_list_events_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events_meta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_interest_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_language_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_signup_sentence" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events_meta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_interest_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_language_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_signup_sentence" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_event_list_events_tags" CASCADE;
  DROP TABLE "pages_blocks_event_list_events_meta" CASCADE;
  DROP TABLE "pages_blocks_event_list_events_facts" CASCADE;
  DROP TABLE "pages_blocks_event_list_events" CASCADE;
  DROP TABLE "pages_blocks_signup_sentence_sentence_interest_options" CASCADE;
  DROP TABLE "pages_blocks_signup_sentence_sentence_language_options" CASCADE;
  DROP TABLE "pages_blocks_signup_sentence" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events_meta" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_sentence_sentence_interest_options" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_sentence_sentence_language_options" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_sentence" CASCADE;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_next_up" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_program_list" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_card_grid" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_impact_stats" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_media_split" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_logo_wall" ADD COLUMN "anchor" varchar;
  ALTER TABLE "pages_blocks_audience_columns" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_next_up" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_program_list" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_media_split" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_logo_wall" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v_blocks_audience_columns" ADD COLUMN "anchor" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "snapshot" boolean;
  ALTER TABLE "_pages_v" ADD COLUMN "published_locale" "enum__pages_v_published_locale";
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "events_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "programs_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "news_id" integer;
  ALTER TABLE "pages_blocks_hero_headline_locales" ADD CONSTRAINT "pages_blocks_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_hero_locales" ADD CONSTRAINT "pages_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_next_up_locales" ADD CONSTRAINT "pages_blocks_next_up_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_next_up"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_programs_tags_locales" ADD CONSTRAINT "pages_blocks_program_list_programs_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_list_programs_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_programs_locales" ADD CONSTRAINT "pages_blocks_program_list_programs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_list_programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_more_links_locales" ADD CONSTRAINT "pages_blocks_program_list_more_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_list_more_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_locales" ADD CONSTRAINT "pages_blocks_program_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards_title_locales" ADD CONSTRAINT "pages_blocks_card_grid_cards_title_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid_cards_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards_locales" ADD CONSTRAINT "pages_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_locales" ADD CONSTRAINT "pages_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_locales" ADD CONSTRAINT "pages_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement_locales" ADD CONSTRAINT "pages_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stats_stats_locales" ADD CONSTRAINT "pages_blocks_impact_stats_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stats_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_impact_stats_locales" ADD CONSTRAINT "pages_blocks_impact_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_split_locales" ADD CONSTRAINT "pages_blocks_media_split_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_media_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_wall_locales" ADD CONSTRAINT "pages_blocks_logo_wall_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_wall"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_audience_columns_columns_locales" ADD CONSTRAINT "pages_blocks_audience_columns_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_audience_columns_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_audience_columns_locales" ADD CONSTRAINT "pages_blocks_audience_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_audience_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_sentence_interest_options" ADD CONSTRAINT "signup_sentence_interest_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_sentence_interest_options_locales" ADD CONSTRAINT "signup_sentence_interest_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup_sentence_interest_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_sentence_language_options" ADD CONSTRAINT "signup_sentence_language_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_sentence_language_options_locales" ADD CONSTRAINT "signup_sentence_language_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup_sentence_language_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup" ADD CONSTRAINT "signup_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "signup" ADD CONSTRAINT "signup_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "signup_locales" ADD CONSTRAINT "signup_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."signup"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_locales" ADD CONSTRAINT "pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_rels" ADD CONSTRAINT "pages_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_headline_locales" ADD CONSTRAINT "_pages_v_blocks_hero_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD CONSTRAINT "_pages_v_blocks_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_next_up_locales" ADD CONSTRAINT "_pages_v_blocks_next_up_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_next_up"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_programs_tags_locales" ADD CONSTRAINT "_pages_v_blocks_program_list_programs_tags_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_list_programs_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_programs_locales" ADD CONSTRAINT "_pages_v_blocks_program_list_programs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_list_programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_more_links_locales" ADD CONSTRAINT "_pages_v_blocks_program_list_more_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_list_more_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_locales" ADD CONSTRAINT "_pages_v_blocks_program_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_title_locales" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_title_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid_cards_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_locales" ADD CONSTRAINT "_pages_v_blocks_card_grid_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_locales" ADD CONSTRAINT "_pages_v_blocks_event_list_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement_locales" ADD CONSTRAINT "_pages_v_blocks_statement_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_statement"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stats_stats_locales" ADD CONSTRAINT "_pages_v_blocks_impact_stats_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stats_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_impact_stats_locales" ADD CONSTRAINT "_pages_v_blocks_impact_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_split_locales" ADD CONSTRAINT "_pages_v_blocks_media_split_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_media_split"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_wall_locales" ADD CONSTRAINT "_pages_v_blocks_logo_wall_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logo_wall"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns_locales" ADD CONSTRAINT "_pages_v_blocks_audience_columns_columns_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_audience_columns_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_audience_columns_locales" ADD CONSTRAINT "_pages_v_blocks_audience_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_audience_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_v_sentence_interest_options" ADD CONSTRAINT "_signup_v_sentence_interest_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_v_sentence_interest_options_locales" ADD CONSTRAINT "_signup_v_sentence_interest_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_v_sentence_interest_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_v_sentence_language_options" ADD CONSTRAINT "_signup_v_sentence_language_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_v_sentence_language_options_locales" ADD CONSTRAINT "_signup_v_sentence_language_options_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_v_sentence_language_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_v" ADD CONSTRAINT "_signup_v_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_signup_v" ADD CONSTRAINT "_signup_v_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_signup_v_locales" ADD CONSTRAINT "_signup_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_signup_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_locales" ADD CONSTRAINT "_pages_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_rels" ADD CONSTRAINT "_pages_v_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_tags" ADD CONSTRAINT "events_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_meta" ADD CONSTRAINT "events_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_meta_locales" ADD CONSTRAINT "events_meta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_meta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_facts" ADD CONSTRAINT "events_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events_facts_locales" ADD CONSTRAINT "events_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "events" ADD CONSTRAINT "events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "events_locales" ADD CONSTRAINT "events_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_tags" ADD CONSTRAINT "_events_v_version_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_meta" ADD CONSTRAINT "_events_v_version_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_meta_locales" ADD CONSTRAINT "_events_v_version_meta_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v_version_meta"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_facts" ADD CONSTRAINT "_events_v_version_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v_version_facts_locales" ADD CONSTRAINT "_events_v_version_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v_version_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_parent_id_events_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."events"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v" ADD CONSTRAINT "_events_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_events_v_locales" ADD CONSTRAINT "_events_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_events_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_tags" ADD CONSTRAINT "programs_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs_tags_locales" ADD CONSTRAINT "programs_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "programs" ADD CONSTRAINT "programs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "programs_locales" ADD CONSTRAINT "programs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_tags" ADD CONSTRAINT "_programs_v_version_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v_version_tags_locales" ADD CONSTRAINT "_programs_v_version_tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v_version_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_programs_v" ADD CONSTRAINT "_programs_v_parent_id_programs_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."programs"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v" ADD CONSTRAINT "_programs_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_programs_v_locales" ADD CONSTRAINT "_programs_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_programs_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_links" ADD CONSTRAINT "news_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_links_locales" ADD CONSTRAINT "news_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_video_headline" ADD CONSTRAINT "news_video_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news_video_headline_locales" ADD CONSTRAINT "news_video_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news_video_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "news" ADD CONSTRAINT "news_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news" ADD CONSTRAINT "news_video_poster_id_media_id_fk" FOREIGN KEY ("video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "news_locales" ADD CONSTRAINT "news_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_version_links" ADD CONSTRAINT "_news_v_version_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_version_links_locales" ADD CONSTRAINT "_news_v_version_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v_version_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_version_video_headline" ADD CONSTRAINT "_news_v_version_video_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v_version_video_headline_locales" ADD CONSTRAINT "_news_v_version_video_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v_version_video_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_parent_id_news_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."news"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v" ADD CONSTRAINT "_news_v_version_video_poster_id_media_id_fk" FOREIGN KEY ("version_video_poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_news_v_locales" ADD CONSTRAINT "_news_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_news_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_strip" ADD CONSTRAINT "header_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_strip_locales" ADD CONSTRAINT "header_strip_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_strip"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_children" ADD CONSTRAINT "header_nav_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_children_locales" ADD CONSTRAINT "header_nav_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav_children"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav" ADD CONSTRAINT "header_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_nav_locales" ADD CONSTRAINT "header_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_nav"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_quick_links" ADD CONSTRAINT "header_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header_quick_links_locales" ADD CONSTRAINT "header_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header_quick_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_locales" ADD CONSTRAINT "header_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links" ADD CONSTRAINT "footer_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_links_locales" ADD CONSTRAINT "footer_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns" ADD CONSTRAINT "footer_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_columns_locales" ADD CONSTRAINT "footer_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_contact_address" ADD CONSTRAINT "footer_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_contact_address_locales" ADD CONSTRAINT "footer_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_contact_address"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal" ADD CONSTRAINT "footer_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_legal_locales" ADD CONSTRAINT "footer_legal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer_legal"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer" ADD CONSTRAINT "footer_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "footer_locales" ADD CONSTRAINT "footer_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "pages_blocks_hero_headline_locales_locale_parent_id_unique" ON "pages_blocks_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_headline_locales_parent_id_idx" ON "pages_blocks_hero_headline_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_hero_locales_locale_parent_id_unique" ON "pages_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_hero_locales_parent_id_idx" ON "pages_blocks_hero_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_next_up_locales_locale_parent_id_unique" ON "pages_blocks_next_up_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_next_up_locales_parent_id_idx" ON "pages_blocks_next_up_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_program_list_programs_tags_locales_locale_paren" ON "pages_blocks_program_list_programs_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_program_list_programs_tags_locales_parent_i_idx" ON "pages_blocks_program_list_programs_tags_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_program_list_programs_locales_locale_parent_id_" ON "pages_blocks_program_list_programs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_program_list_programs_locales_parent_id_idx" ON "pages_blocks_program_list_programs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_program_list_more_links_locales_locale_parent_i" ON "pages_blocks_program_list_more_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_program_list_more_links_locales_parent_id_idx" ON "pages_blocks_program_list_more_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_program_list_locales_locale_parent_id_unique" ON "pages_blocks_program_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_program_list_locales_parent_id_idx" ON "pages_blocks_program_list_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_card_grid_cards_title_locales_locale_parent_id_" ON "pages_blocks_card_grid_cards_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_title_locales_parent_id_idx" ON "pages_blocks_card_grid_cards_title_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_card_grid_cards_locales_locale_parent_id_unique" ON "pages_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_locales_parent_id_idx" ON "pages_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_card_grid_locales_locale_parent_id_unique" ON "pages_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_card_grid_locales_parent_id_idx" ON "pages_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_event_list_locales_locale_parent_id_unique" ON "pages_blocks_event_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_event_list_locales_parent_id_idx" ON "pages_blocks_event_list_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_statement_locales_locale_parent_id_unique" ON "pages_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_statement_locales_parent_id_idx" ON "pages_blocks_statement_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_stats_stats_locales_locale_parent_id_uni" ON "pages_blocks_impact_stats_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_stats_stats_locales_parent_id_idx" ON "pages_blocks_impact_stats_stats_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_impact_stats_locales_locale_parent_id_unique" ON "pages_blocks_impact_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_impact_stats_locales_parent_id_idx" ON "pages_blocks_impact_stats_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_media_split_locales_locale_parent_id_unique" ON "pages_blocks_media_split_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_media_split_locales_parent_id_idx" ON "pages_blocks_media_split_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_logo_wall_locales_locale_parent_id_unique" ON "pages_blocks_logo_wall_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_logo_wall_locales_parent_id_idx" ON "pages_blocks_logo_wall_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_audience_columns_columns_locales_locale_parent_" ON "pages_blocks_audience_columns_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_audience_columns_columns_locales_parent_id_idx" ON "pages_blocks_audience_columns_columns_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_audience_columns_locales_locale_parent_id_uniqu" ON "pages_blocks_audience_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_audience_columns_locales_parent_id_idx" ON "pages_blocks_audience_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "signup_sentence_interest_options_order_idx" ON "signup_sentence_interest_options" USING btree ("_order");
  CREATE INDEX "signup_sentence_interest_options_parent_id_idx" ON "signup_sentence_interest_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "signup_sentence_interest_options_locales_locale_parent_id_un" ON "signup_sentence_interest_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "signup_sentence_interest_options_locales_parent_id_idx" ON "signup_sentence_interest_options_locales" USING btree ("_parent_id");
  CREATE INDEX "signup_sentence_language_options_order_idx" ON "signup_sentence_language_options" USING btree ("_order");
  CREATE INDEX "signup_sentence_language_options_parent_id_idx" ON "signup_sentence_language_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "signup_sentence_language_options_locales_locale_parent_id_un" ON "signup_sentence_language_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "signup_sentence_language_options_locales_parent_id_idx" ON "signup_sentence_language_options_locales" USING btree ("_parent_id");
  CREATE INDEX "signup_order_idx" ON "signup" USING btree ("_order");
  CREATE INDEX "signup_parent_id_idx" ON "signup" USING btree ("_parent_id");
  CREATE INDEX "signup_path_idx" ON "signup" USING btree ("_path");
  CREATE INDEX "signup_sticker_idx" ON "signup" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "signup_locales_locale_parent_id_unique" ON "signup_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "signup_locales_parent_id_idx" ON "signup_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_locales_locale_parent_id_unique" ON "pages_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_locales_parent_id_idx" ON "pages_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_rels_order_idx" ON "pages_rels" USING btree ("order");
  CREATE INDEX "pages_rels_parent_idx" ON "pages_rels" USING btree ("parent_id");
  CREATE INDEX "pages_rels_path_idx" ON "pages_rels" USING btree ("path");
  CREATE INDEX "pages_rels_events_id_idx" ON "pages_rels" USING btree ("events_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_headline_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_hero_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_headline_locales_parent_id_idx" ON "_pages_v_blocks_hero_headline_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_hero_locales_parent_id_idx" ON "_pages_v_blocks_hero_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_next_up_locales_locale_parent_id_unique" ON "_pages_v_blocks_next_up_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_next_up_locales_parent_id_idx" ON "_pages_v_blocks_next_up_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_program_list_programs_tags_locales_locale_pa" ON "_pages_v_blocks_program_list_programs_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_programs_tags_locales_paren_idx" ON "_pages_v_blocks_program_list_programs_tags_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_program_list_programs_locales_locale_parent_" ON "_pages_v_blocks_program_list_programs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_programs_locales_parent_id_idx" ON "_pages_v_blocks_program_list_programs_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_program_list_more_links_locales_locale_paren" ON "_pages_v_blocks_program_list_more_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_more_links_locales_parent_i_idx" ON "_pages_v_blocks_program_list_more_links_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_program_list_locales_locale_parent_id_unique" ON "_pages_v_blocks_program_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_locales_parent_id_idx" ON "_pages_v_blocks_program_list_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_card_grid_cards_title_locales_locale_parent_" ON "_pages_v_blocks_card_grid_cards_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_title_locales_parent_id_idx" ON "_pages_v_blocks_card_grid_cards_title_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_card_grid_cards_locales_locale_parent_id_uni" ON "_pages_v_blocks_card_grid_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_locales_parent_id_idx" ON "_pages_v_blocks_card_grid_cards_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_card_grid_locales_locale_parent_id_unique" ON "_pages_v_blocks_card_grid_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_locales_parent_id_idx" ON "_pages_v_blocks_card_grid_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_event_list_locales_locale_parent_id_unique" ON "_pages_v_blocks_event_list_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_locales_parent_id_idx" ON "_pages_v_blocks_event_list_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_statement_locales_locale_parent_id_unique" ON "_pages_v_blocks_statement_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_statement_locales_parent_id_idx" ON "_pages_v_blocks_statement_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_stats_stats_locales_locale_parent_id_" ON "_pages_v_blocks_impact_stats_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stats_stats_locales_parent_id_idx" ON "_pages_v_blocks_impact_stats_stats_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_impact_stats_locales_locale_parent_id_unique" ON "_pages_v_blocks_impact_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_impact_stats_locales_parent_id_idx" ON "_pages_v_blocks_impact_stats_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_media_split_locales_locale_parent_id_unique" ON "_pages_v_blocks_media_split_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_media_split_locales_parent_id_idx" ON "_pages_v_blocks_media_split_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_logo_wall_locales_locale_parent_id_unique" ON "_pages_v_blocks_logo_wall_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_wall_locales_parent_id_idx" ON "_pages_v_blocks_logo_wall_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_audience_columns_columns_locales_locale_pare" ON "_pages_v_blocks_audience_columns_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_audience_columns_columns_locales_parent__idx" ON "_pages_v_blocks_audience_columns_columns_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_audience_columns_locales_locale_parent_id_un" ON "_pages_v_blocks_audience_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_audience_columns_locales_parent_id_idx" ON "_pages_v_blocks_audience_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "_signup_v_sentence_interest_options_order_idx" ON "_signup_v_sentence_interest_options" USING btree ("_order");
  CREATE INDEX "_signup_v_sentence_interest_options_parent_id_idx" ON "_signup_v_sentence_interest_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_signup_v_sentence_interest_options_locales_locale_parent_id" ON "_signup_v_sentence_interest_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_signup_v_sentence_interest_options_locales_parent_id_idx" ON "_signup_v_sentence_interest_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_signup_v_sentence_language_options_order_idx" ON "_signup_v_sentence_language_options" USING btree ("_order");
  CREATE INDEX "_signup_v_sentence_language_options_parent_id_idx" ON "_signup_v_sentence_language_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_signup_v_sentence_language_options_locales_locale_parent_id" ON "_signup_v_sentence_language_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_signup_v_sentence_language_options_locales_parent_id_idx" ON "_signup_v_sentence_language_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_signup_v_order_idx" ON "_signup_v" USING btree ("_order");
  CREATE INDEX "_signup_v_parent_id_idx" ON "_signup_v" USING btree ("_parent_id");
  CREATE INDEX "_signup_v_path_idx" ON "_signup_v" USING btree ("_path");
  CREATE INDEX "_signup_v_sticker_idx" ON "_signup_v" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "_signup_v_locales_locale_parent_id_unique" ON "_signup_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_signup_v_locales_parent_id_idx" ON "_signup_v_locales" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_locales_locale_parent_id_unique" ON "_pages_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_locales_parent_id_idx" ON "_pages_v_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_rels_order_idx" ON "_pages_v_rels" USING btree ("order");
  CREATE INDEX "_pages_v_rels_parent_idx" ON "_pages_v_rels" USING btree ("parent_id");
  CREATE INDEX "_pages_v_rels_path_idx" ON "_pages_v_rels" USING btree ("path");
  CREATE INDEX "_pages_v_rels_events_id_idx" ON "_pages_v_rels" USING btree ("events_id");
  CREATE INDEX "events_tags_order_idx" ON "events_tags" USING btree ("order");
  CREATE INDEX "events_tags_parent_idx" ON "events_tags" USING btree ("parent_id");
  CREATE INDEX "events_meta_order_idx" ON "events_meta" USING btree ("_order");
  CREATE INDEX "events_meta_parent_id_idx" ON "events_meta" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "events_meta_locales_locale_parent_id_unique" ON "events_meta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_meta_locales_parent_id_idx" ON "events_meta_locales" USING btree ("_parent_id");
  CREATE INDEX "events_facts_order_idx" ON "events_facts" USING btree ("_order");
  CREATE INDEX "events_facts_parent_id_idx" ON "events_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "events_facts_locales_locale_parent_id_unique" ON "events_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_facts_locales_parent_id_idx" ON "events_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "events_event_id_idx" ON "events" USING btree ("event_id");
  CREATE INDEX "events_image_idx" ON "events" USING btree ("image_id");
  CREATE INDEX "events_updated_at_idx" ON "events" USING btree ("updated_at");
  CREATE INDEX "events_created_at_idx" ON "events" USING btree ("created_at");
  CREATE INDEX "events__status_idx" ON "events" USING btree ("_status");
  CREATE UNIQUE INDEX "site_eventId_idx" ON "events" USING btree ("site","event_id");
  CREATE UNIQUE INDEX "events_locales_locale_parent_id_unique" ON "events_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "events_locales_parent_id_idx" ON "events_locales" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_tags_order_idx" ON "_events_v_version_tags" USING btree ("order");
  CREATE INDEX "_events_v_version_tags_parent_idx" ON "_events_v_version_tags" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_meta_order_idx" ON "_events_v_version_meta" USING btree ("_order");
  CREATE INDEX "_events_v_version_meta_parent_id_idx" ON "_events_v_version_meta" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_events_v_version_meta_locales_locale_parent_id_unique" ON "_events_v_version_meta_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_version_meta_locales_parent_id_idx" ON "_events_v_version_meta_locales" USING btree ("_parent_id");
  CREATE INDEX "_events_v_version_facts_order_idx" ON "_events_v_version_facts" USING btree ("_order");
  CREATE INDEX "_events_v_version_facts_parent_id_idx" ON "_events_v_version_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_events_v_version_facts_locales_locale_parent_id_unique" ON "_events_v_version_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_version_facts_locales_parent_id_idx" ON "_events_v_version_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_events_v_parent_idx" ON "_events_v" USING btree ("parent_id");
  CREATE INDEX "_events_v_version_version_event_id_idx" ON "_events_v" USING btree ("version_event_id");
  CREATE INDEX "_events_v_version_version_image_idx" ON "_events_v" USING btree ("version_image_id");
  CREATE INDEX "_events_v_version_version_updated_at_idx" ON "_events_v" USING btree ("version_updated_at");
  CREATE INDEX "_events_v_version_version_created_at_idx" ON "_events_v" USING btree ("version_created_at");
  CREATE INDEX "_events_v_version_version__status_idx" ON "_events_v" USING btree ("version__status");
  CREATE INDEX "_events_v_created_at_idx" ON "_events_v" USING btree ("created_at");
  CREATE INDEX "_events_v_updated_at_idx" ON "_events_v" USING btree ("updated_at");
  CREATE INDEX "_events_v_snapshot_idx" ON "_events_v" USING btree ("snapshot");
  CREATE INDEX "_events_v_published_locale_idx" ON "_events_v" USING btree ("published_locale");
  CREATE INDEX "_events_v_latest_idx" ON "_events_v" USING btree ("latest");
  CREATE INDEX "version_site_version_eventId_idx" ON "_events_v" USING btree ("version_site","version_event_id");
  CREATE UNIQUE INDEX "_events_v_locales_locale_parent_id_unique" ON "_events_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_events_v_locales_parent_id_idx" ON "_events_v_locales" USING btree ("_parent_id");
  CREATE INDEX "programs_tags_order_idx" ON "programs_tags" USING btree ("_order");
  CREATE INDEX "programs_tags_parent_id_idx" ON "programs_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "programs_tags_locales_locale_parent_id_unique" ON "programs_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "programs_tags_locales_parent_id_idx" ON "programs_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "programs_slug_idx" ON "programs" USING btree ("slug");
  CREATE INDEX "programs_image_idx" ON "programs" USING btree ("image_id");
  CREATE INDEX "programs_updated_at_idx" ON "programs" USING btree ("updated_at");
  CREATE INDEX "programs_created_at_idx" ON "programs" USING btree ("created_at");
  CREATE INDEX "programs__status_idx" ON "programs" USING btree ("_status");
  CREATE UNIQUE INDEX "site_slug_1_idx" ON "programs" USING btree ("site","slug");
  CREATE UNIQUE INDEX "programs_locales_locale_parent_id_unique" ON "programs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "programs_locales_parent_id_idx" ON "programs_locales" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_version_tags_order_idx" ON "_programs_v_version_tags" USING btree ("_order");
  CREATE INDEX "_programs_v_version_tags_parent_id_idx" ON "_programs_v_version_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_programs_v_version_tags_locales_locale_parent_id_unique" ON "_programs_v_version_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_programs_v_version_tags_locales_parent_id_idx" ON "_programs_v_version_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "_programs_v_parent_idx" ON "_programs_v" USING btree ("parent_id");
  CREATE INDEX "_programs_v_version_version_slug_idx" ON "_programs_v" USING btree ("version_slug");
  CREATE INDEX "_programs_v_version_version_image_idx" ON "_programs_v" USING btree ("version_image_id");
  CREATE INDEX "_programs_v_version_version_updated_at_idx" ON "_programs_v" USING btree ("version_updated_at");
  CREATE INDEX "_programs_v_version_version_created_at_idx" ON "_programs_v" USING btree ("version_created_at");
  CREATE INDEX "_programs_v_version_version__status_idx" ON "_programs_v" USING btree ("version__status");
  CREATE INDEX "_programs_v_created_at_idx" ON "_programs_v" USING btree ("created_at");
  CREATE INDEX "_programs_v_updated_at_idx" ON "_programs_v" USING btree ("updated_at");
  CREATE INDEX "_programs_v_snapshot_idx" ON "_programs_v" USING btree ("snapshot");
  CREATE INDEX "_programs_v_published_locale_idx" ON "_programs_v" USING btree ("published_locale");
  CREATE INDEX "_programs_v_latest_idx" ON "_programs_v" USING btree ("latest");
  CREATE INDEX "version_site_version_slug_1_idx" ON "_programs_v" USING btree ("version_site","version_slug");
  CREATE UNIQUE INDEX "_programs_v_locales_locale_parent_id_unique" ON "_programs_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_programs_v_locales_parent_id_idx" ON "_programs_v_locales" USING btree ("_parent_id");
  CREATE INDEX "news_links_order_idx" ON "news_links" USING btree ("_order");
  CREATE INDEX "news_links_parent_id_idx" ON "news_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "news_links_locales_locale_parent_id_unique" ON "news_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "news_links_locales_parent_id_idx" ON "news_links_locales" USING btree ("_parent_id");
  CREATE INDEX "news_video_headline_order_idx" ON "news_video_headline" USING btree ("_order");
  CREATE INDEX "news_video_headline_parent_id_idx" ON "news_video_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "news_video_headline_locales_locale_parent_id_unique" ON "news_video_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "news_video_headline_locales_parent_id_idx" ON "news_video_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "news_slug_idx" ON "news" USING btree ("slug");
  CREATE INDEX "news_image_idx" ON "news" USING btree ("image_id");
  CREATE INDEX "news_video_video_poster_idx" ON "news" USING btree ("video_poster_id");
  CREATE INDEX "news_updated_at_idx" ON "news" USING btree ("updated_at");
  CREATE INDEX "news_created_at_idx" ON "news" USING btree ("created_at");
  CREATE INDEX "news__status_idx" ON "news" USING btree ("_status");
  CREATE UNIQUE INDEX "site_slug_2_idx" ON "news" USING btree ("site","slug");
  CREATE UNIQUE INDEX "news_locales_locale_parent_id_unique" ON "news_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "news_locales_parent_id_idx" ON "news_locales" USING btree ("_parent_id");
  CREATE INDEX "_news_v_version_links_order_idx" ON "_news_v_version_links" USING btree ("_order");
  CREATE INDEX "_news_v_version_links_parent_id_idx" ON "_news_v_version_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_news_v_version_links_locales_locale_parent_id_unique" ON "_news_v_version_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_news_v_version_links_locales_parent_id_idx" ON "_news_v_version_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_news_v_version_video_headline_order_idx" ON "_news_v_version_video_headline" USING btree ("_order");
  CREATE INDEX "_news_v_version_video_headline_parent_id_idx" ON "_news_v_version_video_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_news_v_version_video_headline_locales_locale_parent_id_uniq" ON "_news_v_version_video_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_news_v_version_video_headline_locales_parent_id_idx" ON "_news_v_version_video_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_news_v_parent_idx" ON "_news_v" USING btree ("parent_id");
  CREATE INDEX "_news_v_version_version_slug_idx" ON "_news_v" USING btree ("version_slug");
  CREATE INDEX "_news_v_version_version_image_idx" ON "_news_v" USING btree ("version_image_id");
  CREATE INDEX "_news_v_version_video_version_video_poster_idx" ON "_news_v" USING btree ("version_video_poster_id");
  CREATE INDEX "_news_v_version_version_updated_at_idx" ON "_news_v" USING btree ("version_updated_at");
  CREATE INDEX "_news_v_version_version_created_at_idx" ON "_news_v" USING btree ("version_created_at");
  CREATE INDEX "_news_v_version_version__status_idx" ON "_news_v" USING btree ("version__status");
  CREATE INDEX "_news_v_created_at_idx" ON "_news_v" USING btree ("created_at");
  CREATE INDEX "_news_v_updated_at_idx" ON "_news_v" USING btree ("updated_at");
  CREATE INDEX "_news_v_snapshot_idx" ON "_news_v" USING btree ("snapshot");
  CREATE INDEX "_news_v_published_locale_idx" ON "_news_v" USING btree ("published_locale");
  CREATE INDEX "_news_v_latest_idx" ON "_news_v" USING btree ("latest");
  CREATE INDEX "version_site_version_slug_2_idx" ON "_news_v" USING btree ("version_site","version_slug");
  CREATE UNIQUE INDEX "_news_v_locales_locale_parent_id_unique" ON "_news_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_news_v_locales_parent_id_idx" ON "_news_v_locales" USING btree ("_parent_id");
  CREATE INDEX "header_strip_order_idx" ON "header_strip" USING btree ("_order");
  CREATE INDEX "header_strip_parent_id_idx" ON "header_strip" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_strip_locales_locale_parent_id_unique" ON "header_strip_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_strip_locales_parent_id_idx" ON "header_strip_locales" USING btree ("_parent_id");
  CREATE INDEX "header_nav_children_order_idx" ON "header_nav_children" USING btree ("_order");
  CREATE INDEX "header_nav_children_parent_id_idx" ON "header_nav_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_nav_children_locales_locale_parent_id_unique" ON "header_nav_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_nav_children_locales_parent_id_idx" ON "header_nav_children_locales" USING btree ("_parent_id");
  CREATE INDEX "header_nav_order_idx" ON "header_nav" USING btree ("_order");
  CREATE INDEX "header_nav_parent_id_idx" ON "header_nav" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_nav_locales_locale_parent_id_unique" ON "header_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_nav_locales_parent_id_idx" ON "header_nav_locales" USING btree ("_parent_id");
  CREATE INDEX "header_quick_links_order_idx" ON "header_quick_links" USING btree ("_order");
  CREATE INDEX "header_quick_links_parent_id_idx" ON "header_quick_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "header_quick_links_locales_locale_parent_id_unique" ON "header_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_quick_links_locales_parent_id_idx" ON "header_quick_links_locales" USING btree ("_parent_id");
  CREATE INDEX "header_logo_idx" ON "header" USING btree ("logo_id");
  CREATE UNIQUE INDEX "header_locales_locale_parent_id_unique" ON "header_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "header_locales_parent_id_idx" ON "header_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_links_order_idx" ON "footer_columns_links" USING btree ("_order");
  CREATE INDEX "footer_columns_links_parent_id_idx" ON "footer_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_links_locales_locale_parent_id_unique" ON "footer_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_links_locales_parent_id_idx" ON "footer_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_columns_order_idx" ON "footer_columns" USING btree ("_order");
  CREATE INDEX "footer_columns_parent_id_idx" ON "footer_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_columns_locales_locale_parent_id_unique" ON "footer_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_columns_locales_parent_id_idx" ON "footer_columns_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_contact_address_order_idx" ON "footer_contact_address" USING btree ("_order");
  CREATE INDEX "footer_contact_address_parent_id_idx" ON "footer_contact_address" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_contact_address_locales_locale_parent_id_unique" ON "footer_contact_address_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_contact_address_locales_parent_id_idx" ON "footer_contact_address_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_legal_order_idx" ON "footer_legal" USING btree ("_order");
  CREATE INDEX "footer_legal_parent_id_idx" ON "footer_legal" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "footer_legal_locales_locale_parent_id_unique" ON "footer_legal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_legal_locales_parent_id_idx" ON "footer_legal_locales" USING btree ("_parent_id");
  CREATE INDEX "footer_logo_idx" ON "footer" USING btree ("logo_id");
  CREATE UNIQUE INDEX "footer_locales_locale_parent_id_unique" ON "footer_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "footer_locales_parent_id_idx" ON "footer_locales" USING btree ("_parent_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_events_fk" FOREIGN KEY ("events_id") REFERENCES "public"."events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_programs_fk" FOREIGN KEY ("programs_id") REFERENCES "public"."programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_news_fk" FOREIGN KEY ("news_id") REFERENCES "public"."news"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "_pages_v_snapshot_idx" ON "_pages_v" USING btree ("snapshot");
  CREATE INDEX "_pages_v_published_locale_idx" ON "_pages_v" USING btree ("published_locale");
  CREATE INDEX "payload_locked_documents_rels_events_id_idx" ON "payload_locked_documents_rels" USING btree ("events_id");
  CREATE INDEX "payload_locked_documents_rels_programs_id_idx" ON "payload_locked_documents_rels" USING btree ("programs_id");
  CREATE INDEX "payload_locked_documents_rels_news_id_idx" ON "payload_locked_documents_rels" USING btree ("news_id");
  ALTER TABLE "pages_blocks_hero_headline" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "lede";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "form_label";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "form_placeholder";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "form_submit";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "form_helper";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "cta_label";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "cta_href";
  ALTER TABLE "pages_blocks_next_up" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_next_up" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_next_up" DROP COLUMN "cta_label";
  ALTER TABLE "pages_blocks_next_up" DROP COLUMN "cta_href";
  ALTER TABLE "pages_blocks_program_list_programs_tags" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_program_list_programs" DROP COLUMN "title";
  ALTER TABLE "pages_blocks_program_list_programs" DROP COLUMN "description";
  ALTER TABLE "pages_blocks_program_list_programs" DROP COLUMN "cta_label";
  ALTER TABLE "pages_blocks_program_list_programs" DROP COLUMN "cta_href";
  ALTER TABLE "pages_blocks_program_list_more_links" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_program_list_more_links" DROP COLUMN "href";
  ALTER TABLE "pages_blocks_program_list" DROP COLUMN "headline";
  ALTER TABLE "pages_blocks_program_list" DROP COLUMN "promise_title";
  ALTER TABLE "pages_blocks_program_list" DROP COLUMN "promise_note";
  ALTER TABLE "pages_blocks_program_list" DROP COLUMN "promise_body";
  ALTER TABLE "pages_blocks_program_list" DROP COLUMN "more_label";
  ALTER TABLE "pages_blocks_card_grid_cards_title" DROP COLUMN "line";
  ALTER TABLE "pages_blocks_card_grid_cards" DROP COLUMN "cta";
  ALTER TABLE "pages_blocks_card_grid_cards" DROP COLUMN "href";
  ALTER TABLE "pages_blocks_card_grid" DROP COLUMN "headline";
  ALTER TABLE "pages_blocks_card_grid" DROP COLUMN "lede";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "headline";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "note";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "filter_label";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "empty_text";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "empty_reset";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "calendar_label";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "calendar_href";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "headline";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "headline_highlight";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "body";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "link_label";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "link_href";
  ALTER TABLE "pages_blocks_impact_stats_stats" DROP COLUMN "value";
  ALTER TABLE "pages_blocks_impact_stats_stats" DROP COLUMN "text";
  ALTER TABLE "pages_blocks_impact_stats" DROP COLUMN "headline";
  ALTER TABLE "pages_blocks_impact_stats" DROP COLUMN "quote_label";
  ALTER TABLE "pages_blocks_impact_stats" DROP COLUMN "quote_text";
  ALTER TABLE "pages_blocks_impact_stats" DROP COLUMN "quote_attribution";
  ALTER TABLE "pages_blocks_impact_stats" DROP COLUMN "quote_link_label";
  ALTER TABLE "pages_blocks_impact_stats" DROP COLUMN "quote_link_href";
  ALTER TABLE "pages_blocks_media_split" DROP COLUMN "headline";
  ALTER TABLE "pages_blocks_media_split" DROP COLUMN "body";
  ALTER TABLE "pages_blocks_media_split" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_media_split" DROP COLUMN "play_label";
  ALTER TABLE "pages_blocks_media_split" DROP COLUMN "play_href";
  ALTER TABLE "pages_blocks_logo_wall" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_logo_wall" DROP COLUMN "aria_label";
  ALTER TABLE "pages_blocks_audience_columns_columns" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_audience_columns_columns" DROP COLUMN "title";
  ALTER TABLE "pages_blocks_audience_columns_columns" DROP COLUMN "body";
  ALTER TABLE "pages_blocks_audience_columns_columns" DROP COLUMN "cta_label";
  ALTER TABLE "pages_blocks_audience_columns_columns" DROP COLUMN "cta_href";
  ALTER TABLE "pages_blocks_audience_columns" DROP COLUMN "headline";
  ALTER TABLE "pages" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_hero_headline" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "lede";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "form_label";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "form_placeholder";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "form_submit";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "form_helper";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "cta_label";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "cta_href";
  ALTER TABLE "_pages_v_blocks_next_up" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_next_up" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_next_up" DROP COLUMN "cta_label";
  ALTER TABLE "_pages_v_blocks_next_up" DROP COLUMN "cta_href";
  ALTER TABLE "_pages_v_blocks_program_list_programs_tags" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_program_list_programs" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_program_list_programs" DROP COLUMN "description";
  ALTER TABLE "_pages_v_blocks_program_list_programs" DROP COLUMN "cta_label";
  ALTER TABLE "_pages_v_blocks_program_list_programs" DROP COLUMN "cta_href";
  ALTER TABLE "_pages_v_blocks_program_list_more_links" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_program_list_more_links" DROP COLUMN "href";
  ALTER TABLE "_pages_v_blocks_program_list" DROP COLUMN "headline";
  ALTER TABLE "_pages_v_blocks_program_list" DROP COLUMN "promise_title";
  ALTER TABLE "_pages_v_blocks_program_list" DROP COLUMN "promise_note";
  ALTER TABLE "_pages_v_blocks_program_list" DROP COLUMN "promise_body";
  ALTER TABLE "_pages_v_blocks_program_list" DROP COLUMN "more_label";
  ALTER TABLE "_pages_v_blocks_card_grid_cards_title" DROP COLUMN "line";
  ALTER TABLE "_pages_v_blocks_card_grid_cards" DROP COLUMN "cta";
  ALTER TABLE "_pages_v_blocks_card_grid_cards" DROP COLUMN "href";
  ALTER TABLE "_pages_v_blocks_card_grid" DROP COLUMN "headline";
  ALTER TABLE "_pages_v_blocks_card_grid" DROP COLUMN "lede";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "headline";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "note";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "filter_label";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "empty_text";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "empty_reset";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "calendar_label";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "calendar_href";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "headline";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "headline_highlight";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "body";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "link_label";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "link_href";
  ALTER TABLE "_pages_v_blocks_impact_stats_stats" DROP COLUMN "value";
  ALTER TABLE "_pages_v_blocks_impact_stats_stats" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_impact_stats" DROP COLUMN "headline";
  ALTER TABLE "_pages_v_blocks_impact_stats" DROP COLUMN "quote_label";
  ALTER TABLE "_pages_v_blocks_impact_stats" DROP COLUMN "quote_text";
  ALTER TABLE "_pages_v_blocks_impact_stats" DROP COLUMN "quote_attribution";
  ALTER TABLE "_pages_v_blocks_impact_stats" DROP COLUMN "quote_link_label";
  ALTER TABLE "_pages_v_blocks_impact_stats" DROP COLUMN "quote_link_href";
  ALTER TABLE "_pages_v_blocks_media_split" DROP COLUMN "headline";
  ALTER TABLE "_pages_v_blocks_media_split" DROP COLUMN "body";
  ALTER TABLE "_pages_v_blocks_media_split" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_media_split" DROP COLUMN "play_label";
  ALTER TABLE "_pages_v_blocks_media_split" DROP COLUMN "play_href";
  ALTER TABLE "_pages_v_blocks_logo_wall" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_logo_wall" DROP COLUMN "aria_label";
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" DROP COLUMN "title";
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" DROP COLUMN "body";
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" DROP COLUMN "cta_label";
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" DROP COLUMN "cta_href";
  ALTER TABLE "_pages_v_blocks_audience_columns" DROP COLUMN "headline";
  ALTER TABLE "_pages_v" DROP COLUMN "version_title";
  DROP TYPE "public"."enum_pages_blocks_event_list_events_tags";
  DROP TYPE "public"."enum__pages_v_blocks_event_list_events_tags";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_event_list_events_tags" AS ENUM('virtual', 'in-person', 'linkedin-live', 'open', 'invite-only');
  CREATE TYPE "public"."enum__pages_v_blocks_event_list_events_tags" AS ENUM('virtual', 'in-person', 'linkedin-live', 'open', 'invite-only');
  CREATE TABLE "pages_blocks_event_list_events_tags" (
  	"order" integer NOT NULL,
  	"parent_id" varchar NOT NULL,
  	"value" "enum_pages_blocks_event_list_events_tags",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_event_list_events_meta" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "pages_blocks_event_list_events_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar
  );
  
  CREATE TABLE "pages_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"event_id" varchar,
  	"title" varchar,
  	"description" varchar,
  	"starts_at" varchar,
  	"time_zone" varchar DEFAULT 'America/New_York',
  	"time_tbd" boolean,
  	"hide_after" varchar,
  	"date_label_eyebrow" varchar,
  	"date_label_value" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"signup_label" varchar,
  	"signup_href" varchar,
  	"hidden" varchar
  );
  
  CREATE TABLE "pages_blocks_signup_sentence_sentence_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"option" varchar
  );
  
  CREATE TABLE "pages_blocks_signup_sentence_sentence_language_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"option" varchar
  );
  
  CREATE TABLE "pages_blocks_signup_sentence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"aria_label" varchar,
  	"sentence_intro" varchar,
  	"sentence_name_label" varchar,
  	"sentence_name_placeholder" varchar,
  	"sentence_want" varchar,
  	"sentence_interest_label" varchar,
  	"sentence_place" varchar,
  	"sentence_city_label" varchar,
  	"sentence_city_placeholder" varchar,
  	"sentence_city_end" varchar,
  	"sentence_write" varchar,
  	"sentence_language_label" varchar,
  	"sentence_at" varchar,
  	"sentence_email_label" varchar,
  	"sentence_email_placeholder" varchar,
  	"sentence_end" varchar,
  	"submit" varchar,
  	"note" varchar,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_events_tags" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__pages_v_blocks_event_list_events_tags",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_events_meta" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"text" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_events_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"value" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_event_list_events" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"event_id" varchar,
  	"title" varchar,
  	"description" varchar,
  	"starts_at" varchar,
  	"time_zone" varchar DEFAULT 'America/New_York',
  	"time_tbd" boolean,
  	"hide_after" varchar,
  	"date_label_eyebrow" varchar,
  	"date_label_value" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"signup_label" varchar,
  	"signup_href" varchar,
  	"hidden" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_sentence_sentence_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"option" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_sentence_sentence_language_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"option" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_signup_sentence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"aria_label" varchar,
  	"sentence_intro" varchar,
  	"sentence_name_label" varchar,
  	"sentence_name_placeholder" varchar,
  	"sentence_want" varchar,
  	"sentence_interest_label" varchar,
  	"sentence_place" varchar,
  	"sentence_city_label" varchar,
  	"sentence_city_placeholder" varchar,
  	"sentence_city_end" varchar,
  	"sentence_write" varchar,
  	"sentence_language_label" varchar,
  	"sentence_at" varchar,
  	"sentence_email_label" varchar,
  	"sentence_email_placeholder" varchar,
  	"sentence_end" varchar,
  	"submit" varchar,
  	"note" varchar,
  	"sticker_id" integer,
  	"sticker_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  ALTER TABLE "pages_blocks_hero_headline_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_hero_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_next_up_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list_programs_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list_programs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list_more_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards_title_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_statement_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_impact_stats_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_impact_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_media_split_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_wall_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_audience_columns_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_audience_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "signup_sentence_interest_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "signup_sentence_interest_options_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "signup_sentence_language_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "signup_sentence_language_options_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "signup" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "signup_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero_headline_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_hero_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_next_up_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list_programs_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list_programs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list_more_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_title_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_statement_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_impact_stats_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_impact_stats_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_media_split_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_logo_wall_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_audience_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_signup_v_sentence_interest_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_signup_v_sentence_interest_options_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_signup_v_sentence_language_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_signup_v_sentence_language_options_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_signup_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_signup_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_meta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_meta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_facts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "events_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_meta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_meta_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_version_facts_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_events_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "programs_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "programs_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "programs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "programs_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_programs_v_version_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_programs_v_version_tags_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_programs_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_programs_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "news_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "news_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "news_video_headline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "news_video_headline_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "news" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "news_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v_version_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v_version_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v_version_video_headline" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v_version_video_headline_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_news_v_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_strip" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_strip_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_children" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_children_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_nav_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_quick_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_quick_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "header_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_links_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_columns_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_contact_address" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_contact_address_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_legal" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_legal_locales" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "footer_locales" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_hero_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_next_up_locales" CASCADE;
  DROP TABLE "pages_blocks_program_list_programs_tags_locales" CASCADE;
  DROP TABLE "pages_blocks_program_list_programs_locales" CASCADE;
  DROP TABLE "pages_blocks_program_list_more_links_locales" CASCADE;
  DROP TABLE "pages_blocks_program_list_locales" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards_title_locales" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_card_grid_locales" CASCADE;
  DROP TABLE "pages_blocks_event_list_locales" CASCADE;
  DROP TABLE "pages_blocks_statement_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_stats_stats_locales" CASCADE;
  DROP TABLE "pages_blocks_impact_stats_locales" CASCADE;
  DROP TABLE "pages_blocks_media_split_locales" CASCADE;
  DROP TABLE "pages_blocks_logo_wall_locales" CASCADE;
  DROP TABLE "pages_blocks_audience_columns_columns_locales" CASCADE;
  DROP TABLE "pages_blocks_audience_columns_locales" CASCADE;
  DROP TABLE "signup_sentence_interest_options" CASCADE;
  DROP TABLE "signup_sentence_interest_options_locales" CASCADE;
  DROP TABLE "signup_sentence_language_options" CASCADE;
  DROP TABLE "signup_sentence_language_options_locales" CASCADE;
  DROP TABLE "signup" CASCADE;
  DROP TABLE "signup_locales" CASCADE;
  DROP TABLE "pages_locales" CASCADE;
  DROP TABLE "pages_rels" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_next_up_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list_programs_tags_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list_programs_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list_more_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards_title_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_statement_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stats_stats_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_impact_stats_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_media_split_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_wall_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_audience_columns_columns_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_audience_columns_locales" CASCADE;
  DROP TABLE "_signup_v_sentence_interest_options" CASCADE;
  DROP TABLE "_signup_v_sentence_interest_options_locales" CASCADE;
  DROP TABLE "_signup_v_sentence_language_options" CASCADE;
  DROP TABLE "_signup_v_sentence_language_options_locales" CASCADE;
  DROP TABLE "_signup_v" CASCADE;
  DROP TABLE "_signup_v_locales" CASCADE;
  DROP TABLE "_pages_v_locales" CASCADE;
  DROP TABLE "_pages_v_rels" CASCADE;
  DROP TABLE "events_tags" CASCADE;
  DROP TABLE "events_meta" CASCADE;
  DROP TABLE "events_meta_locales" CASCADE;
  DROP TABLE "events_facts" CASCADE;
  DROP TABLE "events_facts_locales" CASCADE;
  DROP TABLE "events" CASCADE;
  DROP TABLE "events_locales" CASCADE;
  DROP TABLE "_events_v_version_tags" CASCADE;
  DROP TABLE "_events_v_version_meta" CASCADE;
  DROP TABLE "_events_v_version_meta_locales" CASCADE;
  DROP TABLE "_events_v_version_facts" CASCADE;
  DROP TABLE "_events_v_version_facts_locales" CASCADE;
  DROP TABLE "_events_v" CASCADE;
  DROP TABLE "_events_v_locales" CASCADE;
  DROP TABLE "programs_tags" CASCADE;
  DROP TABLE "programs_tags_locales" CASCADE;
  DROP TABLE "programs" CASCADE;
  DROP TABLE "programs_locales" CASCADE;
  DROP TABLE "_programs_v_version_tags" CASCADE;
  DROP TABLE "_programs_v_version_tags_locales" CASCADE;
  DROP TABLE "_programs_v" CASCADE;
  DROP TABLE "_programs_v_locales" CASCADE;
  DROP TABLE "news_links" CASCADE;
  DROP TABLE "news_links_locales" CASCADE;
  DROP TABLE "news_video_headline" CASCADE;
  DROP TABLE "news_video_headline_locales" CASCADE;
  DROP TABLE "news" CASCADE;
  DROP TABLE "news_locales" CASCADE;
  DROP TABLE "_news_v_version_links" CASCADE;
  DROP TABLE "_news_v_version_links_locales" CASCADE;
  DROP TABLE "_news_v_version_video_headline" CASCADE;
  DROP TABLE "_news_v_version_video_headline_locales" CASCADE;
  DROP TABLE "_news_v" CASCADE;
  DROP TABLE "_news_v_locales" CASCADE;
  DROP TABLE "header_strip" CASCADE;
  DROP TABLE "header_strip_locales" CASCADE;
  DROP TABLE "header_nav_children" CASCADE;
  DROP TABLE "header_nav_children_locales" CASCADE;
  DROP TABLE "header_nav" CASCADE;
  DROP TABLE "header_nav_locales" CASCADE;
  DROP TABLE "header_quick_links" CASCADE;
  DROP TABLE "header_quick_links_locales" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_locales" CASCADE;
  DROP TABLE "footer_columns_links" CASCADE;
  DROP TABLE "footer_columns_links_locales" CASCADE;
  DROP TABLE "footer_columns" CASCADE;
  DROP TABLE "footer_columns_locales" CASCADE;
  DROP TABLE "footer_contact_address" CASCADE;
  DROP TABLE "footer_contact_address_locales" CASCADE;
  DROP TABLE "footer_legal" CASCADE;
  DROP TABLE "footer_legal_locales" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_locales" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_events_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_programs_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_news_fk";
  
  DROP INDEX "_pages_v_snapshot_idx";
  DROP INDEX "_pages_v_published_locale_idx";
  DROP INDEX "payload_locked_documents_rels_events_id_idx";
  DROP INDEX "payload_locked_documents_rels_programs_id_idx";
  DROP INDEX "payload_locked_documents_rels_news_id_idx";
  ALTER TABLE "pages_blocks_hero_headline" ADD COLUMN "text" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "lede" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "form_label" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "form_placeholder" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "form_submit" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "form_helper" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "pages_blocks_next_up" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_next_up" ADD COLUMN "text" varchar;
  ALTER TABLE "pages_blocks_next_up" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "pages_blocks_next_up" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "pages_blocks_program_list_programs_tags" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_program_list_programs" ADD COLUMN "title" varchar;
  ALTER TABLE "pages_blocks_program_list_programs" ADD COLUMN "description" varchar;
  ALTER TABLE "pages_blocks_program_list_programs" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "pages_blocks_program_list_programs" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "pages_blocks_program_list_more_links" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_program_list_more_links" ADD COLUMN "href" varchar;
  ALTER TABLE "pages_blocks_program_list" ADD COLUMN "headline" varchar;
  ALTER TABLE "pages_blocks_program_list" ADD COLUMN "promise_title" varchar;
  ALTER TABLE "pages_blocks_program_list" ADD COLUMN "promise_note" varchar;
  ALTER TABLE "pages_blocks_program_list" ADD COLUMN "promise_body" varchar;
  ALTER TABLE "pages_blocks_program_list" ADD COLUMN "more_label" varchar;
  ALTER TABLE "pages_blocks_card_grid_cards_title" ADD COLUMN "line" varchar;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD COLUMN "cta" varchar;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD COLUMN "href" varchar;
  ALTER TABLE "pages_blocks_card_grid" ADD COLUMN "headline" varchar;
  ALTER TABLE "pages_blocks_card_grid" ADD COLUMN "lede" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "headline" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "note" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "filter_label" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "empty_reset" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "calendar_label" varchar;
  ALTER TABLE "pages_blocks_event_list" ADD COLUMN "calendar_href" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "headline" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "headline_highlight" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "body" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "link_label" varchar;
  ALTER TABLE "pages_blocks_statement" ADD COLUMN "link_href" varchar;
  ALTER TABLE "pages_blocks_impact_stats_stats" ADD COLUMN "value" varchar;
  ALTER TABLE "pages_blocks_impact_stats_stats" ADD COLUMN "text" varchar;
  ALTER TABLE "pages_blocks_impact_stats" ADD COLUMN "headline" varchar;
  ALTER TABLE "pages_blocks_impact_stats" ADD COLUMN "quote_label" varchar;
  ALTER TABLE "pages_blocks_impact_stats" ADD COLUMN "quote_text" varchar;
  ALTER TABLE "pages_blocks_impact_stats" ADD COLUMN "quote_attribution" varchar;
  ALTER TABLE "pages_blocks_impact_stats" ADD COLUMN "quote_link_label" varchar;
  ALTER TABLE "pages_blocks_impact_stats" ADD COLUMN "quote_link_href" varchar;
  ALTER TABLE "pages_blocks_media_split" ADD COLUMN "headline" varchar;
  ALTER TABLE "pages_blocks_media_split" ADD COLUMN "body" varchar;
  ALTER TABLE "pages_blocks_media_split" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_media_split" ADD COLUMN "play_label" varchar;
  ALTER TABLE "pages_blocks_media_split" ADD COLUMN "play_href" varchar;
  ALTER TABLE "pages_blocks_logo_wall" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_logo_wall" ADD COLUMN "aria_label" varchar;
  ALTER TABLE "pages_blocks_audience_columns_columns" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_audience_columns_columns" ADD COLUMN "title" varchar;
  ALTER TABLE "pages_blocks_audience_columns_columns" ADD COLUMN "body" varchar;
  ALTER TABLE "pages_blocks_audience_columns_columns" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "pages_blocks_audience_columns_columns" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "pages_blocks_audience_columns" ADD COLUMN "headline" varchar;
  ALTER TABLE "pages" ADD COLUMN "title" varchar;
  ALTER TABLE "_pages_v_blocks_hero_headline" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "lede" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "form_label" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "form_placeholder" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "form_submit" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "form_helper" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "_pages_v_blocks_next_up" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_next_up" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_blocks_next_up" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "_pages_v_blocks_next_up" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "_pages_v_blocks_program_list_programs_tags" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_program_list_programs" ADD COLUMN "title" varchar;
  ALTER TABLE "_pages_v_blocks_program_list_programs" ADD COLUMN "description" varchar;
  ALTER TABLE "_pages_v_blocks_program_list_programs" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "_pages_v_blocks_program_list_programs" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "_pages_v_blocks_program_list_more_links" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_program_list_more_links" ADD COLUMN "href" varchar;
  ALTER TABLE "_pages_v_blocks_program_list" ADD COLUMN "headline" varchar;
  ALTER TABLE "_pages_v_blocks_program_list" ADD COLUMN "promise_title" varchar;
  ALTER TABLE "_pages_v_blocks_program_list" ADD COLUMN "promise_note" varchar;
  ALTER TABLE "_pages_v_blocks_program_list" ADD COLUMN "promise_body" varchar;
  ALTER TABLE "_pages_v_blocks_program_list" ADD COLUMN "more_label" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_title" ADD COLUMN "line" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD COLUMN "cta" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD COLUMN "href" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD COLUMN "headline" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD COLUMN "lede" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "headline" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "note" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "filter_label" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "empty_text" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "empty_reset" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "calendar_label" varchar;
  ALTER TABLE "_pages_v_blocks_event_list" ADD COLUMN "calendar_href" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "headline" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "headline_highlight" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "body" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "link_label" varchar;
  ALTER TABLE "_pages_v_blocks_statement" ADD COLUMN "link_href" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats_stats" ADD COLUMN "value" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats_stats" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats" ADD COLUMN "headline" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats" ADD COLUMN "quote_label" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats" ADD COLUMN "quote_text" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats" ADD COLUMN "quote_attribution" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats" ADD COLUMN "quote_link_label" varchar;
  ALTER TABLE "_pages_v_blocks_impact_stats" ADD COLUMN "quote_link_href" varchar;
  ALTER TABLE "_pages_v_blocks_media_split" ADD COLUMN "headline" varchar;
  ALTER TABLE "_pages_v_blocks_media_split" ADD COLUMN "body" varchar;
  ALTER TABLE "_pages_v_blocks_media_split" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_media_split" ADD COLUMN "play_label" varchar;
  ALTER TABLE "_pages_v_blocks_media_split" ADD COLUMN "play_href" varchar;
  ALTER TABLE "_pages_v_blocks_logo_wall" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_logo_wall" ADD COLUMN "aria_label" varchar;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" ADD COLUMN "title" varchar;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" ADD COLUMN "body" varchar;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" ADD COLUMN "cta_label" varchar;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" ADD COLUMN "cta_href" varchar;
  ALTER TABLE "_pages_v_blocks_audience_columns" ADD COLUMN "headline" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_title" varchar;
  ALTER TABLE "pages_blocks_event_list_events_tags" ADD CONSTRAINT "pages_blocks_event_list_events_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events_meta" ADD CONSTRAINT "pages_blocks_event_list_events_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events_facts" ADD CONSTRAINT "pages_blocks_event_list_events_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events" ADD CONSTRAINT "pages_blocks_event_list_events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events" ADD CONSTRAINT "pages_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_interest_options" ADD CONSTRAINT "pages_blocks_signup_sentence_sentence_interest_opti_4ea2407a_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_language_options" ADD CONSTRAINT "pages_blocks_signup_sentence_sentence_language_opti_a286f54a_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence" ADD CONSTRAINT "pages_blocks_signup_sentence_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence" ADD CONSTRAINT "pages_blocks_signup_sentence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events_tags" ADD CONSTRAINT "_pages_v_blocks_event_list_events_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events_meta" ADD CONSTRAINT "_pages_v_blocks_event_list_events_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events_facts" ADD CONSTRAINT "_pages_v_blocks_event_list_events_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events" ADD CONSTRAINT "_pages_v_blocks_event_list_events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events" ADD CONSTRAINT "_pages_v_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_interest_options" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_sentence_interest_o_8e912d8e_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_language_options" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_sentence_language_o_45410886_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_event_list_events_tags_order_idx" ON "pages_blocks_event_list_events_tags" USING btree ("order");
  CREATE INDEX "pages_blocks_event_list_events_tags_parent_idx" ON "pages_blocks_event_list_events_tags" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_event_list_events_meta_order_idx" ON "pages_blocks_event_list_events_meta" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_events_meta_parent_id_idx" ON "pages_blocks_event_list_events_meta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_events_facts_order_idx" ON "pages_blocks_event_list_events_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_events_facts_parent_id_idx" ON "pages_blocks_event_list_events_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_events_order_idx" ON "pages_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_events_parent_id_idx" ON "pages_blocks_event_list_events" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_events_image_idx" ON "pages_blocks_event_list_events" USING btree ("image_id");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_interest_opt_12fcea04_idx" ON "pages_blocks_signup_sentence_sentence_interest_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_interest_opt_3ba72874_idx" ON "pages_blocks_signup_sentence_sentence_interest_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_language_opt_a2d2c514_idx" ON "pages_blocks_signup_sentence_sentence_language_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_language_opt_7d4e33c4_idx" ON "pages_blocks_signup_sentence_sentence_language_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_sentence_order_idx" ON "pages_blocks_signup_sentence" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_sentence_parent_id_idx" ON "pages_blocks_signup_sentence" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_sentence_path_idx" ON "pages_blocks_signup_sentence" USING btree ("_path");
  CREATE INDEX "pages_blocks_signup_sentence_sticker_idx" ON "pages_blocks_signup_sentence" USING btree ("sticker_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_tags_order_idx" ON "_pages_v_blocks_event_list_events_tags" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_event_list_events_tags_parent_idx" ON "_pages_v_blocks_event_list_events_tags" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_meta_order_idx" ON "_pages_v_blocks_event_list_events_meta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_events_meta_parent_id_idx" ON "_pages_v_blocks_event_list_events_meta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_facts_order_idx" ON "_pages_v_blocks_event_list_events_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_events_facts_parent_id_idx" ON "_pages_v_blocks_event_list_events_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_order_idx" ON "_pages_v_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_events_parent_id_idx" ON "_pages_v_blocks_event_list_events" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_image_idx" ON "_pages_v_blocks_event_list_events" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_interest__d2ddb8a0_idx" ON "_pages_v_blocks_signup_sentence_sentence_interest_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_interest__5e1ba4c0_idx" ON "_pages_v_blocks_signup_sentence_sentence_interest_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_language__ffb7efd8_idx" ON "_pages_v_blocks_signup_sentence_sentence_language_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_language__cae5b358_idx" ON "_pages_v_blocks_signup_sentence_sentence_language_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_sentence_order_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_sentence_parent_id_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_sentence_path_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sticker_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("sticker_id");
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_next_up" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_program_list" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_card_grid" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_event_list" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_statement" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_impact_stats" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_media_split" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_logo_wall" DROP COLUMN "anchor";
  ALTER TABLE "pages_blocks_audience_columns" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_next_up" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_program_list" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_card_grid" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_event_list" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_statement" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_impact_stats" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_media_split" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_logo_wall" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v_blocks_audience_columns" DROP COLUMN "anchor";
  ALTER TABLE "_pages_v" DROP COLUMN "snapshot";
  ALTER TABLE "_pages_v" DROP COLUMN "published_locale";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "events_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "programs_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "news_id";
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum__pages_v_published_locale";
  DROP TYPE "public"."enum_events_tags";
  DROP TYPE "public"."enum_events_site";
  DROP TYPE "public"."enum_events_flyer_tone";
  DROP TYPE "public"."enum_events_status";
  DROP TYPE "public"."enum__events_v_version_tags";
  DROP TYPE "public"."enum__events_v_version_site";
  DROP TYPE "public"."enum__events_v_version_flyer_tone";
  DROP TYPE "public"."enum__events_v_version_status";
  DROP TYPE "public"."enum__events_v_published_locale";
  DROP TYPE "public"."enum_programs_site";
  DROP TYPE "public"."enum_programs_status";
  DROP TYPE "public"."enum__programs_v_version_site";
  DROP TYPE "public"."enum__programs_v_version_status";
  DROP TYPE "public"."enum__programs_v_published_locale";
  DROP TYPE "public"."enum_news_site";
  DROP TYPE "public"."enum_news_status";
  DROP TYPE "public"."enum__news_v_version_site";
  DROP TYPE "public"."enum__news_v_version_status";
  DROP TYPE "public"."enum__news_v_published_locale";`)
}
