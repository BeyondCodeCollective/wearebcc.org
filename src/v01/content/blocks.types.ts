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
  BeyondReadyHeroContent,
  BeyondReadyJoinContent,
  BeyondReadyRolesContent,
  BeyondReadySkillsContent,
  BeyondReadyWeekContent,
  BeyondReadyWhyContent,
} from "./beyondReady.types";
import type { FaqContent } from "../sections/beyondShared/Faq";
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
  | Section<"beyondReadyHero", BeyondReadyHeroContent>
  | Section<"beyondReadyRoles", BeyondReadyRolesContent>
  | Section<"beyondReadySkills", BeyondReadySkillsContent>
  | Section<"beyondReadyWeek", BeyondReadyWeekContent>
  | Section<"beyondReadyWhy", BeyondReadyWhyContent>
  | Section<"beyondReadyFaq", FaqContent>
  | Section<"beyondReadyJoin", BeyondReadyJoinContent>;

/** A page made of blocks: the chrome and its sections in order. */
export type BlocksPageContent = PageChrome & { blocks: SectionBlock[] };
