import type {
  AboutContent,
  EventsContent,
  FilmContent,
  HeroContent,
  ImpactContent,
  NextUpContent,
  PageChrome,
  PartnerCtaContent,
  PartnersStripContent,
  PathsContent,
  ProgramsContent,
  SignupContent,
  SignupSentenceContent,
  Surface,
} from "./types";
import type {
  AboutHeroContent,
  BoardContent,
  BuildWithUsContent,
  CouncilContent,
  FounderContent,
  ReportContent,
  TeamContent,
  WhatWeDoContent,
  WhyHereContent,
} from "./about.types";
import type {
  CentersBringContent,
  CentersHeroContent,
  CentersInsideContent,
  CentersJoinContent,
  CentersLocationsContent,
  CentersQuoteContent,
  CentersStatsContent,
} from "./centers.types";
import type {
  BeyondTheGameApplyContent,
  BeyondTheGameGlanceContent,
  BeyondTheGameHeroContent,
  BeyondTheGamePathContent,
  BeyondTheGameStagesContent,
  BeyondTheGameStoryContent,
  BeyondTheGameTeamContent,
} from "./beyondTheGame.types";
import type { FaqContent } from "../sections/beyondShared/Faq";
import type { ClosingCtaContent } from "../sections/generic/ClosingCta";
import type { LinkCardContent } from "@/components/link-card";
import type { LegalDocContent } from "../sections/generic/LegalDoc";
import type { RichTextContent } from "../sections/generic/RichText";
import type { ThreadBandContent } from "../sections/generic/ThreadBand";
import type { VideoHeroContent } from "../sections/generic/VideoHero";
import type { StatsBandContent } from "../sections/generic/StatsBand";
import type { NewsTeaserContent } from "../sections/generic/NewsTeaser";
import type { ProgramFinderContent } from "../sections/generic/ProgramFinder";
import type { CityMapContent } from "../sections/generic/CityMap";
import type { WaysContent } from "./donate.types";
import type { SimplePageContent } from "./simple.types";
import type {
  AboutShowContent,
  BeFirstContent,
  CodeAlongHeroContent,
  EpisodesContent,
  HostsContent,
  NowStreamingContent,
  StatContent,
  TeachContent,
} from "./codeAlong.types";
import type { DonatePageContent } from "./donate.types";
import type { ProgramWaitlistContent } from "./types";
import type {
  BeyondReadyHeroContent,
  BeyondReadyJoinContent,
  BeyondReadyRolesContent,
  BeyondReadySkillsContent,
  BeyondReadyWeekContent,
  BeyondReadyWhyContent,
  BeyondReadyProofContent,
  BeyondReadyFacilitatorContent,
} from "./beyondReady.types";
import type { ImpactReportContent } from "./impactReport";
import type { FreePartnersContent, ImpactHeroContent, NetworkContent, QuotesContent, StoriesContent } from "./impact.types";
import type { PartnerPageContent } from "./partner.types";
import type { SignupPageContent } from "./signup.types";
import type { ArchiveContent, EventListContent, EventsHeroContent, NeverMissContent, SessionEvent } from "./events.types";

/** Beyond the Music's opener: the Simple page's hero, buttons and photo. */
export type BtmHeroContent = {
  hero: SimplePageContent["hero"];
  actions?: SimplePageContent["actions"];
  image?: SimplePageContent["image"];
};

type Section<Type extends string, Content> = {
  type: Type;
  /** Stable React key: the block's id in the CMS. */
  key: string;
  /** The section's id on the page, for #links. */
  id?: string;
  content: Content;
};

