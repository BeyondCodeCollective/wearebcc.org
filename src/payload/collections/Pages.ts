import type { CollectionConfig } from "payload";
import { Hero } from "../blocks/Hero";
import { AboutHero } from "../blocks/AboutHero";
import { Founder } from "../blocks/Founder";
import { WhatWeDo } from "../blocks/WhatWeDo";
import { WhyHere } from "../blocks/WhyHere";
import { Team } from "../blocks/Team";
import { Board } from "../blocks/Board";
import { Council } from "../blocks/Council";
import { Report } from "../blocks/Report";
import { BuildWithUs } from "../blocks/BuildWithUs";
import { PartnerHero } from "../blocks/PartnerHero";
import { Company } from "../blocks/Company";
import { WhoFor } from "../blocks/WhoFor";
import { PartnerContact } from "../blocks/PartnerContact";
import { BeyondHero } from "../blocks/BeyondHero";
import { RolePicker } from "../blocks/RolePicker";
import { BeyondSkills } from "../blocks/BeyondSkills";
import { BeyondWeek } from "../blocks/BeyondWeek";
import { BeyondWhy } from "../blocks/BeyondWhy";
import { BeyondFaq } from "../blocks/BeyondFaq";
import { BeyondJoin } from "../blocks/BeyondJoin";
import { CentersHero } from "../blocks/CentersHero";
import { CentersLocations } from "../blocks/CentersLocations";
import { CentersInside } from "../blocks/CentersInside";
import { CentersStats } from "../blocks/CentersStats";
import { CentersQuote } from "../blocks/CentersQuote";
import { CentersJoin } from "../blocks/CentersJoin";
import { CentersBring } from "../blocks/CentersBring";
import { GameHero } from "../blocks/GameHero";
import { GameGlance } from "../blocks/GameGlance";
import { GameStages } from "../blocks/GameStages";
import { GamePath } from "../blocks/GamePath";
import { GameStory } from "../blocks/GameStory";
import { GameTeam } from "../blocks/GameTeam";
import { GameApply } from "../blocks/GameApply";
import { AudienceColumns } from "../blocks/AudienceColumns";
import { CardGrid } from "../blocks/CardGrid";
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
  EventsHero, SessionList, EventArchive, EmailSignup, AboutHero, Founder, WhatWeDo, WhyHere, Team, Board, Council, Report, BuildWithUs,
  PartnerHero, Company, WhoFor, PartnerContact, BeyondHero, RolePicker, BeyondSkills, BeyondWeek, BeyondWhy, BeyondFaq, BeyondJoin,
  CentersHero, CentersLocations, CentersInside, CentersStats, CentersQuote, CentersJoin, CentersBring,
  GameHero, GameGlance, GameStages, GamePath, GameStory, GameTeam, GameApply];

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
