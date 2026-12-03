import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_centers_locations_cities_status" AS ENUM('open', 'soon');
  CREATE TYPE "public"."enum_pages_blocks_centers_stats_stats_surface" AS ENUM('cobalt', 'lemon');
  CREATE TYPE "public"."enum__pages_v_blocks_centers_locations_cities_status" AS ENUM('open', 'soon');
  CREATE TYPE "public"."enum__pages_v_blocks_centers_stats_stats_surface" AS ENUM('cobalt', 'lemon');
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
  	"text" varchar,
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
  	"messages_success" varchar,
  	"messages_success_body" varchar,
  	"messages_error" varchar,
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
  	"text" varchar,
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
  	"messages_success" varchar,
  	"messages_success_body" varchar,
  	"messages_error" varchar,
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
  CREATE INDEX "_pages_v_blocks_centers_bring_locales_parent_id_idx" ON "_pages_v_blocks_centers_bring_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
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
  DROP TYPE "public"."enum_pages_blocks_centers_locations_cities_status";
  DROP TYPE "public"."enum_pages_blocks_centers_stats_stats_surface";
  DROP TYPE "public"."enum__pages_v_blocks_centers_locations_cities_status";
  DROP TYPE "public"."enum__pages_v_blocks_centers_stats_stats_surface";`)
}
