import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_card_grid_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum_pages_blocks_event_list_events_tags" AS ENUM('virtual', 'in-person', 'linkedin-live', 'open', 'invite-only');
  CREATE TYPE "public"."enum_pages_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  CREATE TYPE "public"."enum__pages_v_blocks_event_list_events_tags" AS ENUM('virtual', 'in-person', 'linkedin-live', 'open', 'invite-only');
  CREATE TYPE "public"."enum__pages_v_version_site" AS ENUM('bcc', 'bgc');
  CREATE TYPE "public"."enum_media_brand" AS ENUM('bcc', 'bgc', 'shared');
  CREATE TABLE "pages_blocks_next_up" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"starts_at" varchar,
  	"time_zone" varchar DEFAULT 'America/New_York',
  	"time_tbd" boolean,
  	"hide_after" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_program_list_programs_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"hide_after" varchar
  );
  
  CREATE TABLE "pages_blocks_program_list_programs" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_program_list_more_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar
  );
  
  CREATE TABLE "pages_blocks_program_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"promise_body" varchar,
  	"more_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"line" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title_highlight" boolean,
  	"cta" varchar,
  	"href" varchar,
  	"surface" "enum_pages_blocks_card_grid_cards_surface",
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"lede" varchar,
  	"block_name" varchar
  );
  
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
  
  CREATE TABLE "pages_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"note" varchar,
  	"filter_label" varchar,
  	"empty_text" varchar,
  	"empty_reset" varchar,
  	"calendar_label" varchar,
  	"calendar_href" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"headline_highlight" varchar,
  	"label" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_media_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"body" varchar,
  	"label" varchar,
  	"play_label" varchar,
  	"play_href" varchar,
  	"poster_id" integer,
  	"poster_position" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_logo_wall_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric DEFAULT 44
  );
  
  CREATE TABLE "pages_blocks_logo_wall" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"aria_label" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_audience_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE "pages_blocks_audience_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"block_name" varchar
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
  
  CREATE TABLE "_pages_v_blocks_next_up" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"text" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"starts_at" varchar,
  	"time_zone" varchar DEFAULT 'America/New_York',
  	"time_tbd" boolean,
  	"hide_after" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_program_list_programs_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"hide_after" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_program_list_programs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_program_list_more_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"href" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_program_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"promise_title" varchar,
  	"promise_note" varchar,
  	"promise_body" varchar,
  	"more_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"line" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"title_highlight" boolean,
  	"cta" varchar,
  	"href" varchar,
  	"surface" "enum__pages_v_blocks_card_grid_cards_surface",
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_card_grid" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"lede" varchar,
  	"_uuid" varchar,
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
  
  CREATE TABLE "_pages_v_blocks_event_list" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"note" varchar,
  	"filter_label" varchar,
  	"empty_text" varchar,
  	"empty_reset" varchar,
  	"calendar_label" varchar,
  	"calendar_href" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_statement" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"headline_highlight" varchar,
  	"label" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_media_split" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"body" varchar,
  	"label" varchar,
  	"play_label" varchar,
  	"play_href" varchar,
  	"poster_id" integer,
  	"poster_position" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_wall_logos" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"max_height" numeric DEFAULT 44,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_logo_wall" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"aria_label" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_audience_columns_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar,
  	"title" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_audience_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"headline" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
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
  
  DROP INDEX "pages_slug_idx";
  ALTER TABLE "pages" ADD COLUMN "site" "enum_pages_site" DEFAULT 'bcc';
  ALTER TABLE "_pages_v" ADD COLUMN "version_site" "enum__pages_v_version_site" DEFAULT 'bcc';
  ALTER TABLE "media" ADD COLUMN "brand" "enum_media_brand" DEFAULT 'bcc' NOT NULL;
  ALTER TABLE "media" ADD COLUMN "source" varchar;
  ALTER TABLE "pages_blocks_next_up" ADD CONSTRAINT "pages_blocks_next_up_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_programs_tags" ADD CONSTRAINT "pages_blocks_program_list_programs_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_list_programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_programs" ADD CONSTRAINT "pages_blocks_program_list_programs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_programs" ADD CONSTRAINT "pages_blocks_program_list_programs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list_more_links" ADD CONSTRAINT "pages_blocks_program_list_more_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_program_list" ADD CONSTRAINT "pages_blocks_program_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards_title" ADD CONSTRAINT "pages_blocks_card_grid_cards_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD CONSTRAINT "pages_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid_cards" ADD CONSTRAINT "pages_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_card_grid" ADD CONSTRAINT "pages_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events_tags" ADD CONSTRAINT "pages_blocks_event_list_events_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."pages_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events_meta" ADD CONSTRAINT "pages_blocks_event_list_events_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events_facts" ADD CONSTRAINT "pages_blocks_event_list_events_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events" ADD CONSTRAINT "pages_blocks_event_list_events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list_events" ADD CONSTRAINT "pages_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_event_list" ADD CONSTRAINT "pages_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement" ADD CONSTRAINT "pages_blocks_statement_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_statement" ADD CONSTRAINT "pages_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_split" ADD CONSTRAINT "pages_blocks_media_split_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_media_split" ADD CONSTRAINT "pages_blocks_media_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_wall_logos" ADD CONSTRAINT "pages_blocks_logo_wall_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_wall_logos" ADD CONSTRAINT "pages_blocks_logo_wall_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_logo_wall"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_logo_wall" ADD CONSTRAINT "pages_blocks_logo_wall_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_audience_columns_columns" ADD CONSTRAINT "pages_blocks_audience_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_audience_columns_columns" ADD CONSTRAINT "pages_blocks_audience_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_audience_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_audience_columns" ADD CONSTRAINT "pages_blocks_audience_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_interest_options" ADD CONSTRAINT "pages_blocks_signup_sentence_sentence_interest_opti_4ea2407a_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_language_options" ADD CONSTRAINT "pages_blocks_signup_sentence_sentence_language_opti_a286f54a_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence" ADD CONSTRAINT "pages_blocks_signup_sentence_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_signup_sentence" ADD CONSTRAINT "pages_blocks_signup_sentence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_next_up" ADD CONSTRAINT "_pages_v_blocks_next_up_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_programs_tags" ADD CONSTRAINT "_pages_v_blocks_program_list_programs_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_list_programs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_programs" ADD CONSTRAINT "_pages_v_blocks_program_list_programs_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_programs" ADD CONSTRAINT "_pages_v_blocks_program_list_programs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list_more_links" ADD CONSTRAINT "_pages_v_blocks_program_list_more_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_program_list" ADD CONSTRAINT "_pages_v_blocks_program_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_title" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ADD CONSTRAINT "_pages_v_blocks_card_grid_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_card_grid"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_card_grid" ADD CONSTRAINT "_pages_v_blocks_card_grid_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events_tags" ADD CONSTRAINT "_pages_v_blocks_event_list_events_tags_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_pages_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events_meta" ADD CONSTRAINT "_pages_v_blocks_event_list_events_meta_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events_facts" ADD CONSTRAINT "_pages_v_blocks_event_list_events_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list_events"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events" ADD CONSTRAINT "_pages_v_blocks_event_list_events_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list_events" ADD CONSTRAINT "_pages_v_blocks_event_list_events_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_event_list"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_event_list" ADD CONSTRAINT "_pages_v_blocks_event_list_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement" ADD CONSTRAINT "_pages_v_blocks_statement_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_statement" ADD CONSTRAINT "_pages_v_blocks_statement_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_split" ADD CONSTRAINT "_pages_v_blocks_media_split_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_media_split" ADD CONSTRAINT "_pages_v_blocks_media_split_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_wall_logos" ADD CONSTRAINT "_pages_v_blocks_logo_wall_logos_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_wall_logos" ADD CONSTRAINT "_pages_v_blocks_logo_wall_logos_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_logo_wall"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_logo_wall" ADD CONSTRAINT "_pages_v_blocks_logo_wall_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" ADD CONSTRAINT "_pages_v_blocks_audience_columns_columns_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" ADD CONSTRAINT "_pages_v_blocks_audience_columns_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_audience_columns"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_audience_columns" ADD CONSTRAINT "_pages_v_blocks_audience_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_interest_options" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_sentence_interest_o_8e912d8e_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_language_options" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_sentence_language_o_45410886_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_signup_sentence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_sticker_id_media_id_fk" FOREIGN KEY ("sticker_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_signup_sentence" ADD CONSTRAINT "_pages_v_blocks_signup_sentence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_next_up_order_idx" ON "pages_blocks_next_up" USING btree ("_order");
  CREATE INDEX "pages_blocks_next_up_parent_id_idx" ON "pages_blocks_next_up" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_next_up_path_idx" ON "pages_blocks_next_up" USING btree ("_path");
  CREATE INDEX "pages_blocks_program_list_programs_tags_order_idx" ON "pages_blocks_program_list_programs_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_program_list_programs_tags_parent_id_idx" ON "pages_blocks_program_list_programs_tags" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_list_programs_order_idx" ON "pages_blocks_program_list_programs" USING btree ("_order");
  CREATE INDEX "pages_blocks_program_list_programs_parent_id_idx" ON "pages_blocks_program_list_programs" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_list_programs_image_idx" ON "pages_blocks_program_list_programs" USING btree ("image_id");
  CREATE INDEX "pages_blocks_program_list_more_links_order_idx" ON "pages_blocks_program_list_more_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_program_list_more_links_parent_id_idx" ON "pages_blocks_program_list_more_links" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_list_order_idx" ON "pages_blocks_program_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_program_list_parent_id_idx" ON "pages_blocks_program_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_program_list_path_idx" ON "pages_blocks_program_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_card_grid_cards_title_order_idx" ON "pages_blocks_card_grid_cards_title" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_cards_title_parent_id_idx" ON "pages_blocks_card_grid_cards_title" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_order_idx" ON "pages_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_cards_parent_id_idx" ON "pages_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_cards_image_idx" ON "pages_blocks_card_grid_cards" USING btree ("image_id");
  CREATE INDEX "pages_blocks_card_grid_order_idx" ON "pages_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "pages_blocks_card_grid_parent_id_idx" ON "pages_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_card_grid_path_idx" ON "pages_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "pages_blocks_event_list_events_tags_order_idx" ON "pages_blocks_event_list_events_tags" USING btree ("order");
  CREATE INDEX "pages_blocks_event_list_events_tags_parent_idx" ON "pages_blocks_event_list_events_tags" USING btree ("parent_id");
  CREATE INDEX "pages_blocks_event_list_events_meta_order_idx" ON "pages_blocks_event_list_events_meta" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_events_meta_parent_id_idx" ON "pages_blocks_event_list_events_meta" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_events_facts_order_idx" ON "pages_blocks_event_list_events_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_events_facts_parent_id_idx" ON "pages_blocks_event_list_events_facts" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_events_order_idx" ON "pages_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_events_parent_id_idx" ON "pages_blocks_event_list_events" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_events_image_idx" ON "pages_blocks_event_list_events" USING btree ("image_id");
  CREATE INDEX "pages_blocks_event_list_order_idx" ON "pages_blocks_event_list" USING btree ("_order");
  CREATE INDEX "pages_blocks_event_list_parent_id_idx" ON "pages_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_event_list_path_idx" ON "pages_blocks_event_list" USING btree ("_path");
  CREATE INDEX "pages_blocks_statement_order_idx" ON "pages_blocks_statement" USING btree ("_order");
  CREATE INDEX "pages_blocks_statement_parent_id_idx" ON "pages_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_statement_path_idx" ON "pages_blocks_statement" USING btree ("_path");
  CREATE INDEX "pages_blocks_statement_image_idx" ON "pages_blocks_statement" USING btree ("image_id");
  CREATE INDEX "pages_blocks_media_split_order_idx" ON "pages_blocks_media_split" USING btree ("_order");
  CREATE INDEX "pages_blocks_media_split_parent_id_idx" ON "pages_blocks_media_split" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_media_split_path_idx" ON "pages_blocks_media_split" USING btree ("_path");
  CREATE INDEX "pages_blocks_media_split_poster_idx" ON "pages_blocks_media_split" USING btree ("poster_id");
  CREATE INDEX "pages_blocks_logo_wall_logos_order_idx" ON "pages_blocks_logo_wall_logos" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_wall_logos_parent_id_idx" ON "pages_blocks_logo_wall_logos" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_wall_logos_logo_idx" ON "pages_blocks_logo_wall_logos" USING btree ("logo_id");
  CREATE INDEX "pages_blocks_logo_wall_order_idx" ON "pages_blocks_logo_wall" USING btree ("_order");
  CREATE INDEX "pages_blocks_logo_wall_parent_id_idx" ON "pages_blocks_logo_wall" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_logo_wall_path_idx" ON "pages_blocks_logo_wall" USING btree ("_path");
  CREATE INDEX "pages_blocks_audience_columns_columns_order_idx" ON "pages_blocks_audience_columns_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_audience_columns_columns_parent_id_idx" ON "pages_blocks_audience_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_audience_columns_columns_image_idx" ON "pages_blocks_audience_columns_columns" USING btree ("image_id");
  CREATE INDEX "pages_blocks_audience_columns_order_idx" ON "pages_blocks_audience_columns" USING btree ("_order");
  CREATE INDEX "pages_blocks_audience_columns_parent_id_idx" ON "pages_blocks_audience_columns" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_audience_columns_path_idx" ON "pages_blocks_audience_columns" USING btree ("_path");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_interest_opt_12fcea04_idx" ON "pages_blocks_signup_sentence_sentence_interest_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_interest_opt_3ba72874_idx" ON "pages_blocks_signup_sentence_sentence_interest_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_language_opt_a2d2c514_idx" ON "pages_blocks_signup_sentence_sentence_language_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_sentence_sentence_language_opt_7d4e33c4_idx" ON "pages_blocks_signup_sentence_sentence_language_options" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_sentence_order_idx" ON "pages_blocks_signup_sentence" USING btree ("_order");
  CREATE INDEX "pages_blocks_signup_sentence_parent_id_idx" ON "pages_blocks_signup_sentence" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_signup_sentence_path_idx" ON "pages_blocks_signup_sentence" USING btree ("_path");
  CREATE INDEX "pages_blocks_signup_sentence_sticker_idx" ON "pages_blocks_signup_sentence" USING btree ("sticker_id");
  CREATE INDEX "_pages_v_blocks_next_up_order_idx" ON "_pages_v_blocks_next_up" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_next_up_parent_id_idx" ON "_pages_v_blocks_next_up" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_next_up_path_idx" ON "_pages_v_blocks_next_up" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_program_list_programs_tags_order_idx" ON "_pages_v_blocks_program_list_programs_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_program_list_programs_tags_parent_id_idx" ON "_pages_v_blocks_program_list_programs_tags" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_programs_order_idx" ON "_pages_v_blocks_program_list_programs" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_program_list_programs_parent_id_idx" ON "_pages_v_blocks_program_list_programs" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_programs_image_idx" ON "_pages_v_blocks_program_list_programs" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_program_list_more_links_order_idx" ON "_pages_v_blocks_program_list_more_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_program_list_more_links_parent_id_idx" ON "_pages_v_blocks_program_list_more_links" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_order_idx" ON "_pages_v_blocks_program_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_program_list_parent_id_idx" ON "_pages_v_blocks_program_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_program_list_path_idx" ON "_pages_v_blocks_program_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_title_order_idx" ON "_pages_v_blocks_card_grid_cards_title" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_title_parent_id_idx" ON "_pages_v_blocks_card_grid_cards_title" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_order_idx" ON "_pages_v_blocks_card_grid_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_parent_id_idx" ON "_pages_v_blocks_card_grid_cards" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_cards_image_idx" ON "_pages_v_blocks_card_grid_cards" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_card_grid_order_idx" ON "_pages_v_blocks_card_grid" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_card_grid_parent_id_idx" ON "_pages_v_blocks_card_grid" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_card_grid_path_idx" ON "_pages_v_blocks_card_grid" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_event_list_events_tags_order_idx" ON "_pages_v_blocks_event_list_events_tags" USING btree ("order");
  CREATE INDEX "_pages_v_blocks_event_list_events_tags_parent_idx" ON "_pages_v_blocks_event_list_events_tags" USING btree ("parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_meta_order_idx" ON "_pages_v_blocks_event_list_events_meta" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_events_meta_parent_id_idx" ON "_pages_v_blocks_event_list_events_meta" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_facts_order_idx" ON "_pages_v_blocks_event_list_events_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_events_facts_parent_id_idx" ON "_pages_v_blocks_event_list_events_facts" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_order_idx" ON "_pages_v_blocks_event_list_events" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_events_parent_id_idx" ON "_pages_v_blocks_event_list_events" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_events_image_idx" ON "_pages_v_blocks_event_list_events" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_event_list_order_idx" ON "_pages_v_blocks_event_list" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_event_list_parent_id_idx" ON "_pages_v_blocks_event_list" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_event_list_path_idx" ON "_pages_v_blocks_event_list" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_statement_order_idx" ON "_pages_v_blocks_statement" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_statement_parent_id_idx" ON "_pages_v_blocks_statement" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_statement_path_idx" ON "_pages_v_blocks_statement" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_statement_image_idx" ON "_pages_v_blocks_statement" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_media_split_order_idx" ON "_pages_v_blocks_media_split" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_media_split_parent_id_idx" ON "_pages_v_blocks_media_split" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_media_split_path_idx" ON "_pages_v_blocks_media_split" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_media_split_poster_idx" ON "_pages_v_blocks_media_split" USING btree ("poster_id");
  CREATE INDEX "_pages_v_blocks_logo_wall_logos_order_idx" ON "_pages_v_blocks_logo_wall_logos" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_wall_logos_parent_id_idx" ON "_pages_v_blocks_logo_wall_logos" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_wall_logos_logo_idx" ON "_pages_v_blocks_logo_wall_logos" USING btree ("logo_id");
  CREATE INDEX "_pages_v_blocks_logo_wall_order_idx" ON "_pages_v_blocks_logo_wall" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_logo_wall_parent_id_idx" ON "_pages_v_blocks_logo_wall" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_logo_wall_path_idx" ON "_pages_v_blocks_logo_wall" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_audience_columns_columns_order_idx" ON "_pages_v_blocks_audience_columns_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_audience_columns_columns_parent_id_idx" ON "_pages_v_blocks_audience_columns_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_audience_columns_columns_image_idx" ON "_pages_v_blocks_audience_columns_columns" USING btree ("image_id");
  CREATE INDEX "_pages_v_blocks_audience_columns_order_idx" ON "_pages_v_blocks_audience_columns" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_audience_columns_parent_id_idx" ON "_pages_v_blocks_audience_columns" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_audience_columns_path_idx" ON "_pages_v_blocks_audience_columns" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_interest__d2ddb8a0_idx" ON "_pages_v_blocks_signup_sentence_sentence_interest_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_interest__5e1ba4c0_idx" ON "_pages_v_blocks_signup_sentence_sentence_interest_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_language__ffb7efd8_idx" ON "_pages_v_blocks_signup_sentence_sentence_language_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sentence_language__cae5b358_idx" ON "_pages_v_blocks_signup_sentence_sentence_language_options" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_sentence_order_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_signup_sentence_parent_id_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_signup_sentence_path_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_signup_sentence_sticker_idx" ON "_pages_v_blocks_signup_sentence" USING btree ("sticker_id");
  CREATE UNIQUE INDEX "site_slug_idx" ON "pages" USING btree ("site","slug");
  CREATE INDEX "version_site_version_slug_idx" ON "_pages_v" USING btree ("version_site","version_slug");
  CREATE INDEX "media_source_idx" ON "media" USING btree ("source");
  CREATE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_next_up" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list_programs_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list_programs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list_more_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_program_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards_title" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events_meta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_media_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_wall_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_logo_wall" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_audience_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_audience_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_interest_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_signup_sentence_sentence_language_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "pages_blocks_signup_sentence" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_next_up" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list_programs_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list_programs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list_more_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_program_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_title" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid_cards" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_card_grid" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events_tags" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events_meta" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events_facts" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list_events" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_event_list" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_statement" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_media_split" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_logo_wall_logos" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_logo_wall" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_audience_columns_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_audience_columns" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_interest_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_signup_sentence_sentence_language_options" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "_pages_v_blocks_signup_sentence" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "pages_blocks_next_up" CASCADE;
  DROP TABLE "pages_blocks_program_list_programs_tags" CASCADE;
  DROP TABLE "pages_blocks_program_list_programs" CASCADE;
  DROP TABLE "pages_blocks_program_list_more_links" CASCADE;
  DROP TABLE "pages_blocks_program_list" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards_title" CASCADE;
  DROP TABLE "pages_blocks_card_grid_cards" CASCADE;
  DROP TABLE "pages_blocks_card_grid" CASCADE;
  DROP TABLE "pages_blocks_event_list_events_tags" CASCADE;
  DROP TABLE "pages_blocks_event_list_events_meta" CASCADE;
  DROP TABLE "pages_blocks_event_list_events_facts" CASCADE;
  DROP TABLE "pages_blocks_event_list_events" CASCADE;
  DROP TABLE "pages_blocks_event_list" CASCADE;
  DROP TABLE "pages_blocks_statement" CASCADE;
  DROP TABLE "pages_blocks_media_split" CASCADE;
  DROP TABLE "pages_blocks_logo_wall_logos" CASCADE;
  DROP TABLE "pages_blocks_logo_wall" CASCADE;
  DROP TABLE "pages_blocks_audience_columns_columns" CASCADE;
  DROP TABLE "pages_blocks_audience_columns" CASCADE;
  DROP TABLE "pages_blocks_signup_sentence_sentence_interest_options" CASCADE;
  DROP TABLE "pages_blocks_signup_sentence_sentence_language_options" CASCADE;
  DROP TABLE "pages_blocks_signup_sentence" CASCADE;
  DROP TABLE "_pages_v_blocks_next_up" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list_programs_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list_programs" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list_more_links" CASCADE;
  DROP TABLE "_pages_v_blocks_program_list" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards_title" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_card_grid" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events_meta" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list_events" CASCADE;
  DROP TABLE "_pages_v_blocks_event_list" CASCADE;
  DROP TABLE "_pages_v_blocks_statement" CASCADE;
  DROP TABLE "_pages_v_blocks_media_split" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_wall_logos" CASCADE;
  DROP TABLE "_pages_v_blocks_logo_wall" CASCADE;
  DROP TABLE "_pages_v_blocks_audience_columns_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_audience_columns" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_sentence_sentence_interest_options" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_sentence_sentence_language_options" CASCADE;
  DROP TABLE "_pages_v_blocks_signup_sentence" CASCADE;
  DROP INDEX "site_slug_idx";
  DROP INDEX "version_site_version_slug_idx";
  DROP INDEX "media_source_idx";
  DROP INDEX "pages_slug_idx";
  CREATE UNIQUE INDEX "pages_slug_idx" ON "pages" USING btree ("slug");
  ALTER TABLE "pages" DROP COLUMN "site";
  ALTER TABLE "_pages_v" DROP COLUMN "version_site";
  ALTER TABLE "media" DROP COLUMN "brand";
  ALTER TABLE "media" DROP COLUMN "source";
  DROP TYPE "public"."enum_pages_blocks_card_grid_cards_surface";
  DROP TYPE "public"."enum_pages_blocks_event_list_events_tags";
  DROP TYPE "public"."enum_pages_site";
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_cards_surface";
  DROP TYPE "public"."enum__pages_v_blocks_event_list_events_tags";
  DROP TYPE "public"."enum__pages_v_version_site";
  DROP TYPE "public"."enum_media_brand";`)
}
