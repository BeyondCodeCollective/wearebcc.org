import type { CollectionConfig } from "payload";
import { Hero } from "../blocks/Hero";
import { AudienceColumns } from "../blocks/AudienceColumns";
import { CardGrid } from "../blocks/CardGrid";
import { CodeAlongAbout } from "../blocks/CodeAlongAbout";
import { CodeAlongBeFirst } from "../blocks/CodeAlongBeFirst";
import { CodeAlongEpisodes } from "../blocks/CodeAlongEpisodes";
import { CodeAlongHero } from "../blocks/CodeAlongHero";
import { CodeAlongHosts } from "../blocks/CodeAlongHosts";
import { CodeAlongStat } from "../blocks/CodeAlongStat";
import { CodeAlongStreaming } from "../blocks/CodeAlongStreaming";
import { CodeAlongTeach } from "../blocks/CodeAlongTeach";
import { EmailSignup } from "../blocks/EmailSignup";
import { EventArchive } from "../blocks/EventArchive";
import { EventList } from "../blocks/EventList";
import { EventsHero } from "../blocks/EventsHero";
import { ImpactStats } from "../blocks/ImpactStats";
import { LogoWall } from "../blocks/LogoWall";
import { MediaSplit } from "../blocks/MediaSplit";
import { NextUp } from "../blocks/NextUp";
import { ProgramList } from "../blocks/ProgramList";
import { SessionList } from "../blocks/SessionList";
import { SignupSentence } from "../blocks/SignupSentence";
import { Statement } from "../blocks/Statement";
import { anchorField, localizeCopy, siteField, slugField } from "../fields";
import { THIS_SITE, revalidate } from "../sites";

const BLOCKS = [Hero, NextUp, ProgramList, CardGrid, EventList, Statement, ImpactStats, MediaSplit, LogoWall, AudienceColumns, SignupSentence,
  EventsHero, SessionList, EventArchive, EmailSignup,
  CodeAlongHero, CodeAlongStreaming, CodeAlongStat, CodeAlongEpisodes, CodeAlongAbout, CodeAlongHosts, CodeAlongTeach, CodeAlongBeFirst];

/**
 * A page is a slug and an ordered list of blocks, served at /en/<slug> and /es/<slug>
 * by src/app/[locale]/[...slug]. Block slugs match the Payload slugs GFX1000's
 * pipeline/build_web.py tags on each comp section. Both sites share this collection;
 * a slug is unique within its site, so each site can have its own home.
 *
 * A page is in Spanish once its Spanish version is published, which needs every required
 * field in Spanish. Until then /es/<slug> is not served (Home keeps the old Spanish Home).
 */
export const Pages: CollectionConfig = {
  slug: "pages",
  admin: { useAsTitle: "title", defaultColumns: ["title", "site", "slug", "updatedAt"] },
  indexes: [{ fields: ["site", "slug"], unique: true }],
  versions: { drafts: true },
  hooks: {
    afterChange: [
      async ({ doc }) => {
        if (doc.site !== THIS_SITE || doc._status !== "published") return;
        await revalidate([doc.slug === "home" ? "" : `/${doc.slug}`]);
      },
    ],
  },
  fields: localizeCopy([
    { name: "title", type: "text", required: true },
    siteField("The site this page is published on. Its brand comes with it."),
    slugField("The path after /en/ or /es/. Home is home."),
    { name: "description", type: "textarea", admin: { description: "For search results and link previews." } },
    {
      name: "footerLinks",
      type: "array",
      admin: { description: "Links this page adds to the end of the footer's last column." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "external", type: "checkbox" },
      ],
    },
    {
      name: "layout",
      type: "blocks",
      blocks: BLOCKS.map((block) => ({ ...block, fields: [...block.fields, anchorField] })),
    },
  ]),
};
