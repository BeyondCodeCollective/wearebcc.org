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
  Surface,
} from "./types";
import type { WaysContent } from "./donate.types";
import type { SimplePageContent } from "./simple.types";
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
  | Section<"btmHero", BtmHeroContent>
  | Section<"btmWays", WaysContent & { surface: Surface }>
  | Section<"btmClosing", SimplePageContent["closing"]>;

/** A page made of blocks: the chrome and its sections in order. */
export type BlocksPageContent = PageChrome & { blocks: SectionBlock[] };
