import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_donate_statement_segments_tone" AS ENUM('cobalt', 'forest');
  CREATE TYPE "public"."enum_donate_para_form" AS ENUM('text', 'lines');
  CREATE TYPE "public"."enum_donate_way_kind" AS ENUM('link', 'text', 'details');
  CREATE TYPE "public"."enum__pages_v_blocks_donate_statement_segments_tone" AS ENUM('cobalt', 'forest');
  CREATE TYPE "public"."enum__donate_para_v_form" AS ENUM('text', 'lines');
  CREATE TYPE "public"."enum__donate_way_v_kind" AS ENUM('link', 'text', 'details');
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
  CREATE INDEX "_pages_v_blocks_donate_questions_locales_parent_id_idx" ON "_pages_v_blocks_donate_questions_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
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
  DROP TYPE "public"."enum_pages_blocks_donate_statement_segments_tone";
  DROP TYPE "public"."enum_donate_para_form";
  DROP TYPE "public"."enum_donate_way_kind";
  DROP TYPE "public"."enum__pages_v_blocks_donate_statement_segments_tone";
  DROP TYPE "public"."enum__donate_para_v_form";
  DROP TYPE "public"."enum__donate_way_v_kind";`)
}
