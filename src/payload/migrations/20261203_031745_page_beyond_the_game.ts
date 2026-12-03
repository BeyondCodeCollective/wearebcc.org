import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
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
  
  ALTER TABLE "pages" ADD COLUMN "nav_current" varchar;
  ALTER TABLE "_pages_v" ADD COLUMN "version_nav_current" varchar;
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
  CREATE INDEX "_pages_v_blocks_btg_apply_locales_parent_id_idx" ON "_pages_v_blocks_btg_apply_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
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
  ALTER TABLE "pages" DROP COLUMN "nav_current";
  ALTER TABLE "_pages_v" DROP COLUMN "version_nav_current";`)
}
