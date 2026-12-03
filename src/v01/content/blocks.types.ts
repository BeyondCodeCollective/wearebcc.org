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
  SignupSentenceContent,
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
  BeyondReadyHeroContent,
  BeyondReadyJoinContent,
  BeyondReadyRolesContent,
  BeyondReadySkillsContent,
  BeyondReadyWeekContent,
  BeyondReadyWhyContent,
} from "./beyondReady.types";
import type {
  BeyondTheGameApplyContent,
  BeyondTheGameGlanceContent,
  BeyondTheGameHeroContent,
  BeyondTheGamePathContent,
  BeyondTheGameStagesContent,
  BeyondTheGameStoryContent,
  BeyondTheGameTeamContent,
} from "./beyondTheGame.types";
import type {
  CentersBringContent,
  CentersHeroContent,
  CentersInsideContent,
  CentersJoinContent,
  CentersLocationsContent,
  CentersQuoteContent,
  CentersStatsContent,
} from "./centers.types";
import type { FaqContent } from "../sections/beyondShared/Faq";
import type { PartnerPageContent } from "./partner.types";
import type { ArchiveContent, EventListContent, EventsHeroContent, NeverMissContent, SessionEvent } from "./events.types";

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
  | Section<"partnerHero", PartnerPageContent["hero"]>
  | Section<"company", PartnerPageContent["company"]>
  | Section<"whoFor", PartnerPageContent["who"]>
  | Section<"partnerContact", PartnerPageContent["contact"]>
  | Section<"beyondHero", BeyondReadyHeroContent>
  | Section<"rolePicker", BeyondReadyRolesContent>
  | Section<"beyondSkills", BeyondReadySkillsContent>
  | Section<"beyondWeek", BeyondReadyWeekContent>
  | Section<"beyondWhy", BeyondReadyWhyContent>
  | Section<"beyondFaq", FaqContent>
  | Section<"beyondJoin", BeyondReadyJoinContent>
  | Section<"centersHero", CentersHeroContent>
  | Section<"centersLocations", CentersLocationsContent>
  | Section<"centersInside", CentersInsideContent>
  | Section<"centersStats", CentersStatsContent>
  | Section<"centersQuote", CentersQuoteContent>
  | Section<"centersJoin", CentersJoinContent>
  | Section<"centersBring", CentersBringContent>
  | Section<"gameHero", BeyondTheGameHeroContent>
  | Section<"gameGlance", BeyondTheGameGlanceContent>
  | Section<"gameStages", BeyondTheGameStagesContent>
  | Section<"gamePath", BeyondTheGamePathContent>
  | Section<"gameStory", BeyondTheGameStoryContent>
  | Section<"gameTeam", BeyondTheGameTeamContent>
  | Section<"gameApply", BeyondTheGameApplyContent>;

/** A page made of blocks: the chrome and its sections in order. */
export type BlocksPageContent = PageChrome & { blocks: SectionBlock[] };
