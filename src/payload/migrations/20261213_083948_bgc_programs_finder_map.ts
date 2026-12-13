import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
  DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_program_finder_age_groups_key" AS ENUM('inspire', 'educate', 'launch'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_program_finder_age_groups_key" AS ENUM('inspire', 'educate', 'launch'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum_programs_age_group" AS ENUM('inspire', 'educate', 'launch'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__programs_v_version_age_group" AS ENUM('inspire', 'educate', 'launch'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  CREATE TABLE IF NOT EXISTS "pages_blocks_program_finder_age_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"key" "enum_pages_blocks_program_finder_age_groups_key"
  );
  CREATE TABLE IF NOT EXISTS "pages_blocks_program_finder_age_groups_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "pages_blocks_program_finder" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  CREATE TABLE IF NOT EXISTS "pages_blocks_program_finder_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"location_label" varchar DEFAULT 'Location',
  	"all_cities_label" varchar DEFAULT 'Select a city',
  	"age_label" varchar DEFAULT 'Age group',
  	"all_ages_label" varchar DEFAULT 'Select an age group',
  	"results_label" varchar DEFAULT 'programs',
  	"clear_label" varchar DEFAULT 'Clear filters',
  	"empty_title" varchar DEFAULT 'No programs match yet',
  	"empty_body" varchar DEFAULT 'Try another city or age group, or clear the filters to see every program.',
  	"empty_cta_label" varchar,
  	"empty_cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "pages_blocks_city_map_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"x" numeric,
  	"y" numeric
  );
  CREATE TABLE IF NOT EXISTS "pages_blocks_city_map_cities_locales" (
  	"name" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "pages_blocks_city_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"anchor" varchar,
  	"block_name" varchar
  );
  CREATE TABLE IF NOT EXISTS "pages_blocks_city_map_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_program_finder_age_groups" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" "enum__pages_v_blocks_program_finder_age_groups_key",
  	"_uuid" varchar
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_program_finder_age_groups_locales" (
  	"label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_program_finder" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_program_finder_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"location_label" varchar DEFAULT 'Location',
  	"all_cities_label" varchar DEFAULT 'Select a city',
  	"age_label" varchar DEFAULT 'Age group',
  	"all_ages_label" varchar DEFAULT 'Select an age group',
  	"results_label" varchar DEFAULT 'programs',
  	"clear_label" varchar DEFAULT 'Clear filters',
  	"empty_title" varchar DEFAULT 'No programs match yet',
  	"empty_body" varchar DEFAULT 'Try another city or age group, or clear the filters to see every program.',
  	"empty_cta_label" varchar,
  	"empty_cta_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_city_map_cities" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"x" numeric,
  	"y" numeric,
  	"_uuid" varchar
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_city_map_cities_locales" (
  	"name" varchar,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_city_map" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_city_map_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  ALTER TABLE "programs" ADD COLUMN IF NOT EXISTS "city" varchar;
  ALTER TABLE "programs" ADD COLUMN IF NOT EXISTS "age_group" "enum_programs_age_group";
  ALTER TABLE "_programs_v" ADD COLUMN IF NOT EXISTS "version_city" varchar;
  ALTER TABLE "_programs_v" ADD COLUMN IF NOT EXISTS "version_age_group" "enum__programs_v_version_age_group";
  DO $$ BEGIN ALTER TABLE "pages_blocks_program_finder_age_groups" ADD CONSTRAINT "pages_blocks_program_finder_age_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_finder"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_program_finder_age_groups_locales" ADD CONSTRAINT "pages_blocks_program_finder_age_groups_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_finder_age_groups"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_program_finder" ADD CONSTRAINT "pages_blocks_program_finder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_program_finder_locales" ADD CONSTRAINT "pages_blocks_program_finder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_program_finder"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_city_map_cities" ADD CONSTRAINT "pages_blocks_city_map_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_city_map"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_city_map_cities_locales" ADD CONSTRAINT "pages_blocks_city_map_cities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_city_map_cities"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_city_map" ADD CONSTRAINT "pages_blocks_city_map_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_city_map" ADD CONSTRAINT "pages_blocks_city_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_city_map_locales" ADD CONSTRAINT "pages_blocks_city_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_city_map"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_program_finder_age_groups" ADD CONSTRAINT "_pages_v_blocks_program_finder_age_groups_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_finder"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_program_finder_age_groups_locales" ADD CONSTRAINT "_pages_v_blocks_program_finder_age_groups_locales_parent__fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_finder_age_groups"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_program_finder" ADD CONSTRAINT "_pages_v_blocks_program_finder_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_program_finder_locales" ADD CONSTRAINT "_pages_v_blocks_program_finder_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_program_finder"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_city_map_cities" ADD CONSTRAINT "_pages_v_blocks_city_map_cities_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_city_map"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_city_map_cities_locales" ADD CONSTRAINT "_pages_v_blocks_city_map_cities_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_city_map_cities"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_city_map" ADD CONSTRAINT "_pages_v_blocks_city_map_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_city_map" ADD CONSTRAINT "_pages_v_blocks_city_map_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_city_map_locales" ADD CONSTRAINT "_pages_v_blocks_city_map_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_city_map"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  CREATE INDEX IF NOT EXISTS "pages_blocks_program_finder_age_groups_order_idx" ON "pages_blocks_program_finder_age_groups" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_program_finder_age_groups_parent_id_idx" ON "pages_blocks_program_finder_age_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_program_finder_age_groups_locales_locale_parent" ON "pages_blocks_program_finder_age_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_program_finder_age_groups_locales_parent_id_idx" ON "pages_blocks_program_finder_age_groups_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_program_finder_order_idx" ON "pages_blocks_program_finder" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_program_finder_parent_id_idx" ON "pages_blocks_program_finder" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_program_finder_path_idx" ON "pages_blocks_program_finder" USING btree ("_path");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_program_finder_locales_locale_parent_id_unique" ON "pages_blocks_program_finder_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_program_finder_locales_parent_id_idx" ON "pages_blocks_program_finder_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_cities_order_idx" ON "pages_blocks_city_map_cities" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_cities_parent_id_idx" ON "pages_blocks_city_map_cities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_city_map_cities_locales_locale_parent_id_unique" ON "pages_blocks_city_map_cities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_cities_locales_parent_id_idx" ON "pages_blocks_city_map_cities_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_order_idx" ON "pages_blocks_city_map" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_parent_id_idx" ON "pages_blocks_city_map" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_path_idx" ON "pages_blocks_city_map" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_image_idx" ON "pages_blocks_city_map" USING btree ("image_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_city_map_locales_locale_parent_id_unique" ON "pages_blocks_city_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_city_map_locales_parent_id_idx" ON "pages_blocks_city_map_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_age_groups_order_idx" ON "_pages_v_blocks_program_finder_age_groups" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_age_groups_parent_id_idx" ON "_pages_v_blocks_program_finder_age_groups" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_age_groups_locales_locale_par" ON "_pages_v_blocks_program_finder_age_groups_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_age_groups_locales_parent_idx" ON "_pages_v_blocks_program_finder_age_groups_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_order_idx" ON "_pages_v_blocks_program_finder" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_parent_id_idx" ON "_pages_v_blocks_program_finder" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_path_idx" ON "_pages_v_blocks_program_finder" USING btree ("_path");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_locales_locale_parent_id_uniq" ON "_pages_v_blocks_program_finder_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_program_finder_locales_parent_id_idx" ON "_pages_v_blocks_program_finder_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_cities_order_idx" ON "_pages_v_blocks_city_map_cities" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_cities_parent_id_idx" ON "_pages_v_blocks_city_map_cities" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_cities_locales_locale_parent_id_uni" ON "_pages_v_blocks_city_map_cities_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_cities_locales_parent_id_idx" ON "_pages_v_blocks_city_map_cities_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_order_idx" ON "_pages_v_blocks_city_map" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_parent_id_idx" ON "_pages_v_blocks_city_map" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_path_idx" ON "_pages_v_blocks_city_map" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_image_idx" ON "_pages_v_blocks_city_map" USING btree ("image_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_locales_locale_parent_id_unique" ON "_pages_v_blocks_city_map_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_city_map_locales_parent_id_idx" ON "_pages_v_blocks_city_map_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  DROP TABLE IF EXISTS "pages_blocks_program_finder_age_groups" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_program_finder_age_groups_locales" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_program_finder" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_program_finder_locales" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_city_map_cities" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_city_map_cities_locales" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_city_map" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_city_map_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_program_finder_age_groups" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_program_finder_age_groups_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_program_finder" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_program_finder_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_city_map_cities" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_city_map_cities_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_city_map" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_city_map_locales" CASCADE;
  ALTER TABLE "programs" DROP COLUMN IF EXISTS "city";
  ALTER TABLE "programs" DROP COLUMN IF EXISTS "age_group";
  ALTER TABLE "_programs_v" DROP COLUMN IF EXISTS "version_city";
  ALTER TABLE "_programs_v" DROP COLUMN IF EXISTS "version_age_group";
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_program_finder_age_groups_key";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_program_finder_age_groups_key";
  DROP TYPE IF EXISTS "public"."enum_programs_age_group";
  DROP TYPE IF EXISTS "public"."enum__programs_v_version_age_group";`)
}
