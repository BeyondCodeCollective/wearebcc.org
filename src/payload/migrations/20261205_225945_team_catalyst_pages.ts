import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "pages_blocks_team_page_founder_press" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page_founder_press_locales" (
  	"name" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page_leaders" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page_leaders_locales" (
  	"name" varchar,
  	"role" varchar,
  	"image" varchar,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page_council_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page_council_members_locales" (
  	"name" varchar,
  	"org" varchar,
  	"image" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page_mission_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page_mission_pillars_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_team_page" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_team_page_locales" (
  	"back" varchar,
  	"hero_label" varchar,
  	"hero_headline1" varchar,
  	"hero_headline2" varchar,
  	"hero_description" varchar,
  	"founder_label" varchar,
  	"founder_name" varchar,
  	"founder_role" varchar,
  	"founder_title" varchar,
  	"founder_image" varchar,
  	"founder_bio" varchar,
  	"founder_quote" varchar,
  	"founder_quote_attribution" varchar,
  	"founder_as_seen_on" varchar,
  	"ed_quote_quote" varchar,
  	"ed_quote_name" varchar,
  	"ed_quote_title" varchar,
  	"council_label" varchar,
  	"council_headline1" varchar,
  	"council_headline2" varchar,
  	"council_description" varchar,
  	"founder_quote_quote" varchar,
  	"founder_quote_name" varchar,
  	"founder_quote_title" varchar,
  	"mission_label" varchar,
  	"mission_headline1" varchar,
  	"mission_headline2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_stats_locales" (
  	"stat" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_program_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_program_cells_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_tracks_items_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_tracks_items_tags_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_tracks_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_tracks_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_workshops_cards_dates" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_workshops_cards_dates_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_workshops_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_workshops_cards_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"text" varchar,
  	"stat" varchar,
  	"stat_source" varchar,
  	"cta" varchar,
  	"href" varchar,
  	"facilitator_name" varchar,
  	"facilitator_role" varchar,
  	"facilitator_bio" varchar,
  	"facilitator_photo" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_verticals_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_verticals_items_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_stories_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_stories_items_locales" (
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_signup_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_signup_interest_options_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_employers_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_employers_cards_locales" (
  	"title1" varchar,
  	"title2" varchar,
  	"text" varchar,
  	"cta" varchar,
  	"prefill" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_catalyst_page" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_catalyst_page_locales" (
  	"hero_wordmark_top" varchar,
  	"hero_wordmark" varchar,
  	"hero_headline1" varchar,
  	"hero_headline2" varchar,
  	"hero_body" varchar,
  	"hero_cta_primary" varchar,
  	"hero_cta_secondary" varchar,
  	"gap_label" varchar,
  	"gap_headline1" varchar,
  	"gap_headline2" varchar,
  	"gap_body" varchar,
  	"gap_image_alt" varchar,
  	"gap_bridge" varchar,
  	"program_label" varchar,
  	"program_headline" varchar,
  	"tracks_label" varchar,
  	"tracks_headline" varchar,
  	"workshops_label" varchar,
  	"workshops_headline1" varchar,
  	"workshops_headline2" varchar,
  	"workshops_body" varchar,
  	"verticals_label" varchar,
  	"verticals_headline1" varchar,
  	"verticals_headline2" varchar,
  	"verticals_caption" varchar,
  	"stories_label" varchar,
  	"stories_headline1" varchar,
  	"stories_headline2" varchar,
  	"signup_label" varchar,
  	"signup_headline" varchar,
  	"signup_body" varchar,
  	"signup_first_name" varchar,
  	"signup_email" varchar,
  	"signup_zip" varchar,
  	"signup_interest_label" varchar,
  	"signup_submit" varchar,
  	"signup_success" varchar,
  	"signup_success_body" varchar,
  	"signup_error" varchar,
  	"why_label" varchar,
  	"why_quote" varchar,
  	"why_author" varchar,
  	"why_author_role" varchar,
  	"employers_label" varchar,
  	"employers_headline" varchar,
  	"employers_body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_founder_press" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_founder_press_locales" (
  	"name" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_leaders" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_leaders_locales" (
  	"name" varchar,
  	"role" varchar,
  	"image" varchar,
  	"bio" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_council_members" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_council_members_locales" (
  	"name" varchar,
  	"org" varchar,
  	"image" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_mission_pillars" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_mission_pillars_locales" (
  	"label" varchar,
  	"title" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_team_page" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_team_page_locales" (
  	"back" varchar,
  	"hero_label" varchar,
  	"hero_headline1" varchar,
  	"hero_headline2" varchar,
  	"hero_description" varchar,
  	"founder_label" varchar,
  	"founder_name" varchar,
  	"founder_role" varchar,
  	"founder_title" varchar,
  	"founder_image" varchar,
  	"founder_bio" varchar,
  	"founder_quote" varchar,
  	"founder_quote_attribution" varchar,
  	"founder_as_seen_on" varchar,
  	"ed_quote_quote" varchar,
  	"ed_quote_name" varchar,
  	"ed_quote_title" varchar,
  	"council_label" varchar,
  	"council_headline1" varchar,
  	"council_headline2" varchar,
  	"council_description" varchar,
  	"founder_quote_quote" varchar,
  	"founder_quote_name" varchar,
  	"founder_quote_title" varchar,
  	"mission_label" varchar,
  	"mission_headline1" varchar,
  	"mission_headline2" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_stats_locales" (
  	"stat" varchar,
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_program_cells" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_program_cells_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_tracks_items_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_tracks_items_tags_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_tracks_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_tracks_items_locales" (
  	"title" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_workshops_cards_dates" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_workshops_cards_dates_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_workshops_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_workshops_cards_locales" (
  	"badge" varchar,
  	"title" varchar,
  	"lead" varchar,
  	"text" varchar,
  	"stat" varchar,
  	"stat_source" varchar,
  	"cta" varchar,
  	"href" varchar,
  	"facilitator_name" varchar,
  	"facilitator_role" varchar,
  	"facilitator_bio" varchar,
  	"facilitator_photo" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_verticals_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_verticals_items_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_stories_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_stories_items_locales" (
  	"quote" varchar,
  	"name" varchar,
  	"role" varchar,
  	"image" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_signup_interest_options" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_signup_interest_options_locales" (
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_employers_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_employers_cards_locales" (
  	"title1" varchar,
  	"title2" varchar,
  	"text" varchar,
  	"cta" varchar,
  	"prefill" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_catalyst_page_locales" (
  	"hero_wordmark_top" varchar,
  	"hero_wordmark" varchar,
  	"hero_headline1" varchar,
  	"hero_headline2" varchar,
  	"hero_body" varchar,
  	"hero_cta_primary" varchar,
  	"hero_cta_secondary" varchar,
  	"gap_label" varchar,
  	"gap_headline1" varchar,
  	"gap_headline2" varchar,
  	"gap_body" varchar,
  	"gap_image_alt" varchar,
  	"gap_bridge" varchar,
  	"program_label" varchar,
  	"program_headline" varchar,
  	"tracks_label" varchar,
  	"tracks_headline" varchar,
  	"workshops_label" varchar,
  	"workshops_headline1" varchar,
  	"workshops_headline2" varchar,
  	"workshops_body" varchar,
  	"verticals_label" varchar,
  	"verticals_headline1" varchar,
  	"verticals_headline2" varchar,
  	"verticals_caption" varchar,
  	"stories_label" varchar,
  	"stories_headline1" varchar,
  	"stories_headline2" varchar,
  	"signup_label" varchar,
  	"signup_headline" varchar,
  	"signup_body" varchar,
  	"signup_first_name" varchar,
  	"signup_email" varchar,
  	"signup_zip" varchar,
  	"signup_interest_label" varchar,
  	"signup_submit" varchar,
  	"signup_success" varchar,
  	"signup_success_body" varchar,
  	"signup_error" varchar,
  	"why_label" varchar,
  	"why_quote" varchar,
  	"why_author" varchar,
  	"why_author_role" varchar,
  	"employers_label" varchar,
  	"employers_headline" varchar,
  	"employers_body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_team_page_founder_press" ADD CONSTRAINT "pages_blocks_team_page_founder_press_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_founder_press_locales" ADD CONSTRAINT "pages_blocks_team_page_founder_press_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page_founder_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_leaders" ADD CONSTRAINT "pages_blocks_team_page_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_leaders_locales" ADD CONSTRAINT "pages_blocks_team_page_leaders_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page_leaders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_council_members" ADD CONSTRAINT "pages_blocks_team_page_council_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_council_members_locales" ADD CONSTRAINT "pages_blocks_team_page_council_members_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page_council_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_mission_pillars" ADD CONSTRAINT "pages_blocks_team_page_mission_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_mission_pillars_locales" ADD CONSTRAINT "pages_blocks_team_page_mission_pillars_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page_mission_pillars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page" ADD CONSTRAINT "pages_blocks_team_page_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_team_page_locales" ADD CONSTRAINT "pages_blocks_team_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_stats" ADD CONSTRAINT "pages_blocks_catalyst_page_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_stats_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_program_cells" ADD CONSTRAINT "pages_blocks_catalyst_page_program_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_program_cells_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_program_cells_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_program_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_tracks_items_tags" ADD CONSTRAINT "pages_blocks_catalyst_page_tracks_items_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_tracks_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_tracks_items_tags_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_tracks_items_tags_locales_pare_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_tracks_items_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_tracks_items" ADD CONSTRAINT "pages_blocks_catalyst_page_tracks_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_tracks_items_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_tracks_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_tracks_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_workshops_cards_dates" ADD CONSTRAINT "pages_blocks_catalyst_page_workshops_cards_dates_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_workshops_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_workshops_cards_dates_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_workshops_cards_dates_locales__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_workshops_cards_dates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_workshops_cards" ADD CONSTRAINT "pages_blocks_catalyst_page_workshops_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_workshops_cards_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_workshops_cards_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_workshops_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_verticals_items" ADD CONSTRAINT "pages_blocks_catalyst_page_verticals_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_verticals_items_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_verticals_items_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_verticals_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_stories_items" ADD CONSTRAINT "pages_blocks_catalyst_page_stories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_stories_items_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_stories_items_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_stories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_signup_interest_options" ADD CONSTRAINT "pages_blocks_catalyst_page_signup_interest_options_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_signup_interest_options_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_signup_interest_options_locale_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_signup_interest_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_employers_cards" ADD CONSTRAINT "pages_blocks_catalyst_page_employers_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_employers_cards_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_employers_cards_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page_employers_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page" ADD CONSTRAINT "pages_blocks_catalyst_page_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_catalyst_page_locales" ADD CONSTRAINT "pages_blocks_catalyst_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_founder_press" ADD CONSTRAINT "_pages_v_blocks_team_page_founder_press_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_founder_press_locales" ADD CONSTRAINT "_pages_v_blocks_team_page_founder_press_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page_founder_press"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_leaders" ADD CONSTRAINT "_pages_v_blocks_team_page_leaders_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_leaders_locales" ADD CONSTRAINT "_pages_v_blocks_team_page_leaders_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page_leaders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_council_members" ADD CONSTRAINT "_pages_v_blocks_team_page_council_members_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_council_members_locales" ADD CONSTRAINT "_pages_v_blocks_team_page_council_members_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page_council_members"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_mission_pillars" ADD CONSTRAINT "_pages_v_blocks_team_page_mission_pillars_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_mission_pillars_locales" ADD CONSTRAINT "_pages_v_blocks_team_page_mission_pillars_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page_mission_pillars"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page" ADD CONSTRAINT "_pages_v_blocks_team_page_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_team_page_locales" ADD CONSTRAINT "_pages_v_blocks_team_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_team_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_stats" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_stats_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_program_cells" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_program_cells_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_program_cells_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_program_cells_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_program_cells"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_tracks_items_tags" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_tracks_items_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_tracks_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_tracks_items_tags_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_tracks_items_tags_locales_p_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_tracks_items_tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_tracks_items" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_tracks_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_tracks_items_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_tracks_items_locales_parent_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_tracks_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_workshops_cards_dates" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_workshops_cards_dates_f9a34d18_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_workshops_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_workshops_cards_dates_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_workshops_cards_dates_local_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_workshops_cards_dates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_workshops_cards" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_workshops_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_workshops_cards_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_workshops_cards_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_workshops_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_verticals_items" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_verticals_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_verticals_items_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_verticals_items_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_verticals_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_stories_items" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_stories_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_stories_items_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_stories_items_locales_paren_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_stories_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_signup_interest_options" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_signup_interest_optio_3fc9cb6e_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_signup_interest_options_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_signup_interest_options_loc_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_signup_interest_options"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_employers_cards" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_employers_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_employers_cards_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_employers_cards_locales_par_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page_employers_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_catalyst_page_locales" ADD CONSTRAINT "_pages_v_blocks_catalyst_page_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_catalyst_page"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_team_page_founder_press_order_idx" ON "pages_blocks_team_page_founder_press" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_page_founder_press_parent_id_idx" ON "pages_blocks_team_page_founder_press" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_team_page_founder_press_locales_locale_parent_i" ON "pages_blocks_team_page_founder_press_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_team_page_founder_press_locales_parent_id_idx" ON "pages_blocks_team_page_founder_press_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_page_leaders_order_idx" ON "pages_blocks_team_page_leaders" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_page_leaders_parent_id_idx" ON "pages_blocks_team_page_leaders" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_team_page_leaders_locales_locale_parent_id_uniq" ON "pages_blocks_team_page_leaders_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_team_page_leaders_locales_parent_id_idx" ON "pages_blocks_team_page_leaders_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_page_council_members_order_idx" ON "pages_blocks_team_page_council_members" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_page_council_members_parent_id_idx" ON "pages_blocks_team_page_council_members" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_team_page_council_members_locales_locale_parent" ON "pages_blocks_team_page_council_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_team_page_council_members_locales_parent_id_idx" ON "pages_blocks_team_page_council_members_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_page_mission_pillars_order_idx" ON "pages_blocks_team_page_mission_pillars" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_page_mission_pillars_parent_id_idx" ON "pages_blocks_team_page_mission_pillars" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_team_page_mission_pillars_locales_locale_parent" ON "pages_blocks_team_page_mission_pillars_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_team_page_mission_pillars_locales_parent_id_idx" ON "pages_blocks_team_page_mission_pillars_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_page_order_idx" ON "pages_blocks_team_page" USING btree ("_order");
  CREATE INDEX "pages_blocks_team_page_parent_id_idx" ON "pages_blocks_team_page" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_team_page_path_idx" ON "pages_blocks_team_page" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_team_page_locales_locale_parent_id_unique" ON "pages_blocks_team_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_team_page_locales_parent_id_idx" ON "pages_blocks_team_page_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_stats_order_idx" ON "pages_blocks_catalyst_page_stats" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_stats_parent_id_idx" ON "pages_blocks_catalyst_page_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_stats_locales_locale_parent_id_un" ON "pages_blocks_catalyst_page_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_stats_locales_parent_id_idx" ON "pages_blocks_catalyst_page_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_program_cells_order_idx" ON "pages_blocks_catalyst_page_program_cells" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_program_cells_parent_id_idx" ON "pages_blocks_catalyst_page_program_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_program_cells_locales_locale_pare" ON "pages_blocks_catalyst_page_program_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_program_cells_locales_parent__idx" ON "pages_blocks_catalyst_page_program_cells_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_tracks_items_tags_order_idx" ON "pages_blocks_catalyst_page_tracks_items_tags" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_tracks_items_tags_parent_id_idx" ON "pages_blocks_catalyst_page_tracks_items_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_tracks_items_tags_locales_locale_" ON "pages_blocks_catalyst_page_tracks_items_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_tracks_items_tags_locales_par_idx" ON "pages_blocks_catalyst_page_tracks_items_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_tracks_items_order_idx" ON "pages_blocks_catalyst_page_tracks_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_tracks_items_parent_id_idx" ON "pages_blocks_catalyst_page_tracks_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_tracks_items_locales_locale_paren" ON "pages_blocks_catalyst_page_tracks_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_tracks_items_locales_parent_i_idx" ON "pages_blocks_catalyst_page_tracks_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_workshops_cards_dates_order_idx" ON "pages_blocks_catalyst_page_workshops_cards_dates" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_workshops_cards_dates_parent_id_idx" ON "pages_blocks_catalyst_page_workshops_cards_dates" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_workshops_cards_dates_locales_loc" ON "pages_blocks_catalyst_page_workshops_cards_dates_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_workshops_cards_dates_locales_idx" ON "pages_blocks_catalyst_page_workshops_cards_dates_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_workshops_cards_order_idx" ON "pages_blocks_catalyst_page_workshops_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_workshops_cards_parent_id_idx" ON "pages_blocks_catalyst_page_workshops_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_workshops_cards_locales_locale_pa" ON "pages_blocks_catalyst_page_workshops_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_workshops_cards_locales_paren_idx" ON "pages_blocks_catalyst_page_workshops_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_verticals_items_order_idx" ON "pages_blocks_catalyst_page_verticals_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_verticals_items_parent_id_idx" ON "pages_blocks_catalyst_page_verticals_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_verticals_items_locales_locale_pa" ON "pages_blocks_catalyst_page_verticals_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_verticals_items_locales_paren_idx" ON "pages_blocks_catalyst_page_verticals_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_stories_items_order_idx" ON "pages_blocks_catalyst_page_stories_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_stories_items_parent_id_idx" ON "pages_blocks_catalyst_page_stories_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_stories_items_locales_locale_pare" ON "pages_blocks_catalyst_page_stories_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_stories_items_locales_parent__idx" ON "pages_blocks_catalyst_page_stories_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_signup_interest_options_order_idx" ON "pages_blocks_catalyst_page_signup_interest_options" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_signup_interest_options_ba9b406c_idx" ON "pages_blocks_catalyst_page_signup_interest_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_signup_interest_options_locales_l" ON "pages_blocks_catalyst_page_signup_interest_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_signup_interest_options_local_idx" ON "pages_blocks_catalyst_page_signup_interest_options_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_employers_cards_order_idx" ON "pages_blocks_catalyst_page_employers_cards" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_employers_cards_parent_id_idx" ON "pages_blocks_catalyst_page_employers_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_employers_cards_locales_locale_pa" ON "pages_blocks_catalyst_page_employers_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_employers_cards_locales_paren_idx" ON "pages_blocks_catalyst_page_employers_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_order_idx" ON "pages_blocks_catalyst_page" USING btree ("_order");
  CREATE INDEX "pages_blocks_catalyst_page_parent_id_idx" ON "pages_blocks_catalyst_page" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_path_idx" ON "pages_blocks_catalyst_page" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_catalyst_page_locales_locale_parent_id_unique" ON "pages_blocks_catalyst_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_catalyst_page_locales_parent_id_idx" ON "pages_blocks_catalyst_page_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_founder_press_order_idx" ON "_pages_v_blocks_team_page_founder_press" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_page_founder_press_parent_id_idx" ON "_pages_v_blocks_team_page_founder_press" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_team_page_founder_press_locales_locale_paren" ON "_pages_v_blocks_team_page_founder_press_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_founder_press_locales_parent_i_idx" ON "_pages_v_blocks_team_page_founder_press_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_leaders_order_idx" ON "_pages_v_blocks_team_page_leaders" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_page_leaders_parent_id_idx" ON "_pages_v_blocks_team_page_leaders" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_team_page_leaders_locales_locale_parent_id_u" ON "_pages_v_blocks_team_page_leaders_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_leaders_locales_parent_id_idx" ON "_pages_v_blocks_team_page_leaders_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_council_members_order_idx" ON "_pages_v_blocks_team_page_council_members" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_page_council_members_parent_id_idx" ON "_pages_v_blocks_team_page_council_members" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_team_page_council_members_locales_locale_par" ON "_pages_v_blocks_team_page_council_members_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_council_members_locales_parent_idx" ON "_pages_v_blocks_team_page_council_members_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_mission_pillars_order_idx" ON "_pages_v_blocks_team_page_mission_pillars" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_page_mission_pillars_parent_id_idx" ON "_pages_v_blocks_team_page_mission_pillars" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_team_page_mission_pillars_locales_locale_par" ON "_pages_v_blocks_team_page_mission_pillars_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_mission_pillars_locales_parent_idx" ON "_pages_v_blocks_team_page_mission_pillars_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_order_idx" ON "_pages_v_blocks_team_page" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_team_page_parent_id_idx" ON "_pages_v_blocks_team_page" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_path_idx" ON "_pages_v_blocks_team_page" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_team_page_locales_locale_parent_id_unique" ON "_pages_v_blocks_team_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_team_page_locales_parent_id_idx" ON "_pages_v_blocks_team_page_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_stats_order_idx" ON "_pages_v_blocks_catalyst_page_stats" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_stats_parent_id_idx" ON "_pages_v_blocks_catalyst_page_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_stats_locales_locale_parent_id" ON "_pages_v_blocks_catalyst_page_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_stats_locales_parent_id_idx" ON "_pages_v_blocks_catalyst_page_stats_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_program_cells_order_idx" ON "_pages_v_blocks_catalyst_page_program_cells" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_program_cells_parent_id_idx" ON "_pages_v_blocks_catalyst_page_program_cells" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_program_cells_locales_locale_p" ON "_pages_v_blocks_catalyst_page_program_cells_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_program_cells_locales_pare_idx" ON "_pages_v_blocks_catalyst_page_program_cells_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_tracks_items_tags_order_idx" ON "_pages_v_blocks_catalyst_page_tracks_items_tags" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_tracks_items_tags_parent_id_idx" ON "_pages_v_blocks_catalyst_page_tracks_items_tags" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_tracks_items_tags_locales_loca" ON "_pages_v_blocks_catalyst_page_tracks_items_tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_tracks_items_tags_locales__idx" ON "_pages_v_blocks_catalyst_page_tracks_items_tags_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_tracks_items_order_idx" ON "_pages_v_blocks_catalyst_page_tracks_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_tracks_items_parent_id_idx" ON "_pages_v_blocks_catalyst_page_tracks_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_tracks_items_locales_locale_pa" ON "_pages_v_blocks_catalyst_page_tracks_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_tracks_items_locales_paren_idx" ON "_pages_v_blocks_catalyst_page_tracks_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_dates_order_idx" ON "_pages_v_blocks_catalyst_page_workshops_cards_dates" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_date_e86608c6_idx" ON "_pages_v_blocks_catalyst_page_workshops_cards_dates" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_dates_locales_" ON "_pages_v_blocks_catalyst_page_workshops_cards_dates_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_dates_loca_idx" ON "_pages_v_blocks_catalyst_page_workshops_cards_dates_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_order_idx" ON "_pages_v_blocks_catalyst_page_workshops_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_parent_id_idx" ON "_pages_v_blocks_catalyst_page_workshops_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_locales_locale" ON "_pages_v_blocks_catalyst_page_workshops_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_workshops_cards_locales_pa_idx" ON "_pages_v_blocks_catalyst_page_workshops_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_verticals_items_order_idx" ON "_pages_v_blocks_catalyst_page_verticals_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_verticals_items_parent_id_idx" ON "_pages_v_blocks_catalyst_page_verticals_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_verticals_items_locales_locale" ON "_pages_v_blocks_catalyst_page_verticals_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_verticals_items_locales_pa_idx" ON "_pages_v_blocks_catalyst_page_verticals_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_stories_items_order_idx" ON "_pages_v_blocks_catalyst_page_stories_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_stories_items_parent_id_idx" ON "_pages_v_blocks_catalyst_page_stories_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_stories_items_locales_locale_p" ON "_pages_v_blocks_catalyst_page_stories_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_stories_items_locales_pare_idx" ON "_pages_v_blocks_catalyst_page_stories_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_signup_interest_options_order_idx" ON "_pages_v_blocks_catalyst_page_signup_interest_options" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_signup_interest_opti_7a3c9120_idx" ON "_pages_v_blocks_catalyst_page_signup_interest_options" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_signup_interest_options_locale" ON "_pages_v_blocks_catalyst_page_signup_interest_options_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_signup_interest_options_lo_idx" ON "_pages_v_blocks_catalyst_page_signup_interest_options_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_employers_cards_order_idx" ON "_pages_v_blocks_catalyst_page_employers_cards" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_employers_cards_parent_id_idx" ON "_pages_v_blocks_catalyst_page_employers_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_employers_cards_locales_locale" ON "_pages_v_blocks_catalyst_page_employers_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_employers_cards_locales_pa_idx" ON "_pages_v_blocks_catalyst_page_employers_cards_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_order_idx" ON "_pages_v_blocks_catalyst_page" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_catalyst_page_parent_id_idx" ON "_pages_v_blocks_catalyst_page" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_path_idx" ON "_pages_v_blocks_catalyst_page" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_catalyst_page_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_catalyst_page_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_catalyst_page_locales_parent_id_idx" ON "_pages_v_blocks_catalyst_page_locales" USING btree ("_parent_id");
  ALTER TABLE "media" DROP COLUMN "_objectkey";`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_team_page_founder_press" CASCADE;
  DROP TABLE "pages_blocks_team_page_founder_press_locales" CASCADE;
  DROP TABLE "pages_blocks_team_page_leaders" CASCADE;
  DROP TABLE "pages_blocks_team_page_leaders_locales" CASCADE;
  DROP TABLE "pages_blocks_team_page_council_members" CASCADE;
  DROP TABLE "pages_blocks_team_page_council_members_locales" CASCADE;
  DROP TABLE "pages_blocks_team_page_mission_pillars" CASCADE;
  DROP TABLE "pages_blocks_team_page_mission_pillars_locales" CASCADE;
  DROP TABLE "pages_blocks_team_page" CASCADE;
  DROP TABLE "pages_blocks_team_page_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_stats" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_stats_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_program_cells" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_program_cells_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_tracks_items_tags" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_tracks_items_tags_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_tracks_items" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_tracks_items_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_workshops_cards_dates" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_workshops_cards_dates_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_workshops_cards" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_workshops_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_verticals_items" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_verticals_items_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_stories_items" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_stories_items_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_signup_interest_options" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_signup_interest_options_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_employers_cards" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_employers_cards_locales" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page" CASCADE;
  DROP TABLE "pages_blocks_catalyst_page_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_founder_press" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_founder_press_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_leaders" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_leaders_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_council_members" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_council_members_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_mission_pillars" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_mission_pillars_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page" CASCADE;
  DROP TABLE "_pages_v_blocks_team_page_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_stats" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_stats_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_program_cells" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_program_cells_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_tracks_items_tags" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_tracks_items_tags_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_tracks_items" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_tracks_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_workshops_cards_dates" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_workshops_cards_dates_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_workshops_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_workshops_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_verticals_items" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_verticals_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_stories_items" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_stories_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_signup_interest_options" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_signup_interest_options_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_employers_cards" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_employers_cards_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page" CASCADE;
  DROP TABLE "_pages_v_blocks_catalyst_page_locales" CASCADE;
  ALTER TABLE "media" ADD COLUMN "_objectkey" varchar;`)
}
