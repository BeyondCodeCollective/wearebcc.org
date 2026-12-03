import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_beyond_week_days_tone" AS ENUM('cobalt', 'paper', 'ink', 'lemon');
  CREATE TYPE "public"."enum__pages_v_blocks_beyond_week_days_tone" AS ENUM('cobalt', 'paper', 'ink', 'lemon');
  CREATE TABLE "pages_blocks_beyond_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_hero_breadcrumb_locales" (
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_hero_cover_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_hero_cover_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_hero_cover_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_hero_cover_facts_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_hero_locales" (
  	"current" varchar,
  	"cover_brand" varchar,
  	"cover_cohort" varchar,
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
  
  CREATE TABLE "pages_blocks_role_picker_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_role_picker_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_role_picker_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_role_picker_roles_locales" (
  	"key" varchar,
  	"label" varchar,
  	"problem" varchar,
  	"build" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_role_picker" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_role_picker_locales" (
  	"intro" varchar,
  	"group_label" varchar,
  	"problem_label" varchar,
  	"build_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_skills_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_skills_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_skills_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_skills_skills_locales" (
  	"name" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_skills_locales" (
  	"intro" varchar,
  	"center_label" varchar,
  	"loop_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_week_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_week_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_week_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"tone" "enum_pages_blocks_beyond_week_days_tone" DEFAULT 'paper'
  );
  
  CREATE TABLE "pages_blocks_beyond_week_days_locales" (
  	"day" varchar,
  	"card_title" varchar,
  	"card_note" varchar,
  	"off" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_week" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_week_locales" (
  	"intro" varchar,
  	"closing" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_why_locales" (
  	"headline" varchar,
  	"claim_before" varchar,
  	"claim_highlight" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"open" boolean
  );
  
  CREATE TABLE "pages_blocks_beyond_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_faq_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_join_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_join_body_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_join_aside_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_join_aside_lines_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_join_bring_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_join_bring_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_beyond_join" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_beyond_join_locales" (
  	"headline" varchar,
  	"aside_cta_label" varchar,
  	"aside_cta_href" varchar,
  	"bring_headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_hero_breadcrumb" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_hero_breadcrumb_locales" (
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_hero_cover_title" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_hero_cover_title_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_hero_cover_facts" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_hero_cover_facts_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_hero" (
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
  
  CREATE TABLE "_pages_v_blocks_beyond_hero_locales" (
  	"current" varchar,
  	"cover_brand" varchar,
  	"cover_cohort" varchar,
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
  
  CREATE TABLE "_pages_v_blocks_role_picker_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_role_picker_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_role_picker_roles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_role_picker_roles_locales" (
  	"key" varchar,
  	"label" varchar,
  	"problem" varchar,
  	"build" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_role_picker" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_role_picker_locales" (
  	"intro" varchar,
  	"group_label" varchar,
  	"problem_label" varchar,
  	"build_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_skills_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_skills_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_skills_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_skills_skills_locales" (
  	"name" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_skills" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_skills_locales" (
  	"intro" varchar,
  	"center_label" varchar,
  	"loop_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_week_headline" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_week_headline_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_week_days" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"tone" "enum__pages_v_blocks_beyond_week_days_tone" DEFAULT 'paper',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_week_days_locales" (
  	"day" varchar,
  	"card_title" varchar,
  	"card_note" varchar,
  	"off" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_week" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_week_locales" (
  	"intro" varchar,
  	"closing" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_why" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_why_locales" (
  	"headline" varchar,
  	"claim_before" varchar,
  	"claim_highlight" varchar,
  	"body" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_faq_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"open" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_faq_items_locales" (
  	"question" varchar,
  	"answer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_faq_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join_body" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join_body_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join_aside_lines" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join_aside_lines_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join_bring_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join_bring_items_locales" (
  	"title" varchar,
  	"body" varchar,
  	"link_label" varchar,
  	"link_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_beyond_join_locales" (
  	"headline" varchar,
  	"aside_cta_label" varchar,
  	"aside_cta_href" varchar,
  	"bring_headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_beyond_hero_breadcrumb" ADD CONSTRAINT "pages_blocks_beyond_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero_breadcrumb_locales" ADD CONSTRAINT "pages_blocks_beyond_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero_cover_title" ADD CONSTRAINT "pages_blocks_beyond_hero_cover_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero_cover_title_locales" ADD CONSTRAINT "pages_blocks_beyond_hero_cover_title_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_hero_cover_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero_cover_facts" ADD CONSTRAINT "pages_blocks_beyond_hero_cover_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero_cover_facts_locales" ADD CONSTRAINT "pages_blocks_beyond_hero_cover_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_hero_cover_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero" ADD CONSTRAINT "pages_blocks_beyond_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero" ADD CONSTRAINT "pages_blocks_beyond_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_hero_locales" ADD CONSTRAINT "pages_blocks_beyond_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_role_picker_headline" ADD CONSTRAINT "pages_blocks_role_picker_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_role_picker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_role_picker_headline_locales" ADD CONSTRAINT "pages_blocks_role_picker_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_role_picker_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_role_picker_roles" ADD CONSTRAINT "pages_blocks_role_picker_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_role_picker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_role_picker_roles_locales" ADD CONSTRAINT "pages_blocks_role_picker_roles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_role_picker_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_role_picker" ADD CONSTRAINT "pages_blocks_role_picker_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_role_picker_locales" ADD CONSTRAINT "pages_blocks_role_picker_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_role_picker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_skills_headline" ADD CONSTRAINT "pages_blocks_beyond_skills_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_skills_headline_locales" ADD CONSTRAINT "pages_blocks_beyond_skills_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_skills_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_skills_skills" ADD CONSTRAINT "pages_blocks_beyond_skills_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_skills_skills_locales" ADD CONSTRAINT "pages_blocks_beyond_skills_skills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_skills_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_skills" ADD CONSTRAINT "pages_blocks_beyond_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_skills_locales" ADD CONSTRAINT "pages_blocks_beyond_skills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_week_headline" ADD CONSTRAINT "pages_blocks_beyond_week_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_week_headline_locales" ADD CONSTRAINT "pages_blocks_beyond_week_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_week_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_week_days" ADD CONSTRAINT "pages_blocks_beyond_week_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_week_days_locales" ADD CONSTRAINT "pages_blocks_beyond_week_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_week_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_week" ADD CONSTRAINT "pages_blocks_beyond_week_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_week_locales" ADD CONSTRAINT "pages_blocks_beyond_week_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_why" ADD CONSTRAINT "pages_blocks_beyond_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_why_locales" ADD CONSTRAINT "pages_blocks_beyond_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_faq_items" ADD CONSTRAINT "pages_blocks_beyond_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_faq_items_locales" ADD CONSTRAINT "pages_blocks_beyond_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_faq" ADD CONSTRAINT "pages_blocks_beyond_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_faq_locales" ADD CONSTRAINT "pages_blocks_beyond_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join_body" ADD CONSTRAINT "pages_blocks_beyond_join_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join_body_locales" ADD CONSTRAINT "pages_blocks_beyond_join_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_join_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join_aside_lines" ADD CONSTRAINT "pages_blocks_beyond_join_aside_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join_aside_lines_locales" ADD CONSTRAINT "pages_blocks_beyond_join_aside_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_join_aside_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join_bring_items" ADD CONSTRAINT "pages_blocks_beyond_join_bring_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join_bring_items_locales" ADD CONSTRAINT "pages_blocks_beyond_join_bring_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_join_bring_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join" ADD CONSTRAINT "pages_blocks_beyond_join_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_beyond_join_locales" ADD CONSTRAINT "pages_blocks_beyond_join_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero_breadcrumb" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_breadcrumb_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero_breadcrumb_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_breadcrumb_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_hero_breadcrumb"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero_cover_title" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_cover_title_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero_cover_title_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_cover_title_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_hero_cover_title"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero_cover_facts" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_cover_facts_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero_cover_facts_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_cover_facts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_hero_cover_facts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_hero_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_hero"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_role_picker_headline" ADD CONSTRAINT "_pages_v_blocks_role_picker_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_role_picker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_role_picker_headline_locales" ADD CONSTRAINT "_pages_v_blocks_role_picker_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_role_picker_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_role_picker_roles" ADD CONSTRAINT "_pages_v_blocks_role_picker_roles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_role_picker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_role_picker_roles_locales" ADD CONSTRAINT "_pages_v_blocks_role_picker_roles_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_role_picker_roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_role_picker" ADD CONSTRAINT "_pages_v_blocks_role_picker_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_role_picker_locales" ADD CONSTRAINT "_pages_v_blocks_role_picker_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_role_picker"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_skills_headline" ADD CONSTRAINT "_pages_v_blocks_beyond_skills_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_skills_headline_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_skills_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_skills_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_skills_skills" ADD CONSTRAINT "_pages_v_blocks_beyond_skills_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_skills_skills_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_skills_skills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_skills_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_skills" ADD CONSTRAINT "_pages_v_blocks_beyond_skills_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_skills_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_skills_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_week_headline" ADD CONSTRAINT "_pages_v_blocks_beyond_week_headline_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_week_headline_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_week_headline_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_week_headline"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_week_days" ADD CONSTRAINT "_pages_v_blocks_beyond_week_days_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_week_days_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_week_days_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_week_days"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_week" ADD CONSTRAINT "_pages_v_blocks_beyond_week_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_week_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_week_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_week"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_why" ADD CONSTRAINT "_pages_v_blocks_beyond_why_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_why_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_why_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_why"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_faq_items" ADD CONSTRAINT "_pages_v_blocks_beyond_faq_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_faq_items_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_faq_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_faq_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_faq" ADD CONSTRAINT "_pages_v_blocks_beyond_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_faq_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join_body" ADD CONSTRAINT "_pages_v_blocks_beyond_join_body_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join_body_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_join_body_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_join_body"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join_aside_lines" ADD CONSTRAINT "_pages_v_blocks_beyond_join_aside_lines_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join_aside_lines_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_join_aside_lines_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_join_aside_lines"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join_bring_items" ADD CONSTRAINT "_pages_v_blocks_beyond_join_bring_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join_bring_items_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_join_bring_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_join_bring_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join" ADD CONSTRAINT "_pages_v_blocks_beyond_join_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_beyond_join_locales" ADD CONSTRAINT "_pages_v_blocks_beyond_join_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_beyond_join"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_beyond_hero_breadcrumb_order_idx" ON "pages_blocks_beyond_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_hero_breadcrumb_parent_id_idx" ON "pages_blocks_beyond_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_hero_breadcrumb_locales_locale_parent_id" ON "pages_blocks_beyond_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_breadcrumb_locales_parent_id_idx" ON "pages_blocks_beyond_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_cover_title_order_idx" ON "pages_blocks_beyond_hero_cover_title" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_hero_cover_title_parent_id_idx" ON "pages_blocks_beyond_hero_cover_title" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_hero_cover_title_locales_locale_parent_i" ON "pages_blocks_beyond_hero_cover_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_cover_title_locales_parent_id_idx" ON "pages_blocks_beyond_hero_cover_title_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_cover_facts_order_idx" ON "pages_blocks_beyond_hero_cover_facts" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_hero_cover_facts_parent_id_idx" ON "pages_blocks_beyond_hero_cover_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_hero_cover_facts_locales_locale_parent_i" ON "pages_blocks_beyond_hero_cover_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_cover_facts_locales_parent_id_idx" ON "pages_blocks_beyond_hero_cover_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_order_idx" ON "pages_blocks_beyond_hero" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_hero_parent_id_idx" ON "pages_blocks_beyond_hero" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_path_idx" ON "pages_blocks_beyond_hero" USING btree ("_path");
  CREATE INDEX "pages_blocks_beyond_hero_image_idx" ON "pages_blocks_beyond_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_hero_locales_locale_parent_id_unique" ON "pages_blocks_beyond_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_hero_locales_parent_id_idx" ON "pages_blocks_beyond_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_role_picker_headline_order_idx" ON "pages_blocks_role_picker_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_role_picker_headline_parent_id_idx" ON "pages_blocks_role_picker_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_role_picker_headline_locales_locale_parent_id_u" ON "pages_blocks_role_picker_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_role_picker_headline_locales_parent_id_idx" ON "pages_blocks_role_picker_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_role_picker_roles_order_idx" ON "pages_blocks_role_picker_roles" USING btree ("_order");
  CREATE INDEX "pages_blocks_role_picker_roles_parent_id_idx" ON "pages_blocks_role_picker_roles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_role_picker_roles_locales_locale_parent_id_uniq" ON "pages_blocks_role_picker_roles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_role_picker_roles_locales_parent_id_idx" ON "pages_blocks_role_picker_roles_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_role_picker_order_idx" ON "pages_blocks_role_picker" USING btree ("_order");
  CREATE INDEX "pages_blocks_role_picker_parent_id_idx" ON "pages_blocks_role_picker" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_role_picker_path_idx" ON "pages_blocks_role_picker" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_role_picker_locales_locale_parent_id_unique" ON "pages_blocks_role_picker_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_role_picker_locales_parent_id_idx" ON "pages_blocks_role_picker_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_skills_headline_order_idx" ON "pages_blocks_beyond_skills_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_skills_headline_parent_id_idx" ON "pages_blocks_beyond_skills_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_skills_headline_locales_locale_parent_id" ON "pages_blocks_beyond_skills_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_skills_headline_locales_parent_id_idx" ON "pages_blocks_beyond_skills_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_skills_skills_order_idx" ON "pages_blocks_beyond_skills_skills" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_skills_skills_parent_id_idx" ON "pages_blocks_beyond_skills_skills" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_skills_skills_locales_locale_parent_id_u" ON "pages_blocks_beyond_skills_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_skills_skills_locales_parent_id_idx" ON "pages_blocks_beyond_skills_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_skills_order_idx" ON "pages_blocks_beyond_skills" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_skills_parent_id_idx" ON "pages_blocks_beyond_skills" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_skills_path_idx" ON "pages_blocks_beyond_skills" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_skills_locales_locale_parent_id_unique" ON "pages_blocks_beyond_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_skills_locales_parent_id_idx" ON "pages_blocks_beyond_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_week_headline_order_idx" ON "pages_blocks_beyond_week_headline" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_week_headline_parent_id_idx" ON "pages_blocks_beyond_week_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_week_headline_locales_locale_parent_id_u" ON "pages_blocks_beyond_week_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_week_headline_locales_parent_id_idx" ON "pages_blocks_beyond_week_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_week_days_order_idx" ON "pages_blocks_beyond_week_days" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_week_days_parent_id_idx" ON "pages_blocks_beyond_week_days" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_week_days_locales_locale_parent_id_uniqu" ON "pages_blocks_beyond_week_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_week_days_locales_parent_id_idx" ON "pages_blocks_beyond_week_days_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_week_order_idx" ON "pages_blocks_beyond_week" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_week_parent_id_idx" ON "pages_blocks_beyond_week" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_week_path_idx" ON "pages_blocks_beyond_week" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_week_locales_locale_parent_id_unique" ON "pages_blocks_beyond_week_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_week_locales_parent_id_idx" ON "pages_blocks_beyond_week_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_why_order_idx" ON "pages_blocks_beyond_why" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_why_parent_id_idx" ON "pages_blocks_beyond_why" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_why_path_idx" ON "pages_blocks_beyond_why" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_why_locales_locale_parent_id_unique" ON "pages_blocks_beyond_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_why_locales_parent_id_idx" ON "pages_blocks_beyond_why_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_faq_items_order_idx" ON "pages_blocks_beyond_faq_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_faq_items_parent_id_idx" ON "pages_blocks_beyond_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_faq_items_locales_locale_parent_id_uniqu" ON "pages_blocks_beyond_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_faq_items_locales_parent_id_idx" ON "pages_blocks_beyond_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_faq_order_idx" ON "pages_blocks_beyond_faq" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_faq_parent_id_idx" ON "pages_blocks_beyond_faq" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_faq_path_idx" ON "pages_blocks_beyond_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_faq_locales_locale_parent_id_unique" ON "pages_blocks_beyond_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_faq_locales_parent_id_idx" ON "pages_blocks_beyond_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_body_order_idx" ON "pages_blocks_beyond_join_body" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_join_body_parent_id_idx" ON "pages_blocks_beyond_join_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_join_body_locales_locale_parent_id_uniqu" ON "pages_blocks_beyond_join_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_body_locales_parent_id_idx" ON "pages_blocks_beyond_join_body_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_aside_lines_order_idx" ON "pages_blocks_beyond_join_aside_lines" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_join_aside_lines_parent_id_idx" ON "pages_blocks_beyond_join_aside_lines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_join_aside_lines_locales_locale_parent_i" ON "pages_blocks_beyond_join_aside_lines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_aside_lines_locales_parent_id_idx" ON "pages_blocks_beyond_join_aside_lines_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_bring_items_order_idx" ON "pages_blocks_beyond_join_bring_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_join_bring_items_parent_id_idx" ON "pages_blocks_beyond_join_bring_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_beyond_join_bring_items_locales_locale_parent_i" ON "pages_blocks_beyond_join_bring_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_bring_items_locales_parent_id_idx" ON "pages_blocks_beyond_join_bring_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_order_idx" ON "pages_blocks_beyond_join" USING btree ("_order");
  CREATE INDEX "pages_blocks_beyond_join_parent_id_idx" ON "pages_blocks_beyond_join" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_path_idx" ON "pages_blocks_beyond_join" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_beyond_join_locales_locale_parent_id_unique" ON "pages_blocks_beyond_join_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_beyond_join_locales_parent_id_idx" ON "pages_blocks_beyond_join_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_breadcrumb_order_idx" ON "_pages_v_blocks_beyond_hero_breadcrumb" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_hero_breadcrumb_parent_id_idx" ON "_pages_v_blocks_beyond_hero_breadcrumb" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_hero_breadcrumb_locales_locale_parent" ON "_pages_v_blocks_beyond_hero_breadcrumb_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_breadcrumb_locales_parent_id_idx" ON "_pages_v_blocks_beyond_hero_breadcrumb_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_cover_title_order_idx" ON "_pages_v_blocks_beyond_hero_cover_title" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_hero_cover_title_parent_id_idx" ON "_pages_v_blocks_beyond_hero_cover_title" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_hero_cover_title_locales_locale_paren" ON "_pages_v_blocks_beyond_hero_cover_title_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_cover_title_locales_parent_i_idx" ON "_pages_v_blocks_beyond_hero_cover_title_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_cover_facts_order_idx" ON "_pages_v_blocks_beyond_hero_cover_facts" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_hero_cover_facts_parent_id_idx" ON "_pages_v_blocks_beyond_hero_cover_facts" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_hero_cover_facts_locales_locale_paren" ON "_pages_v_blocks_beyond_hero_cover_facts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_cover_facts_locales_parent_i_idx" ON "_pages_v_blocks_beyond_hero_cover_facts_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_order_idx" ON "_pages_v_blocks_beyond_hero" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_hero_parent_id_idx" ON "_pages_v_blocks_beyond_hero" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_path_idx" ON "_pages_v_blocks_beyond_hero" USING btree ("_path");
  CREATE INDEX "_pages_v_blocks_beyond_hero_image_idx" ON "_pages_v_blocks_beyond_hero" USING btree ("image_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_beyond_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_hero_locales_parent_id_idx" ON "_pages_v_blocks_beyond_hero_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_role_picker_headline_order_idx" ON "_pages_v_blocks_role_picker_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_role_picker_headline_parent_id_idx" ON "_pages_v_blocks_role_picker_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_role_picker_headline_locales_locale_parent_i" ON "_pages_v_blocks_role_picker_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_role_picker_headline_locales_parent_id_idx" ON "_pages_v_blocks_role_picker_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_role_picker_roles_order_idx" ON "_pages_v_blocks_role_picker_roles" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_role_picker_roles_parent_id_idx" ON "_pages_v_blocks_role_picker_roles" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_role_picker_roles_locales_locale_parent_id_u" ON "_pages_v_blocks_role_picker_roles_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_role_picker_roles_locales_parent_id_idx" ON "_pages_v_blocks_role_picker_roles_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_role_picker_order_idx" ON "_pages_v_blocks_role_picker" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_role_picker_parent_id_idx" ON "_pages_v_blocks_role_picker" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_role_picker_path_idx" ON "_pages_v_blocks_role_picker" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_role_picker_locales_locale_parent_id_unique" ON "_pages_v_blocks_role_picker_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_role_picker_locales_parent_id_idx" ON "_pages_v_blocks_role_picker_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_skills_headline_order_idx" ON "_pages_v_blocks_beyond_skills_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_skills_headline_parent_id_idx" ON "_pages_v_blocks_beyond_skills_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_skills_headline_locales_locale_parent" ON "_pages_v_blocks_beyond_skills_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_skills_headline_locales_parent_id_idx" ON "_pages_v_blocks_beyond_skills_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_skills_skills_order_idx" ON "_pages_v_blocks_beyond_skills_skills" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_skills_skills_parent_id_idx" ON "_pages_v_blocks_beyond_skills_skills" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_skills_skills_locales_locale_parent_i" ON "_pages_v_blocks_beyond_skills_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_skills_skills_locales_parent_id_idx" ON "_pages_v_blocks_beyond_skills_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_skills_order_idx" ON "_pages_v_blocks_beyond_skills" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_skills_parent_id_idx" ON "_pages_v_blocks_beyond_skills" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_skills_path_idx" ON "_pages_v_blocks_beyond_skills" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_skills_locales_locale_parent_id_uniqu" ON "_pages_v_blocks_beyond_skills_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_skills_locales_parent_id_idx" ON "_pages_v_blocks_beyond_skills_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_week_headline_order_idx" ON "_pages_v_blocks_beyond_week_headline" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_week_headline_parent_id_idx" ON "_pages_v_blocks_beyond_week_headline" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_week_headline_locales_locale_parent_i" ON "_pages_v_blocks_beyond_week_headline_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_week_headline_locales_parent_id_idx" ON "_pages_v_blocks_beyond_week_headline_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_week_days_order_idx" ON "_pages_v_blocks_beyond_week_days" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_week_days_parent_id_idx" ON "_pages_v_blocks_beyond_week_days" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_week_days_locales_locale_parent_id_un" ON "_pages_v_blocks_beyond_week_days_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_week_days_locales_parent_id_idx" ON "_pages_v_blocks_beyond_week_days_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_week_order_idx" ON "_pages_v_blocks_beyond_week" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_week_parent_id_idx" ON "_pages_v_blocks_beyond_week" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_week_path_idx" ON "_pages_v_blocks_beyond_week" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_week_locales_locale_parent_id_unique" ON "_pages_v_blocks_beyond_week_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_week_locales_parent_id_idx" ON "_pages_v_blocks_beyond_week_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_why_order_idx" ON "_pages_v_blocks_beyond_why" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_why_parent_id_idx" ON "_pages_v_blocks_beyond_why" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_why_path_idx" ON "_pages_v_blocks_beyond_why" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_why_locales_locale_parent_id_unique" ON "_pages_v_blocks_beyond_why_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_why_locales_parent_id_idx" ON "_pages_v_blocks_beyond_why_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_faq_items_order_idx" ON "_pages_v_blocks_beyond_faq_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_faq_items_parent_id_idx" ON "_pages_v_blocks_beyond_faq_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_faq_items_locales_locale_parent_id_un" ON "_pages_v_blocks_beyond_faq_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_faq_items_locales_parent_id_idx" ON "_pages_v_blocks_beyond_faq_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_faq_order_idx" ON "_pages_v_blocks_beyond_faq" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_faq_parent_id_idx" ON "_pages_v_blocks_beyond_faq" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_faq_path_idx" ON "_pages_v_blocks_beyond_faq" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_faq_locales_locale_parent_id_unique" ON "_pages_v_blocks_beyond_faq_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_faq_locales_parent_id_idx" ON "_pages_v_blocks_beyond_faq_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_body_order_idx" ON "_pages_v_blocks_beyond_join_body" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_join_body_parent_id_idx" ON "_pages_v_blocks_beyond_join_body" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_join_body_locales_locale_parent_id_un" ON "_pages_v_blocks_beyond_join_body_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_body_locales_parent_id_idx" ON "_pages_v_blocks_beyond_join_body_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_aside_lines_order_idx" ON "_pages_v_blocks_beyond_join_aside_lines" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_join_aside_lines_parent_id_idx" ON "_pages_v_blocks_beyond_join_aside_lines" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_join_aside_lines_locales_locale_paren" ON "_pages_v_blocks_beyond_join_aside_lines_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_aside_lines_locales_parent_i_idx" ON "_pages_v_blocks_beyond_join_aside_lines_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_bring_items_order_idx" ON "_pages_v_blocks_beyond_join_bring_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_join_bring_items_parent_id_idx" ON "_pages_v_blocks_beyond_join_bring_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_join_bring_items_locales_locale_paren" ON "_pages_v_blocks_beyond_join_bring_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_bring_items_locales_parent_i_idx" ON "_pages_v_blocks_beyond_join_bring_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_order_idx" ON "_pages_v_blocks_beyond_join" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_beyond_join_parent_id_idx" ON "_pages_v_blocks_beyond_join" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_path_idx" ON "_pages_v_blocks_beyond_join" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_beyond_join_locales_locale_parent_id_unique" ON "_pages_v_blocks_beyond_join_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_beyond_join_locales_parent_id_idx" ON "_pages_v_blocks_beyond_join_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_beyond_hero_breadcrumb" CASCADE;
  DROP TABLE "pages_blocks_beyond_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_hero_cover_title" CASCADE;
  DROP TABLE "pages_blocks_beyond_hero_cover_title_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_hero_cover_facts" CASCADE;
  DROP TABLE "pages_blocks_beyond_hero_cover_facts_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_hero" CASCADE;
  DROP TABLE "pages_blocks_beyond_hero_locales" CASCADE;
  DROP TABLE "pages_blocks_role_picker_headline" CASCADE;
  DROP TABLE "pages_blocks_role_picker_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_role_picker_roles" CASCADE;
  DROP TABLE "pages_blocks_role_picker_roles_locales" CASCADE;
  DROP TABLE "pages_blocks_role_picker" CASCADE;
  DROP TABLE "pages_blocks_role_picker_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_skills_headline" CASCADE;
  DROP TABLE "pages_blocks_beyond_skills_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_skills_skills" CASCADE;
  DROP TABLE "pages_blocks_beyond_skills_skills_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_skills" CASCADE;
  DROP TABLE "pages_blocks_beyond_skills_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_week_headline" CASCADE;
  DROP TABLE "pages_blocks_beyond_week_headline_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_week_days" CASCADE;
  DROP TABLE "pages_blocks_beyond_week_days_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_week" CASCADE;
  DROP TABLE "pages_blocks_beyond_week_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_why" CASCADE;
  DROP TABLE "pages_blocks_beyond_why_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_faq_items" CASCADE;
  DROP TABLE "pages_blocks_beyond_faq_items_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_faq" CASCADE;
  DROP TABLE "pages_blocks_beyond_faq_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_join_body" CASCADE;
  DROP TABLE "pages_blocks_beyond_join_body_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_join_aside_lines" CASCADE;
  DROP TABLE "pages_blocks_beyond_join_aside_lines_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_join_bring_items" CASCADE;
  DROP TABLE "pages_blocks_beyond_join_bring_items_locales" CASCADE;
  DROP TABLE "pages_blocks_beyond_join" CASCADE;
  DROP TABLE "pages_blocks_beyond_join_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero_breadcrumb" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero_breadcrumb_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero_cover_title" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero_cover_title_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero_cover_facts" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero_cover_facts_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_hero_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_role_picker_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_role_picker_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_role_picker_roles" CASCADE;
  DROP TABLE "_pages_v_blocks_role_picker_roles_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_role_picker" CASCADE;
  DROP TABLE "_pages_v_blocks_role_picker_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_skills_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_skills_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_skills_skills" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_skills_skills_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_skills" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_skills_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_week_headline" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_week_headline_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_week_days" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_week_days_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_week" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_week_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_why" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_why_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_faq_items" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_faq_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_faq" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_faq_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join_body" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join_body_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join_aside_lines" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join_aside_lines_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join_bring_items" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join_bring_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join" CASCADE;
  DROP TABLE "_pages_v_blocks_beyond_join_locales" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_beyond_week_days_tone";
  DROP TYPE "public"."enum__pages_v_blocks_beyond_week_days_tone";`)
}
