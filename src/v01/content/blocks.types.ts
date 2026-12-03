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
  | Section<"signup", SignupSentenceContent>;

/** A page made of blocks: the chrome and its sections in order. */
export type BlocksPageContent = PageChrome & { blocks: SectionBlock[] };
