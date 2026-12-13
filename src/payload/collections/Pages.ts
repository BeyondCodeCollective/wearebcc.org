import type { CollectionConfig } from "payload";
import { readPublishedOrOwnSite, readVersionsOwnSite, createOwnSite, writeOwnSite } from "../access";
import { BeyondReadyHero } from "../blocks/BeyondReadyHero";
import { BeyondReadyRoles } from "../blocks/BeyondReadyRoles";
import { BeyondReadySkills } from "../blocks/BeyondReadySkills";
import { BeyondReadyWeek } from "../blocks/BeyondReadyWeek";
import { BeyondReadyWhy } from "../blocks/BeyondReadyWhy";
import { BeyondReadyFaq } from "../blocks/BeyondReadyFaq";
import { BeyondReadyJoin } from "../blocks/BeyondReadyJoin";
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
import { DonateFilm } from "../blocks/DonateFilm";
import { DonateGive } from "../blocks/DonateGive";
import { DonateQuestions } from "../blocks/DonateQuestions";
import { DonateStatement } from "../blocks/DonateStatement";
import { DonateWays } from "../blocks/DonateWays";
import { AudienceColumns } from "../blocks/AudienceColumns";
import { CardGrid } from "../blocks/CardGrid";
import { CentersBring } from "../blocks/CentersBring";
import { CentersHero } from "../blocks/CentersHero";
import { CentersInside } from "../blocks/CentersInside";
import { CentersJoin } from "../blocks/CentersJoin";
import { CentersLocations } from "../blocks/CentersLocations";
import { CentersQuote } from "../blocks/CentersQuote";
import { CentersStats } from "../blocks/CentersStats";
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
import { BTG_BLOCKS } from "../blocks/BeyondTheGame";
import { BtmClosing } from "../blocks/BtmClosing";
import { BtmHero } from "../blocks/BtmHero";
import { BtmWays } from "../blocks/BtmWays";
import { EventsHero } from "../blocks/EventsHero";
import { ImpactReportFrame } from "../blocks/ImpactReportFrame";
import { ImpactStats } from "../blocks/ImpactStats";
import { LogoWall } from "../blocks/LogoWall";
import { MediaSplit } from "../blocks/MediaSplit";
import { NextUp } from "../blocks/NextUp";
import { PartnerCompany } from "../blocks/PartnerCompany";
import { PartnerContact } from "../blocks/PartnerContact";
import { PartnerHero } from "../blocks/PartnerHero";
import { PartnerWho } from "../blocks/PartnerWho";
import { ProgramList } from "../blocks/ProgramList";
import { SessionList } from "../blocks/SessionList";
import { SignupSentence } from "../blocks/SignupSentence";
import { SignupBreadcrumb } from "../blocks/SignupBreadcrumb";
import { SignupForm } from "../blocks/SignupForm";
import { SignupSteps } from "../blocks/SignupSteps";
import { SignupTiles } from "../blocks/SignupTiles";
import { Statement } from "../blocks/Statement";
import { VolunteerClosing } from "../blocks/VolunteerClosing";
import { Glance } from "../blocks/Glance";
import { Faq } from "../blocks/Faq";
import { ClosingCta } from "../blocks/ClosingCta";
import { RichText } from "../blocks/RichText";
import { LegalDoc } from "../blocks/LegalDoc";
import { IMPACT_BLOCKS } from "../blocks/Impact";
import { LinkCard } from "../blocks/LinkCard";
import { TeamPage } from "../blocks/TeamPage";
import { CatalystPage } from "../blocks/CatalystPage";
import { ThreadBand } from "../blocks/ThreadBand";
import { VideoHero } from "../blocks/VideoHero";
import { StatsBand } from "../blocks/StatsBand";
import { NewsTeaser } from "../blocks/NewsTeaser";
import { CityMap, ProgramFinder } from "../blocks/ProgramFinder";
import { VolunteerHero } from "../blocks/VolunteerHero";
import { VolunteerWays } from "../blocks/VolunteerWays";
import { anchorField, localizeCopy, siteField, slugField } from "../fields";
import { previewUrl } from "../preview";
import { revalidateHooks } from "../sites";

const BLOCKS = [Hero, NextUp, ProgramList, CardGrid, EventList, Statement, ImpactStats, MediaSplit, LogoWall, AudienceColumns, SignupSentence,
  EventsHero, SessionList, EventArchive, EmailSignup,
  AboutHero, Founder, WhatWeDo, WhyHere, Team, Board, Council, Report, BuildWithUs,
  CentersHero, CentersLocations, CentersInside, CentersStats, CentersQuote, CentersJoin, CentersBring,
  ...BTG_BLOCKS,
  BtmHero, BtmWays, BtmClosing,
  CodeAlongHero, CodeAlongStreaming, CodeAlongStat, CodeAlongEpisodes, CodeAlongAbout, CodeAlongHosts, CodeAlongTeach, CodeAlongBeFirst,
  DonateGive, DonateStatement, DonateFilm, DonateWays, DonateQuestions,
  BeyondReadyHero, BeyondReadyRoles, BeyondReadySkills, BeyondReadyWeek, BeyondReadyWhy, BeyondReadyFaq, BeyondReadyJoin,
  ImpactReportFrame,
  ...IMPACT_BLOCKS,
  PartnerHero, PartnerCompany, PartnerWho, PartnerContact,
  SignupBreadcrumb, SignupForm, SignupSteps, SignupTiles,
  VolunteerHero, VolunteerWays, VolunteerClosing,
  // Generic blocks any page can use; they match GFX1000's glance, faq, cta, richtext and threadband.
  Glance, Faq, ClosingCta, RichText, ThreadBand,
  // Blocks first made for the bgc home.
  VideoHero, StatsBand, NewsTeaser, ProgramFinder, CityMap,
  // A long legal text (Privacy Notice, Terms of Use).
  LegalDoc, LinkCard,
  // Whole legacy pages that keep their own nav and footer (team, catalyst).
  TeamPage, CatalystPage];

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
  admin: { useAsTitle: "title", defaultColumns: ["title", "site", "slug", "updatedAt"], livePreview: { url: ({ data, locale }) => previewUrl("pages", data, locale?.code) }, preview: (data, { locale }) => previewUrl("pages", data, locale) },
  indexes: [{ fields: ["site", "slug"], unique: true }],
  access: { read: readPublishedOrOwnSite, readVersions: readVersionsOwnSite, create: createOwnSite, update: writeOwnSite, delete: writeOwnSite },
  // Autosave keeps a draft current while someone types, which is what the live preview reads.
  versions: { drafts: { autosave: { interval: 375 } } },
  hooks: revalidateHooks((doc) => [doc.slug === "home" ? "" : `/${doc.slug}`]),
  fields: localizeCopy([
    { name: "title", type: "text", required: true },
    siteField("The site this page is published on. Its brand comes with it."),
    slugField("The path after /en/ or /es/. Home is home."),
    { name: "description", type: "textarea", admin: { description: "For search results and link previews." } },
    {
      name: "navCurrent",
      type: "text",
      admin: { description: "The English label of the header item to mark as the current section, for example Programs. Leave empty when the page is a nav link itself." },
    },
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