/** One section of a page built from CMS blocks, in the shape its v0.1 component takes. */
export type SectionBlock =
  | Section<"hero", HeroContent>
  | Section<"nextUp", NextUpContent>
  | Section<"programs", ProgramsContent>
  | Section<"paths", PathsContent>
  | Section<"events", EventsContent>
  | Section<"about", AboutContent>
  | Section<"impact", ImpactContent>
  | Section<"film", FilmContent>
  | Section<"partners", PartnersStripContent>
  | Section<"partnerCta", PartnerCtaContent>
  | Section<"signup", SignupSentenceContent>
  | Section<"eventsHero", EventsHeroContent & { sessions: SessionEvent[] }>
  | Section<"sessionList", EventListContent & { sessions: SessionEvent[] }>
  | Section<"archive", ArchiveContent>
  | Section<"neverMiss", NeverMissContent>
  | Section<"aboutHero", AboutHeroContent>
  | Section<"founder", FounderContent>
  | Section<"whatWeDo", WhatWeDoContent>
  | Section<"whyHere", WhyHereContent>
  | Section<"team", TeamContent>
  | Section<"board", BoardContent>
  | Section<"council", CouncilContent>
  | Section<"report", ReportContent>
  | Section<"buildWithUs", BuildWithUsContent>
  | Section<"centersHero", CentersHeroContent>
  | Section<"centersLocations", CentersLocationsContent>
  | Section<"centersInside", CentersInsideContent>
  | Section<"centersStats", CentersStatsContent>
  | Section<"centersQuote", CentersQuoteContent>
  | Section<"centersJoin", CentersJoinContent>
  | Section<"centersBring", CentersBringContent>
  | Section<"btgHero", BeyondTheGameHeroContent>
  | Section<"btgGlance", BeyondTheGameGlanceContent>
  | Section<"btgStages", BeyondTheGameStagesContent>
  | Section<"btgPath", BeyondTheGamePathContent>
  | Section<"btgStory", BeyondTheGameStoryContent>
  | Section<"btgTeam", BeyondTheGameTeamContent>
  | Section<"btgFaq", FaqContent>
  | Section<"btgApply", BeyondTheGameApplyContent>
  | Section<"btmHero", BtmHeroContent>
  | Section<"btmWays", WaysContent & { surface: Surface }>
  | Section<"btmClosing", SimplePageContent["closing"]>
  | Section<"codeAlongHero", CodeAlongHeroContent>
  | Section<"codeAlongStreaming", NowStreamingContent>
  | Section<"codeAlongStat", StatContent>
  | Section<"codeAlongEpisodes", EpisodesContent>
  | Section<"codeAlongAbout", AboutShowContent>
  | Section<"codeAlongHosts", HostsContent>
  | Section<"codeAlongTeach", TeachContent>
  | Section<"codeAlongBeFirst", BeFirstContent>
  | Section<"donateGive", DonatePageContent["give"]>
  | Section<"donateStatement", DonatePageContent["statement"]>
  | Section<"donateFilm", DonatePageContent["video"]>
  | Section<"donateWays", DonatePageContent["ways"]>
  | Section<"donateQuestions", DonatePageContent["questions"]>
  | Section<"beyondReadyHero", BeyondReadyHeroContent>
  | Section<"beyondReadyProof", BeyondReadyProofContent>
  | Section<"beyondReadyFacilitator", BeyondReadyFacilitatorContent>
  | Section<"beyondReadyRoles", BeyondReadyRolesContent>
  | Section<"beyondReadySkills", BeyondReadySkillsContent>
  | Section<"beyondReadyWeek", BeyondReadyWeekContent>
  | Section<"beyondReadyWhy", BeyondReadyWhyContent>
  | Section<"beyondReadyFaq", FaqContent>
  | Section<"beyondReadyJoin", BeyondReadyJoinContent>
  | Section<"programWaitlist", ProgramWaitlistContent>
  | Section<"impactReportFrame", ImpactReportContent["report"]>
  | Section<"impactHero", ImpactHeroContent>
  | Section<"impactNetwork", NetworkContent>
  | Section<"impactStories", StoriesContent>
  | Section<"impactQuotes", QuotesContent>
  | Section<"impactPartners", FreePartnersContent>
  | Section<"partnerHero", PartnerPageContent["hero"]>
  | Section<"partnerCompany", PartnerPageContent["company"]>
  | Section<"partnerWho", PartnerPageContent["who"]>
  | Section<"partnerContact", PartnerPageContent["contact"]>
  | Section<"signupBreadcrumb", SignupPageContent["breadcrumb"]>
  | Section<"signupForm", SignupContent>
  | Section<"signupSteps", NonNullable<SignupPageContent["next"]>>
  | Section<"signupTiles", { tiles: SignupPageContent["tiles"] }>
  | Section<"volunteerHero", Pick<SimplePageContent, "hero" | "actions">>
  | Section<"volunteerWays", WaysContent & { surface: Surface }>
  | Section<"volunteerClosing", SimplePageContent["closing"]>
  | Section<"glance", BeyondTheGameGlanceContent>
  | Section<"faq", FaqContent>
  | Section<"closingCta", ClosingCtaContent>
  | Section<"richText", RichTextContent>
  | Section<"threadBand", ThreadBandContent>
  | Section<"videoHero", VideoHeroContent>
  | Section<"statsBand", StatsBandContent>
  | Section<"newsTeaser", NewsTeaserContent>
  | Section<"programFinder", ProgramFinderContent>
  | Section<"cityMap", CityMapContent>
  | Section<"legalDoc", LegalDocContent>
  | Section<"linkCard", LinkCardContent>;

/** A page made of blocks: the chrome and its sections in order. */
export type BlocksPageContent = PageChrome & { blocks: SectionBlock[] };