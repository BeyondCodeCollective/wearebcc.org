import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

/**
 * Home, learner quotes: the impact block's quote can carry more quotes after the first (quote.more),
 * shown one at a time. Adds the four tables that array needs and changes nothing that exists.
 * Safe to run twice.
 */

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE IF NOT EXISTS "pages_blocks_impact_stats_quote_more" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "pages_blocks_impact_stats_quote_more_locales" (
  	"text" varchar,
  	"attribution" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_impact_stats_quote_more" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_position" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_pages_v_blocks_impact_stats_quote_more_locales" (
  	"text" varchar,
  	"attribution" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  DO $$ BEGIN ALTER TABLE "pages_blocks_impact_stats_quote_more" ADD CONSTRAINT "pages_blocks_impact_stats_quote_more_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_impact_stats_quote_more" ADD CONSTRAINT "pages_blocks_impact_stats_quote_more_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stats"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "pages_blocks_impact_stats_quote_more_locales" ADD CONSTRAINT "pages_blocks_impact_stats_quote_more_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_impact_stats_quote_more"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_impact_stats_quote_more" ADD CONSTRAINT "_pages_v_blocks_impact_stats_quote_more_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_impact_stats_quote_more" ADD CONSTRAINT "_pages_v_blocks_impact_stats_quote_more_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stats"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  DO $$ BEGIN ALTER TABLE "_pages_v_blocks_impact_stats_quote_more_locales" ADD CONSTRAINT "_pages_v_blocks_impact_stats_quote_more_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_impact_stats_quote_more"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
  CREATE INDEX IF NOT EXISTS "pages_blocks_impact_stats_quote_more_order_idx" ON "pages_blocks_impact_stats_quote_more" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "pages_blocks_impact_stats_quote_more_parent_id_idx" ON "pages_blocks_impact_stats_quote_more" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_impact_stats_quote_more_image_idx" ON "pages_blocks_impact_stats_quote_more" USING btree ("image_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "pages_blocks_impact_stats_quote_more_locales_locale_parent_i" ON "pages_blocks_impact_stats_quote_more_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "pages_blocks_impact_stats_quote_more_locales_parent_id_idx" ON "pages_blocks_impact_stats_quote_more_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_impact_stats_quote_more_order_idx" ON "_pages_v_blocks_impact_stats_quote_more" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_impact_stats_quote_more_parent_id_idx" ON "_pages_v_blocks_impact_stats_quote_more" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_impact_stats_quote_more_image_idx" ON "_pages_v_blocks_impact_stats_quote_more" USING btree ("image_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_pages_v_blocks_impact_stats_quote_more_locales_locale_paren" ON "_pages_v_blocks_impact_stats_quote_more_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_pages_v_blocks_impact_stats_quote_more_locales_parent_i_idx" ON "_pages_v_blocks_impact_stats_quote_more_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE IF EXISTS "pages_blocks_impact_stats_quote_more" CASCADE;
  DROP TABLE IF EXISTS "pages_blocks_impact_stats_quote_more_locales" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_impact_stats_quote_more" CASCADE;
  DROP TABLE IF EXISTS "_pages_v_blocks_impact_stats_quote_more_locales" CASCADE;`)
}
