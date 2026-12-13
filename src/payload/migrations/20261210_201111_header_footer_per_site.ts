import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   DO $$ BEGIN CREATE TYPE "public"."enum_headers_site" AS ENUM('bcc', 'bgc'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum_headers_status" AS ENUM('draft', 'published'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__headers_v_version_site" AS ENUM('bcc', 'bgc'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__headers_v_version_status" AS ENUM('draft', 'published'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__headers_v_published_locale" AS ENUM('en', 'es'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum_footers_site" AS ENUM('bcc', 'bgc'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum_footers_status" AS ENUM('draft', 'published'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__footers_v_version_site" AS ENUM('bcc', 'bgc'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__footers_v_version_status" AS ENUM('draft', 'published'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN CREATE TYPE "public"."enum__footers_v_published_locale" AS ENUM('en', 'es'); EXCEPTION WHEN duplicate_object THEN null; END $$;
  CREATE TABLE IF NOT EXISTS "headers_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers_strip_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers_nav_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers_nav_children_locales" (
  	"title" varchar,
  	"description" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers_nav_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers_quick_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "headers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site" "enum_headers_site",
  	"logo_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_headers_status" DEFAULT 'draft'
  );
  
  CREATE TABLE IF NOT EXISTS "headers_locales" (
  	"home_label" varchar,
  	"nav_label" varchar,
  	"menu_label" varchar,
  	"cta_label" varchar,
  	"cta_href" varchar,
  	"donate_label" varchar,
  	"donate_href" varchar,
  	"campaign" varchar,
  	"languages_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_strip" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_strip_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_nav_children" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_nav_children_locales" (
  	"title" varchar,
  	"description" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_nav" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_nav_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_quick_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_version_quick_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_site" "enum__headers_v_version_site",
  	"version_logo_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__headers_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__headers_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE IF NOT EXISTS "_headers_v_locales" (
  	"version_home_label" varchar,
  	"version_nav_label" varchar,
  	"version_menu_label" varchar,
  	"version_cta_label" varchar,
  	"version_cta_href" varchar,
  	"version_donate_label" varchar,
  	"version_donate_href" varchar,
  	"version_campaign" varchar,
  	"version_languages_label" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"external" boolean
  );
  
  CREATE TABLE IF NOT EXISTS "footers_columns_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers_contact_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers_contact_address_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers_legal_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "footers" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site" "enum_footers_site",
  	"logo_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_footers_status" DEFAULT 'draft'
  );
  
  CREATE TABLE IF NOT EXISTS "footers_locales" (
  	"tagline" varchar,
  	"nav_label" varchar,
  	"contact_title" varchar,
  	"contact_phone_label" varchar,
  	"contact_phone_href" varchar,
  	"contact_email_label" varchar,
  	"contact_email_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_columns_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"external" boolean,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_columns_links_locales" (
  	"label" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_columns" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_columns_locales" (
  	"title" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_contact_address" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_contact_address_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_legal" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_version_legal_locales" (
  	"line" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_site" "enum__footers_v_version_site",
  	"version_logo_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__footers_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__footers_v_published_locale",
  	"latest" boolean
  );
  
  CREATE TABLE IF NOT EXISTS "_footers_v_locales" (
  	"version_tagline" varchar,
  	"version_nav_label" varchar,
  	"version_contact_title" varchar,
  	"version_contact_phone_label" varchar,
  	"version_contact_phone_href" varchar,
  	"version_contact_email_label" varchar,
  	"version_contact_email_href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "headers_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN IF NOT EXISTS "footers_id" integer;
  DO $$ BEGIN ALTER TABLE "headers_strip" ADD CONSTRAINT "headers_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_strip_locales" ADD CONSTRAINT "headers_strip_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers_strip"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_nav_children" ADD CONSTRAINT "headers_nav_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers_nav"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_nav_children_locales" ADD CONSTRAINT "headers_nav_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers_nav_children"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_nav" ADD CONSTRAINT "headers_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_nav_locales" ADD CONSTRAINT "headers_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers_nav"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_quick_links" ADD CONSTRAINT "headers_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_quick_links_locales" ADD CONSTRAINT "headers_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers_quick_links"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers" ADD CONSTRAINT "headers_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "headers_locales" ADD CONSTRAINT "headers_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_strip" ADD CONSTRAINT "_headers_v_version_strip_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_strip_locales" ADD CONSTRAINT "_headers_v_version_strip_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v_version_strip"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_nav_children" ADD CONSTRAINT "_headers_v_version_nav_children_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v_version_nav"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_nav_children_locales" ADD CONSTRAINT "_headers_v_version_nav_children_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v_version_nav_children"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_nav" ADD CONSTRAINT "_headers_v_version_nav_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_nav_locales" ADD CONSTRAINT "_headers_v_version_nav_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v_version_nav"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_quick_links" ADD CONSTRAINT "_headers_v_version_quick_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_version_quick_links_locales" ADD CONSTRAINT "_headers_v_version_quick_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v_version_quick_links"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v" ADD CONSTRAINT "_headers_v_parent_id_headers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."headers"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v" ADD CONSTRAINT "_headers_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_headers_v_locales" ADD CONSTRAINT "_headers_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_headers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_columns_links" ADD CONSTRAINT "footers_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_columns"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_columns_links_locales" ADD CONSTRAINT "footers_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_columns_links"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_columns" ADD CONSTRAINT "footers_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_columns_locales" ADD CONSTRAINT "footers_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_columns"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_contact_address" ADD CONSTRAINT "footers_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_contact_address_locales" ADD CONSTRAINT "footers_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_contact_address"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_legal" ADD CONSTRAINT "footers_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_legal_locales" ADD CONSTRAINT "footers_legal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers_legal"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers" ADD CONSTRAINT "footers_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "footers_locales" ADD CONSTRAINT "footers_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_columns_links" ADD CONSTRAINT "_footers_v_version_columns_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v_version_columns"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_columns_links_locales" ADD CONSTRAINT "_footers_v_version_columns_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v_version_columns_links"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_columns" ADD CONSTRAINT "_footers_v_version_columns_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_columns_locales" ADD CONSTRAINT "_footers_v_version_columns_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v_version_columns"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_contact_address" ADD CONSTRAINT "_footers_v_version_contact_address_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_contact_address_locales" ADD CONSTRAINT "_footers_v_version_contact_address_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v_version_contact_address"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_legal" ADD CONSTRAINT "_footers_v_version_legal_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_version_legal_locales" ADD CONSTRAINT "_footers_v_version_legal_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v_version_legal"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v" ADD CONSTRAINT "_footers_v_parent_id_footers_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footers"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v" ADD CONSTRAINT "_footers_v_version_logo_id_media_id_fk" FOREIGN KEY ("version_logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "_footers_v_locales" ADD CONSTRAINT "_footers_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_footers_v"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  CREATE INDEX IF NOT EXISTS "headers_strip_order_idx" ON "headers_strip" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "headers_strip_parent_id_idx" ON "headers_strip" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "headers_strip_locales_locale_parent_id_unique" ON "headers_strip_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_strip_locales_parent_id_idx" ON "headers_strip_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_nav_children_order_idx" ON "headers_nav_children" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "headers_nav_children_parent_id_idx" ON "headers_nav_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "headers_nav_children_locales_locale_parent_id_unique" ON "headers_nav_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_nav_children_locales_parent_id_idx" ON "headers_nav_children_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_nav_order_idx" ON "headers_nav" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "headers_nav_parent_id_idx" ON "headers_nav" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "headers_nav_locales_locale_parent_id_unique" ON "headers_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_nav_locales_parent_id_idx" ON "headers_nav_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_quick_links_order_idx" ON "headers_quick_links" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "headers_quick_links_parent_id_idx" ON "headers_quick_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "headers_quick_links_locales_locale_parent_id_unique" ON "headers_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_quick_links_locales_parent_id_idx" ON "headers_quick_links_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_logo_idx" ON "headers" USING btree ("logo_id");
  CREATE INDEX IF NOT EXISTS "headers_updated_at_idx" ON "headers" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "headers_created_at_idx" ON "headers" USING btree ("created_at");
  CREATE INDEX IF NOT EXISTS "headers__status_idx" ON "headers" USING btree ("_status");
  CREATE UNIQUE INDEX IF NOT EXISTS "site_idx" ON "headers" USING btree ("site");
  CREATE UNIQUE INDEX IF NOT EXISTS "headers_locales_locale_parent_id_unique" ON "headers_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "headers_locales_parent_id_idx" ON "headers_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_strip_order_idx" ON "_headers_v_version_strip" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_strip_parent_id_idx" ON "_headers_v_version_strip" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_headers_v_version_strip_locales_locale_parent_id_unique" ON "_headers_v_version_strip_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_strip_locales_parent_id_idx" ON "_headers_v_version_strip_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_nav_children_order_idx" ON "_headers_v_version_nav_children" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_nav_children_parent_id_idx" ON "_headers_v_version_nav_children" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_headers_v_version_nav_children_locales_locale_parent_id_uni" ON "_headers_v_version_nav_children_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_nav_children_locales_parent_id_idx" ON "_headers_v_version_nav_children_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_nav_order_idx" ON "_headers_v_version_nav" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_nav_parent_id_idx" ON "_headers_v_version_nav" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_headers_v_version_nav_locales_locale_parent_id_unique" ON "_headers_v_version_nav_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_nav_locales_parent_id_idx" ON "_headers_v_version_nav_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_quick_links_order_idx" ON "_headers_v_version_quick_links" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_quick_links_parent_id_idx" ON "_headers_v_version_quick_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_headers_v_version_quick_links_locales_locale_parent_id_uniq" ON "_headers_v_version_quick_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_quick_links_locales_parent_id_idx" ON "_headers_v_version_quick_links_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_parent_idx" ON "_headers_v" USING btree ("parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_version_logo_idx" ON "_headers_v" USING btree ("version_logo_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_version_updated_at_idx" ON "_headers_v" USING btree ("version_updated_at");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_version_created_at_idx" ON "_headers_v" USING btree ("version_created_at");
  CREATE INDEX IF NOT EXISTS "_headers_v_version_version__status_idx" ON "_headers_v" USING btree ("version__status");
  CREATE INDEX IF NOT EXISTS "_headers_v_created_at_idx" ON "_headers_v" USING btree ("created_at");
  CREATE INDEX IF NOT EXISTS "_headers_v_updated_at_idx" ON "_headers_v" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "_headers_v_snapshot_idx" ON "_headers_v" USING btree ("snapshot");
  CREATE INDEX IF NOT EXISTS "_headers_v_published_locale_idx" ON "_headers_v" USING btree ("published_locale");
  CREATE INDEX IF NOT EXISTS "_headers_v_latest_idx" ON "_headers_v" USING btree ("latest");
  CREATE INDEX IF NOT EXISTS "version_site_idx" ON "_headers_v" USING btree ("version_site");
  CREATE UNIQUE INDEX IF NOT EXISTS "_headers_v_locales_locale_parent_id_unique" ON "_headers_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_headers_v_locales_parent_id_idx" ON "_headers_v_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_columns_links_order_idx" ON "footers_columns_links" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "footers_columns_links_parent_id_idx" ON "footers_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "footers_columns_links_locales_locale_parent_id_unique" ON "footers_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_columns_links_locales_parent_id_idx" ON "footers_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_columns_order_idx" ON "footers_columns" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "footers_columns_parent_id_idx" ON "footers_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "footers_columns_locales_locale_parent_id_unique" ON "footers_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_columns_locales_parent_id_idx" ON "footers_columns_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_contact_address_order_idx" ON "footers_contact_address" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "footers_contact_address_parent_id_idx" ON "footers_contact_address" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "footers_contact_address_locales_locale_parent_id_unique" ON "footers_contact_address_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_contact_address_locales_parent_id_idx" ON "footers_contact_address_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_legal_order_idx" ON "footers_legal" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "footers_legal_parent_id_idx" ON "footers_legal" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "footers_legal_locales_locale_parent_id_unique" ON "footers_legal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_legal_locales_parent_id_idx" ON "footers_legal_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_logo_idx" ON "footers" USING btree ("logo_id");
  CREATE INDEX IF NOT EXISTS "footers_updated_at_idx" ON "footers" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "footers_created_at_idx" ON "footers" USING btree ("created_at");
  CREATE INDEX IF NOT EXISTS "footers__status_idx" ON "footers" USING btree ("_status");
  CREATE UNIQUE INDEX IF NOT EXISTS "site_1_idx" ON "footers" USING btree ("site");
  CREATE UNIQUE INDEX IF NOT EXISTS "footers_locales_locale_parent_id_unique" ON "footers_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "footers_locales_parent_id_idx" ON "footers_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_columns_links_order_idx" ON "_footers_v_version_columns_links" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_columns_links_parent_id_idx" ON "_footers_v_version_columns_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_footers_v_version_columns_links_locales_locale_parent_id_un" ON "_footers_v_version_columns_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_columns_links_locales_parent_id_idx" ON "_footers_v_version_columns_links_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_columns_order_idx" ON "_footers_v_version_columns" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_columns_parent_id_idx" ON "_footers_v_version_columns" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_footers_v_version_columns_locales_locale_parent_id_unique" ON "_footers_v_version_columns_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_columns_locales_parent_id_idx" ON "_footers_v_version_columns_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_contact_address_order_idx" ON "_footers_v_version_contact_address" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_contact_address_parent_id_idx" ON "_footers_v_version_contact_address" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_footers_v_version_contact_address_locales_locale_parent_id_" ON "_footers_v_version_contact_address_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_contact_address_locales_parent_id_idx" ON "_footers_v_version_contact_address_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_legal_order_idx" ON "_footers_v_version_legal" USING btree ("_order");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_legal_parent_id_idx" ON "_footers_v_version_legal" USING btree ("_parent_id");
  CREATE UNIQUE INDEX IF NOT EXISTS "_footers_v_version_legal_locales_locale_parent_id_unique" ON "_footers_v_version_legal_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_legal_locales_parent_id_idx" ON "_footers_v_version_legal_locales" USING btree ("_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_parent_idx" ON "_footers_v" USING btree ("parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_version_logo_idx" ON "_footers_v" USING btree ("version_logo_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_version_updated_at_idx" ON "_footers_v" USING btree ("version_updated_at");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_version_created_at_idx" ON "_footers_v" USING btree ("version_created_at");
  CREATE INDEX IF NOT EXISTS "_footers_v_version_version__status_idx" ON "_footers_v" USING btree ("version__status");
  CREATE INDEX IF NOT EXISTS "_footers_v_created_at_idx" ON "_footers_v" USING btree ("created_at");
  CREATE INDEX IF NOT EXISTS "_footers_v_updated_at_idx" ON "_footers_v" USING btree ("updated_at");
  CREATE INDEX IF NOT EXISTS "_footers_v_snapshot_idx" ON "_footers_v" USING btree ("snapshot");
  CREATE INDEX IF NOT EXISTS "_footers_v_published_locale_idx" ON "_footers_v" USING btree ("published_locale");
  CREATE INDEX IF NOT EXISTS "_footers_v_latest_idx" ON "_footers_v" USING btree ("latest");
  CREATE INDEX IF NOT EXISTS "version_site_1_idx" ON "_footers_v" USING btree ("version_site");
  CREATE UNIQUE INDEX IF NOT EXISTS "_footers_v_locales_locale_parent_id_unique" ON "_footers_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX IF NOT EXISTS "_footers_v_locales_parent_id_idx" ON "_footers_v_locales" USING btree ("_parent_id");
  DO $$ BEGIN ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_headers_fk" FOREIGN KEY ("headers_id") REFERENCES "public"."headers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  DO $$ BEGIN ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_footers_fk" FOREIGN KEY ("footers_id") REFERENCES "public"."footers"("id") ON DELETE cascade ON UPDATE no action; EXCEPTION WHEN duplicate_object THEN null; END $$;
  CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_headers_id_idx" ON "payload_locked_documents_rels" USING btree ("headers_id");
  CREATE INDEX IF NOT EXISTS "payload_locked_documents_rels_footers_id_idx" ON "payload_locked_documents_rels" USING btree ("footers_id");
  -- Move the existing bcc header and footer into the new per-site collections.
  -- Rows are moved, not recreated: ids, locales, nested rows, logo relations and
  -- drafts/versions keep their values. The old global tables are left in place.
  DO $$
  DECLARE
    r record;
    cols text;
    sel text;
    newt text;
    has_rows boolean;
  BEGIN
    FOR r IN
      SELECT c.relname AS old FROM pg_class c
      JOIN pg_namespace n ON n.oid = c.relnamespace
      WHERE n.nspname = 'public' AND c.relkind = 'r'
        AND (c.relname ~ '^(_?)(header|footer)(_v)?(_.*)?$')
        AND c.relname !~ '^(_?)(headers|footers)'
        AND c.relname !~ '^(footer|header)_(status)'
      ORDER BY length(c.relname), c.relname
    LOOP
      newt := replace(replace(r.old, 'header', 'headers'), 'footer', 'footers');
      IF to_regclass('public.' || quote_ident(newt)) IS NULL THEN CONTINUE; END IF;
      -- Idempotent: if the new table already holds rows, the move already happened.
      EXECUTE format('SELECT EXISTS (SELECT 1 FROM %I)', newt) INTO has_rows;
      IF has_rows THEN CONTINUE; END IF;
      SELECT string_agg(quote_ident(a.attname), ', ' ORDER BY a.attnum),
             string_agg(quote_ident(a.attname) || '::text::' || format_type(a.atttypid, a.atttypmod), ', ' ORDER BY a.attnum)
        INTO cols, sel
      FROM pg_attribute a
      WHERE a.attrelid = to_regclass('public.' || quote_ident(newt)) AND a.attnum > 0 AND NOT a.attisdropped
        AND EXISTS (SELECT 1 FROM pg_attribute o WHERE o.attrelid = to_regclass('public.' || quote_ident(r.old)) AND o.attname = a.attname AND o.attnum > 0 AND NOT o.attisdropped);
      IF newt IN ('headers', 'footers') THEN
        EXECUTE format('INSERT INTO %I (%s, site) SELECT %s, ''bcc'' FROM %I', newt, cols, sel, r.old);
      ELSIF newt IN ('_headers_v', '_footers_v') THEN
        EXECUTE format('INSERT INTO %I (%s, version_site, parent_id) SELECT %s, ''bcc''::text::%s, (SELECT id FROM %I LIMIT 1) FROM %I', newt, cols, sel,
          CASE WHEN newt = '_headers_v' THEN 'enum__headers_v_version_site' ELSE 'enum__footers_v_version_site' END,
          CASE WHEN newt = '_headers_v' THEN 'header' ELSE 'footer' END, r.old);
      ELSE
        EXECUTE format('INSERT INTO %I (%s) SELECT %s FROM %I', newt, cols, sel, r.old);
      END IF;
      IF pg_get_serial_sequence(quote_ident(newt), 'id') IS NOT NULL THEN
        EXECUTE format('SELECT setval(pg_get_serial_sequence(%L, ''id''), GREATEST((SELECT max(id) FROM %I), 1), (SELECT max(id) FROM %I) IS NOT NULL)', newt, newt, newt);
      END IF;
    END LOOP;
  END $$;
`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "headers_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN IF EXISTS "footers_id";
  DROP TABLE IF EXISTS "_footers_v_locales" CASCADE;
  DROP TABLE IF EXISTS "_footers_v" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_legal_locales" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_legal" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_contact_address_locales" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_contact_address" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_columns_locales" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_columns" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_columns_links_locales" CASCADE;
  DROP TABLE IF EXISTS "_footers_v_version_columns_links" CASCADE;
  DROP TABLE IF EXISTS "footers_locales" CASCADE;
  DROP TABLE IF EXISTS "footers" CASCADE;
  DROP TABLE IF EXISTS "footers_legal_locales" CASCADE;
  DROP TABLE IF EXISTS "footers_legal" CASCADE;
  DROP TABLE IF EXISTS "footers_contact_address_locales" CASCADE;
  DROP TABLE IF EXISTS "footers_contact_address" CASCADE;
  DROP TABLE IF EXISTS "footers_columns_locales" CASCADE;
  DROP TABLE IF EXISTS "footers_columns" CASCADE;
  DROP TABLE IF EXISTS "footers_columns_links_locales" CASCADE;
  DROP TABLE IF EXISTS "footers_columns_links" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_locales" CASCADE;
  DROP TABLE IF EXISTS "_headers_v" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_quick_links_locales" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_quick_links" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_nav_locales" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_nav" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_nav_children_locales" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_nav_children" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_strip_locales" CASCADE;
  DROP TABLE IF EXISTS "_headers_v_version_strip" CASCADE;
  DROP TABLE IF EXISTS "headers_locales" CASCADE;
  DROP TABLE IF EXISTS "headers" CASCADE;
  DROP TABLE IF EXISTS "headers_quick_links_locales" CASCADE;
  DROP TABLE IF EXISTS "headers_quick_links" CASCADE;
  DROP TABLE IF EXISTS "headers_nav_locales" CASCADE;
  DROP TABLE IF EXISTS "headers_nav" CASCADE;
  DROP TABLE IF EXISTS "headers_nav_children_locales" CASCADE;
  DROP TABLE IF EXISTS "headers_nav_children" CASCADE;
  DROP TABLE IF EXISTS "headers_strip_locales" CASCADE;
  DROP TABLE IF EXISTS "headers_strip" CASCADE;
  DROP TYPE IF EXISTS "public"."enum_headers_site";
  DROP TYPE IF EXISTS "public"."enum_headers_status";
  DROP TYPE IF EXISTS "public"."enum__headers_v_version_site";
  DROP TYPE IF EXISTS "public"."enum__headers_v_version_status";
  DROP TYPE IF EXISTS "public"."enum__headers_v_published_locale";
  DROP TYPE IF EXISTS "public"."enum_footers_site";
  DROP TYPE IF EXISTS "public"."enum_footers_status";
  DROP TYPE IF EXISTS "public"."enum__footers_v_version_site";
  DROP TYPE IF EXISTS "public"."enum__footers_v_version_status";
  DROP TYPE IF EXISTS "public"."enum__footers_v_published_locale";`)
}
