import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_legal_doc_items_kind" AS ENUM('heading', 'subheading', 'paragraph', 'bullet');
  CREATE TYPE "public"."enum__pages_v_blocks_legal_doc_items_kind" AS ENUM('heading', 'subheading', 'paragraph', 'bullet');
  CREATE TABLE "pages_blocks_legal_doc_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"kind" "enum_pages_blocks_legal_doc_items_kind" DEFAULT 'paragraph'
  );
  
  CREATE TABLE "pages_blocks_legal_doc_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_legal_doc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_legal_doc_locales" (
  	"label" varchar DEFAULT '[ LEGAL ]',
  	"title" varchar,
  	"updated" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_link_card_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" varchar NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "pages_blocks_link_card_links_locales" (
  	"label" varchar,
  	"blurb" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "pages_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "pages_blocks_link_card_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"questions" varchar,
  	"email" varchar,
  	"qr_title" varchar,
  	"qr_body" varchar,
  	"qr_alt" varchar,
  	"qr_image" varchar,
  	"qr_href" varchar,
  	"donate_label" varchar,
  	"donate_href" varchar,
  	"footer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_legal_doc_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"kind" "enum__pages_v_blocks_legal_doc_items_kind" DEFAULT 'paragraph',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_legal_doc_items_locales" (
  	"text" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_legal_doc" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_legal_doc_locales" (
  	"label" varchar DEFAULT '[ LEGAL ]',
  	"title" varchar,
  	"updated" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_link_card_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_card_links_locales" (
  	"label" varchar,
  	"blurb" varchar,
  	"href" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_pages_v_blocks_link_card" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_path" text NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"anchor" varchar,
  	"_uuid" varchar,
  	"block_name" varchar
  );
  
  CREATE TABLE "_pages_v_blocks_link_card_locales" (
  	"headline" varchar,
  	"lede" varchar,
  	"questions" varchar,
  	"email" varchar,
  	"qr_title" varchar,
  	"qr_body" varchar,
  	"qr_alt" varchar,
  	"qr_image" varchar,
  	"qr_href" varchar,
  	"donate_label" varchar,
  	"donate_href" varchar,
  	"footer" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "pages_blocks_legal_doc_items" ADD CONSTRAINT "pages_blocks_legal_doc_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_legal_doc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_legal_doc_items_locales" ADD CONSTRAINT "pages_blocks_legal_doc_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_legal_doc_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_legal_doc" ADD CONSTRAINT "pages_blocks_legal_doc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_legal_doc_locales" ADD CONSTRAINT "pages_blocks_legal_doc_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_legal_doc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card_links" ADD CONSTRAINT "pages_blocks_link_card_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card_links_locales" ADD CONSTRAINT "pages_blocks_link_card_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_card_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card" ADD CONSTRAINT "pages_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "pages_blocks_link_card_locales" ADD CONSTRAINT "pages_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."pages_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal_doc_items" ADD CONSTRAINT "_pages_v_blocks_legal_doc_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_legal_doc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal_doc_items_locales" ADD CONSTRAINT "_pages_v_blocks_legal_doc_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_legal_doc_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal_doc" ADD CONSTRAINT "_pages_v_blocks_legal_doc_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_legal_doc_locales" ADD CONSTRAINT "_pages_v_blocks_legal_doc_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_legal_doc"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card_links" ADD CONSTRAINT "_pages_v_blocks_link_card_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card_links_locales" ADD CONSTRAINT "_pages_v_blocks_link_card_links_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_card_links"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card" ADD CONSTRAINT "_pages_v_blocks_link_card_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_pages_v_blocks_link_card_locales" ADD CONSTRAINT "_pages_v_blocks_link_card_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_pages_v_blocks_link_card"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "pages_blocks_legal_doc_items_order_idx" ON "pages_blocks_legal_doc_items" USING btree ("_order");
  CREATE INDEX "pages_blocks_legal_doc_items_parent_id_idx" ON "pages_blocks_legal_doc_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_legal_doc_items_locales_locale_parent_id_unique" ON "pages_blocks_legal_doc_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_legal_doc_items_locales_parent_id_idx" ON "pages_blocks_legal_doc_items_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_legal_doc_order_idx" ON "pages_blocks_legal_doc" USING btree ("_order");
  CREATE INDEX "pages_blocks_legal_doc_parent_id_idx" ON "pages_blocks_legal_doc" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_legal_doc_path_idx" ON "pages_blocks_legal_doc" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_legal_doc_locales_locale_parent_id_unique" ON "pages_blocks_legal_doc_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_legal_doc_locales_parent_id_idx" ON "pages_blocks_legal_doc_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_card_links_order_idx" ON "pages_blocks_link_card_links" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_card_links_parent_id_idx" ON "pages_blocks_link_card_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "pages_blocks_link_card_links_locales_locale_parent_id_unique" ON "pages_blocks_link_card_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_link_card_links_locales_parent_id_idx" ON "pages_blocks_link_card_links_locales" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_card_order_idx" ON "pages_blocks_link_card" USING btree ("_order");
  CREATE INDEX "pages_blocks_link_card_parent_id_idx" ON "pages_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "pages_blocks_link_card_path_idx" ON "pages_blocks_link_card" USING btree ("_path");
  CREATE UNIQUE INDEX "pages_blocks_link_card_locales_locale_parent_id_unique" ON "pages_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "pages_blocks_link_card_locales_parent_id_idx" ON "pages_blocks_link_card_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_doc_items_order_idx" ON "_pages_v_blocks_legal_doc_items" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_legal_doc_items_parent_id_idx" ON "_pages_v_blocks_legal_doc_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_legal_doc_items_locales_locale_parent_id_uni" ON "_pages_v_blocks_legal_doc_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_doc_items_locales_parent_id_idx" ON "_pages_v_blocks_legal_doc_items_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_doc_order_idx" ON "_pages_v_blocks_legal_doc" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_legal_doc_parent_id_idx" ON "_pages_v_blocks_legal_doc" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_doc_path_idx" ON "_pages_v_blocks_legal_doc" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_legal_doc_locales_locale_parent_id_unique" ON "_pages_v_blocks_legal_doc_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_legal_doc_locales_parent_id_idx" ON "_pages_v_blocks_legal_doc_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_card_links_order_idx" ON "_pages_v_blocks_link_card_links" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_card_links_parent_id_idx" ON "_pages_v_blocks_link_card_links" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_card_links_locales_locale_parent_id_uni" ON "_pages_v_blocks_link_card_links_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_link_card_links_locales_parent_id_idx" ON "_pages_v_blocks_link_card_links_locales" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_card_order_idx" ON "_pages_v_blocks_link_card" USING btree ("_order");
  CREATE INDEX "_pages_v_blocks_link_card_parent_id_idx" ON "_pages_v_blocks_link_card" USING btree ("_parent_id");
  CREATE INDEX "_pages_v_blocks_link_card_path_idx" ON "_pages_v_blocks_link_card" USING btree ("_path");
  CREATE UNIQUE INDEX "_pages_v_blocks_link_card_locales_locale_parent_id_unique" ON "_pages_v_blocks_link_card_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_pages_v_blocks_link_card_locales_parent_id_idx" ON "_pages_v_blocks_link_card_locales" USING btree ("_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "pages_blocks_legal_doc_items" CASCADE;
  DROP TABLE "pages_blocks_legal_doc_items_locales" CASCADE;
  DROP TABLE "pages_blocks_legal_doc" CASCADE;
  DROP TABLE "pages_blocks_legal_doc_locales" CASCADE;
  DROP TABLE "pages_blocks_link_card_links" CASCADE;
  DROP TABLE "pages_blocks_link_card_links_locales" CASCADE;
  DROP TABLE "pages_blocks_link_card" CASCADE;
  DROP TABLE "pages_blocks_link_card_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_legal_doc_items" CASCADE;
  DROP TABLE "_pages_v_blocks_legal_doc_items_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_legal_doc" CASCADE;
  DROP TABLE "_pages_v_blocks_legal_doc_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_link_card_links" CASCADE;
  DROP TABLE "_pages_v_blocks_link_card_links_locales" CASCADE;
  DROP TABLE "_pages_v_blocks_link_card" CASCADE;
  DROP TABLE "_pages_v_blocks_link_card_locales" CASCADE;
  DROP TYPE "public"."enum_pages_blocks_legal_doc_items_kind";
  DROP TYPE "public"."enum__pages_v_blocks_legal_doc_items_kind";`)
}
