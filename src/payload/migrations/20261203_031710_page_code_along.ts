import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_code_along_about_code_tokens_kind" AS ENUM('comment', 'keyword', 'string');
  CREATE TYPE "public"."enum__pages_v_blocks_code_along_about_code_tokens_kind" AS ENUM('comment', 'keyword', 'string');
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
  CREATE INDEX "_pages_v_blocks_code_along_be_first_locales_parent_id_idx" ON "_pages_v_blocks_code_along_be_first_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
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
  DROP TYPE "public"."enum_pages_blocks_code_along_about_code_tokens_kind";
  DROP TYPE "public"."enum__pages_v_blocks_code_along_about_code_tokens_kind";`)
}
