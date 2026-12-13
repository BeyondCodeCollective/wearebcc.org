import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DO $$ BEGIN CREATE TYPE "public"."enum_pages_blocks_video_hero_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'dark-cobalt', 'lemon', 'forest', 'crimson', 'peach'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__pages_v_blocks_video_hero_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'dark-cobalt', 'lemon', 'forest', 'crimson', 'peach'); EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  CREATE TABLE IF NOT EXISTS "pages_blocks_video_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"poster_id" integer,
  	"poster_position" varchar,
  	"surface" "enum_pages_blocks_video_hero_surface" DEFAULT 'ink',
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_video_hero_locales" (
  	"headline" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"video_url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_stats_band_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_stats_band_stats_locales" (
  	"value" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_stats_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_stats_band_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_news_teaser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"count" numeric DEFAULT 3,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_news_teaser_locales" (
  	"headline" varchar,
  	"read_label" varchar DEFAULT 'Read more',
  	"view_all_label" varchar,
  	"view_all_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_video_hero" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"poster_id" integer,
  	"poster_position" varchar,
  	"surface" "enum__pages_v_blocks_video_hero_surface" DEFAULT 'ink',
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_video_hero_locales" (
  	"headline" varchar,
  	"body" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"video_url" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_stats_band_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_stats_band_stats_locales" (
  	"value" varchar,
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_stats_band" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_stats_band_locales" (
  	"headline" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_news_teaser" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"count" numeric DEFAULT 3,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_news_teaser_locales" (
  	"headline" varchar,
  	"read_label" varchar DEFAULT 'Read more',
  	"view_all_label" varchar,
  	"view_all_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  DO $$ BEGIN ALTER TABLE "pages_blocks_video_hero" ADD CONSTRAINT "pages_blocks_video_hero_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_video_hero" ADD CONSTRAINT "pages_blocks_video_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_video_hero_locales" ADD CONSTRAINT "pages_blocks_video_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_video_hero"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_stats_band_stats" ADD CONSTRAINT "pages_blocks_stats_band_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_band"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_stats_band_stats_locales" ADD CONSTRAINT "pages_blocks_stats_band_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_band_stats"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_stats_band" ADD CONSTRAINT "pages_blocks_stats_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_stats_band_locales" ADD CONSTRAINT "pages_blocks_stats_band_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_stats_band"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_news_teaser" ADD CONSTRAINT "pages_blocks_news_teaser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_news_teaser_locales" ADD CONSTRAINT "pages_blocks_news_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_news_teaser"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_video_hero" ADD CONSTRAINT "_pages_v_blocks_video_hero_poster_id_media_id_fk" FOREIGN KEY ("poster_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_video_hero" ADD CONSTRAINT "_pages_v_blocks_video_hero_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_video_hero_locales" ADD CONSTRAINT "_pages_v_blocks_video_hero_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_video_hero"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_stats_band_stats" ADD CONSTRAINT "_pages_v_blocks_stats_band_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_band"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_stats_band_stats_locales" ADD CONSTRAINT "_pages_v_blocks_stats_band_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_band_stats"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_stats_band" ADD CONSTRAINT "_pages_v_blocks_stats_band_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_stats_band_locales" ADD CONSTRAINT "_pages_v_blocks_stats_band_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_stats_band"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_news_teaser" ADD CONSTRAINT "_pages_v_blocks_news_teaser_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_news_teaser_locales" ADD CONSTRAINT "_pages_v_blocks_news_teaser_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_news_teaser"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  CREATE INDEX IF NOT EXISTS "pages_blocks_video_hero_order_idx" ON "pages_blocks_video_hero" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_video_hero_parent_id_idx" ON "pages_blocks_video_hero" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_video_hero_path_idx" ON "pages_blocks_video_hero" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "pages_blocks_video_hero_poster_idx" ON "pages_blocks_video_hero" USING btree ("poster_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_video_hero_locales_locale_parent_id_unique" ON "pages_blocks_video_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_video_hero_locales_parent_id_idx" ON "pages_blocks_video_hero_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_stats_band_stats_order_idx" ON "pages_blocks_stats_band_stats" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_stats_band_stats_parent_id_idx" ON "pages_blocks_stats_band_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_stats_band_stats_locales_locale_parent_id_uniqu" ON "pages_blocks_stats_band_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_stats_band_stats_locales_parent_id_idx" ON "pages_blocks_stats_band_stats_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_stats_band_order_idx" ON "pages_blocks_stats_band" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_stats_band_parent_id_idx" ON "pages_blocks_stats_band" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_stats_band_path_idx" ON "pages_blocks_stats_band" USING btree ("_path");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_stats_band_locales_locale_parent_id_unique" ON "pages_blocks_stats_band_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_stats_band_locales_parent_id_idx" ON "pages_blocks_stats_band_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_news_teaser_order_idx" ON "pages_blocks_news_teaser" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_news_teaser_parent_id_idx" ON "pages_blocks_news_teaser" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_news_teaser_path_idx" ON "pages_blocks_news_teaser" USING btree ("_path");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_news_teaser_locales_locale_parent_id_unique" ON "pages_blocks_news_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_news_teaser_locales_parent_id_idx" ON "pages_blocks_news_teaser_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_video_hero_order_idx" ON "_pages_v_blocks_video_hero" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_video_hero_parent_id_idx" ON "_pages_v_blocks_video_hero" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_video_hero_path_idx" ON "_pages_v_blocks_video_hero" USING btree ("_path");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_video_hero_poster_idx" ON "_pages_v_blocks_video_hero" USING btree ("poster_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_video_hero_locales_locale_parent_id_unique" ON "_pages_v_blocks_video_hero_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_video_hero_locales_parent_id_idx" ON "_pages_v_blocks_video_hero_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_stats_order_idx" ON "_pages_v_blocks_stats_band_stats" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_stats_parent_id_idx" ON "_pages_v_blocks_stats_band_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_stats_locales_locale_parent_id_un" ON "_pages_v_blocks_stats_band_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_stats_locales_parent_id_idx" ON "_pages_v_blocks_stats_band_stats_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_order_idx" ON "_pages_v_blocks_stats_band" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_parent_id_idx" ON "_pages_v_blocks_stats_band" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_path_idx" ON "_pages_v_blocks_stats_band" USING btree ("_path");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_locales_locale_parent_id_unique" ON "_pages_v_blocks_stats_band_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_stats_band_locales_parent_id_idx" ON "_pages_v_blocks_stats_band_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_news_teaser_order_idx" ON "_pages_v_blocks_news_teaser" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_news_teaser_parent_id_idx" ON "_pages_v_blocks_news_teaser" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_news_teaser_path_idx" ON "_pages_v_blocks_news_teaser" USING btree ("_path");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_news_teaser_locales_locale_parent_id_unique" ON "_pages_v_blocks_news_teaser_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_news_teaser_locales_parent_id_idx" ON "_pages_v_blocks_news_teaser_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE IF EXISTS "pages_blocks_video_hero" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_video_hero_locales" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_stats_band_stats" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_stats_band_stats_locales" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_stats_band" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_stats_band_locales" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_news_teaser" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_news_teaser_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_video_hero" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_video_hero_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_stats_band_stats" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_stats_band_stats_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_stats_band" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_stats_band_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_news_teaser" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_news_teaser_locales" CASCADE;
  DROP TYPE IF EXISTS "public"."enum_pages_blocks_video_hero_surface";
  DROP TYPE IF EXISTS "public"."enum__pages_v_blocks_video_hero_surface";`)
}
