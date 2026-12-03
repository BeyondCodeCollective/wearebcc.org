import { revalidatePath } from "next/cache";
import type { CollectionConfig } from "payload";
import { Hero } from "../blocks/Hero";
import { AudienceColumns } from "../blocks/AudienceColumns";
import { CardGrid } from "../blocks/CardGrid";
import { EventList } from "../blocks/EventList";
import { ImpactStats } from "../blocks/ImpactStats";
import { LogoWall } from "../blocks/LogoWall";
import { MediaSplit } from "../blocks/MediaSplit";
import { NextUp } from "../blocks/NextUp";
import { ProgramList } from "../blocks/ProgramList";
import { SignupSentence } from "../blocks/SignupSentence";
import { Statement } from "../blocks/Statement";
import { SITES } from "../sites";

/**
 * A page is a slug and an ordered list of blocks. Block slugs match the Payload
 * slugs GFX1000's pipeline/build_web.py tags on each comp section. Both sites share
 * this collection; a slug is unique within its site, so each site can have its own home.
 */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: { useAsTitle: "title", defaultColumns: ["title", "site", "slug", "updatedAt"] },
  indexes: [{ fields: ["site", "slug"], unique: true }],
  versions: { drafts: true },
  hooks: {
    // Home is prerendered, so a publish rebuilds it. Outside Next (the seed script) there is nothing to revalidate.
    afterChange: [
      ({ doc }) => {
        if (doc.site !== "bcc" || doc.slug !== "home" || doc._status !== "published") return;
        try {
          revalidatePath("/en");
        } catch {}
      },
    ],
  },
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "site",
      type: "select",
      required: true,
      defaultValue: "bcc",
      options: SITES,
      admin: { position: "sidebar", description: "The site this page is published on. Its brand comes with it." },
    },
    { name: "slug", type: "text", required: true, index: true },
    {
      name: "layout",
      type: "blocks",
      blocks: [Hero, NextUp, ProgramList, CardGrid, EventList, Statement, ImpactStats, MediaSplit, LogoWall, AudienceColumns, SignupSentence],
    },
  ],
};
