import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_pages_blocks_hero_surface" AS ENUM('paper', 'paper-warm', 'peach', 'lemon');
  CREATE TYPE "public"."enum__pages_v_blocks_hero_surface" AS ENUM('paper', 'paper-warm', 'peach', 'lemon');
  ALTER TYPE "public"."enum_pages_blocks_card_grid_cards_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum_pages_blocks_what_we_do_cards_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum_pages_blocks_btm_ways_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum_pages_blocks_volunteer_ways_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum_pages_blocks_closing_cta_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum_pages_blocks_rich_text_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum__pages_v_blocks_card_grid_cards_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum__pages_v_blocks_what_we_do_cards_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum__pages_v_blocks_btm_ways_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum__pages_v_blocks_volunteer_ways_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum__pages_v_blocks_closing_cta_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TYPE "public"."enum__pages_v_blocks_rich_text_surface" ADD VALUE 'dark-cobalt' BEFORE 'lemon';
  ALTER TABLE "pages_blocks_hero" ADD COLUMN "surface" "enum_pages_blocks_hero_surface" DEFAULT 'paper';
  ALTER TABLE "pages_blocks_hero_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "pages_blocks_card_grid_cards_locales" ADD COLUMN "label" varchar;
  ALTER TABLE "pages_blocks_card_grid_cards_locales" ADD COLUMN "text" varchar;
  ALTER TABLE "_pages_v_blocks_hero" ADD COLUMN "surface" "enum__pages_v_blocks_hero_surface" DEFAULT 'paper';
  ALTER TABLE "_pages_v_blocks_hero_locales" ADD COLUMN "eyebrow" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" ADD COLUMN "label" varchar;
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" ADD COLUMN "text" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "pages_blocks_card_grid_cards" ALTER COLUMN "surface" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_card_grid_cards_surface";
  CREATE TYPE "public"."enum_pages_blocks_card_grid_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "pages_blocks_card_grid_cards" ALTER COLUMN "surface" SET DATA TYPE "public"."enum_pages_blocks_card_grid_cards_surface" USING "surface"::"public"."enum_pages_blocks_card_grid_cards_surface";
  ALTER TABLE "pages_blocks_what_we_do_cards" ALTER COLUMN "surface" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_what_we_do_cards_surface";
  CREATE TYPE "public"."enum_pages_blocks_what_we_do_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "pages_blocks_what_we_do_cards" ALTER COLUMN "surface" SET DATA TYPE "public"."enum_pages_blocks_what_we_do_cards_surface" USING "surface"::"public"."enum_pages_blocks_what_we_do_cards_surface";
  ALTER TABLE "pages_blocks_btm_ways" ALTER COLUMN "surface" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_btm_ways" ALTER COLUMN "surface" SET DEFAULT 'paper-warm'::text;
  DROP TYPE "public"."enum_pages_blocks_btm_ways_surface";
  CREATE TYPE "public"."enum_pages_blocks_btm_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "pages_blocks_btm_ways" ALTER COLUMN "surface" SET DEFAULT 'paper-warm'::"public"."enum_pages_blocks_btm_ways_surface";
  ALTER TABLE "pages_blocks_btm_ways" ALTER COLUMN "surface" SET DATA TYPE "public"."enum_pages_blocks_btm_ways_surface" USING "surface"::"public"."enum_pages_blocks_btm_ways_surface";
  ALTER TABLE "pages_blocks_volunteer_ways" ALTER COLUMN "surface" SET DATA TYPE text;
  DROP TYPE "public"."enum_pages_blocks_volunteer_ways_surface";
  CREATE TYPE "public"."enum_pages_blocks_volunteer_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "pages_blocks_volunteer_ways" ALTER COLUMN "surface" SET DATA TYPE "public"."enum_pages_blocks_volunteer_ways_surface" USING "surface"::"public"."enum_pages_blocks_volunteer_ways_surface";
  ALTER TABLE "pages_blocks_closing_cta" ALTER COLUMN "surface" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_closing_cta" ALTER COLUMN "surface" SET DEFAULT 'lemon'::text;
  DROP TYPE "public"."enum_pages_blocks_closing_cta_surface";
  CREATE TYPE "public"."enum_pages_blocks_closing_cta_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "pages_blocks_closing_cta" ALTER COLUMN "surface" SET DEFAULT 'lemon'::"public"."enum_pages_blocks_closing_cta_surface";
  ALTER TABLE "pages_blocks_closing_cta" ALTER COLUMN "surface" SET DATA TYPE "public"."enum_pages_blocks_closing_cta_surface" USING "surface"::"public"."enum_pages_blocks_closing_cta_surface";
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "surface" SET DATA TYPE text;
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "surface" SET DEFAULT 'paper'::text;
  DROP TYPE "public"."enum_pages_blocks_rich_text_surface";
  CREATE TYPE "public"."enum_pages_blocks_rich_text_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "surface" SET DEFAULT 'paper'::"public"."enum_pages_blocks_rich_text_surface";
  ALTER TABLE "pages_blocks_rich_text" ALTER COLUMN "surface" SET DATA TYPE "public"."enum_pages_blocks_rich_text_surface" USING "surface"::"public"."enum_pages_blocks_rich_text_surface";
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ALTER COLUMN "surface" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_card_grid_cards_surface";
  CREATE TYPE "public"."enum__pages_v_blocks_card_grid_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "_pages_v_blocks_card_grid_cards" ALTER COLUMN "surface" SET DATA TYPE "public"."enum__pages_v_blocks_card_grid_cards_surface" USING "surface"::"public"."enum__pages_v_blocks_card_grid_cards_surface";
  ALTER TABLE "_pages_v_blocks_what_we_do_cards" ALTER COLUMN "surface" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_what_we_do_cards_surface";
  CREATE TYPE "public"."enum__pages_v_blocks_what_we_do_cards_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "_pages_v_blocks_what_we_do_cards" ALTER COLUMN "surface" SET DATA TYPE "public"."enum__pages_v_blocks_what_we_do_cards_surface" USING "surface"::"public"."enum__pages_v_blocks_what_we_do_cards_surface";
  ALTER TABLE "_pages_v_blocks_btm_ways" ALTER COLUMN "surface" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_btm_ways" ALTER COLUMN "surface" SET DEFAULT 'paper-warm'::text;
  DROP TYPE "public"."enum__pages_v_blocks_btm_ways_surface";
  CREATE TYPE "public"."enum__pages_v_blocks_btm_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "_pages_v_blocks_btm_ways" ALTER COLUMN "surface" SET DEFAULT 'paper-warm'::"public"."enum__pages_v_blocks_btm_ways_surface";
  ALTER TABLE "_pages_v_blocks_btm_ways" ALTER COLUMN "surface" SET DATA TYPE "public"."enum__pages_v_blocks_btm_ways_surface" USING "surface"::"public"."enum__pages_v_blocks_btm_ways_surface";
  ALTER TABLE "_pages_v_blocks_volunteer_ways" ALTER COLUMN "surface" SET DATA TYPE text;
  DROP TYPE "public"."enum__pages_v_blocks_volunteer_ways_surface";
  CREATE TYPE "public"."enum__pages_v_blocks_volunteer_ways_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "_pages_v_blocks_volunteer_ways" ALTER COLUMN "surface" SET DATA TYPE "public"."enum__pages_v_blocks_volunteer_ways_surface" USING "surface"::"public"."enum__pages_v_blocks_volunteer_ways_surface";
  ALTER TABLE "_pages_v_blocks_closing_cta" ALTER COLUMN "surface" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_closing_cta" ALTER COLUMN "surface" SET DEFAULT 'lemon'::text;
  DROP TYPE "public"."enum__pages_v_blocks_closing_cta_surface";
  CREATE TYPE "public"."enum__pages_v_blocks_closing_cta_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "_pages_v_blocks_closing_cta" ALTER COLUMN "surface" SET DEFAULT 'lemon'::"public"."enum__pages_v_blocks_closing_cta_surface";
  ALTER TABLE "_pages_v_blocks_closing_cta" ALTER COLUMN "surface" SET DATA TYPE "public"."enum__pages_v_blocks_closing_cta_surface" USING "surface"::"public"."enum__pages_v_blocks_closing_cta_surface";
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "surface" SET DATA TYPE text;
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "surface" SET DEFAULT 'paper'::text;
  DROP TYPE "public"."enum__pages_v_blocks_rich_text_surface";
  CREATE TYPE "public"."enum__pages_v_blocks_rich_text_surface" AS ENUM('paper', 'paper-warm', 'ink', 'navy', 'cobalt', 'lemon', 'forest', 'crimson', 'peach');
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "surface" SET DEFAULT 'paper'::"public"."enum__pages_v_blocks_rich_text_surface";
  ALTER TABLE "_pages_v_blocks_rich_text" ALTER COLUMN "surface" SET DATA TYPE "public"."enum__pages_v_blocks_rich_text_surface" USING "surface"::"public"."enum__pages_v_blocks_rich_text_surface";
  ALTER TABLE "pages_blocks_hero" DROP COLUMN "surface";
  ALTER TABLE "pages_blocks_hero_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "pages_blocks_card_grid_cards_locales" DROP COLUMN "label";
  ALTER TABLE "pages_blocks_card_grid_cards_locales" DROP COLUMN "text";
  ALTER TABLE "_pages_v_blocks_hero" DROP COLUMN "surface";
  ALTER TABLE "_pages_v_blocks_hero_locales" DROP COLUMN "eyebrow";
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" DROP COLUMN "label";
  ALTER TABLE "_pages_v_blocks_card_grid_cards_locales" DROP COLUMN "text";
  DROP TYPE "public"."enum_pages_blocks_hero_surface";
  DROP TYPE "public"."enum__pages_v_blocks_hero_surface";`)
}
