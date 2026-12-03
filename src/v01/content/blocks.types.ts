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
import type { DonatePageContent } from "./donate.types";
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
  | Section<"donateGive", DonatePageContent["give"]>
  | Section<"donateStatement", DonatePageContent["statement"]>
  | Section<"donateFilm", DonatePageContent["video"]>
  | Section<"donateWays", DonatePageContent["ways"]>
  | Section<"donateQuestions", DonatePageContent["questions"]>;

/** A page made of blocks: the chrome and its sections in order. */
export type BlocksPageContent = PageChrome & { blocks: SectionBlock[] };
