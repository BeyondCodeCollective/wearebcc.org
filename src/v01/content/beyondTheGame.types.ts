import type { FaqContent } from "../sections/beyondShared/Faq";
import type { ImageRef, LinkRef, PageChrome, ProgramWaitlistContent, Timed } from "./types";

export type BeyondTheGameHeroContent = {
  breadcrumb: { links: LinkRef[]; current: string };
  badge: string;
  /** Lines of the white part of the headline, then the lemon part. */
  headline: { lines: string[]; accent: string };
  lede: { strong: string; rest: string };
  primary: LinkRef;
  /** When set, the email sign-up takes the place of the primary button. */
  signup?: ProgramWaitlistContent;
  secondary: LinkRef;
  /** The film: a muted loop behind the hero and a "Watch the video" button that opens the full film. */
  film?: {
    /** The full film, played with sound in the lightbox. */
    src: string;
    poster: ImageRef;
    dialogLabel: string;
    label: string;
    length: string;
    /** The silent loop behind the hero: a full-size file, a small one for phones, and the still shown first. */
    loop: { src: string; srcSmall: string; poster: string };
  };
  /** The two captions under the before and after photos. A photo is left out until one exists. */
  then: { caption: string; image?: ImageRef };
  next: { caption: string; accent: string; image?: ImageRef };
};

export type GlanceItem = {
  label: string;
  value: string;
  note?: string;
  /** Makes the value a link, for example to a section further down the page. */
  href?: string;
  /** Hides the item once this has started. */
  when?: Timed;
};

export type BeyondTheGameGlanceContent = {
  label: string;
  items: GlanceItem[];
};

export type UpcomingProgram = {
  key: string;
  name: string;
  /** One plain line on what you walk away with. */
  summary: string;
  /** Optional second line, for how it runs. */
  detail?: string;
  cta: LinkRef;
};

export type UpcomingGroup = {
  /** Short quarter label shown on every card, for example "Q1 2027". */
  quarter: string;
  /** Spoken name of the group. */
  label: string;
  programs: UpcomingProgram[];
};

export type BeyondTheGameUpcomingContent = {
  eyebrow: string;
  headline: string[];
  intro: string;
  groups: UpcomingGroup[];
};

export type TransitionStage = {
  key: string;
  label: string;
  head: string;
  body: string;
  start: string;
};

export type BeyondTheGameStagesContent = {
  headline: string[];
  intro: string;
  groupLabel: string;
  startLabel: string;
  cta: LinkRef;
  stages: TransitionStage[];
};

export type PathStep = {
  kicker: string;
  title: string;
  body: string;
  /** A step that has not opened yet shows dimmed. */
  upcoming?: boolean;
};

export type BeyondTheGamePathContent = {
  headline: string[];
  intro: string;
  /** Spoken description of the wavy path diagram. */
  diagramLabel: string;
  steps: PathStep[];
};

export type LearnerStory = {
  key: string;
  label: string;
  then: string;
  now: string;
  image: ImageRef;
  quote?: string;
  name: string;
  text: string;
  link: LinkRef;
};

export type BeyondTheGameStoryContent = {
  groupLabel: string;
  thenLabel: string;
  nowLabel: string;
  learners: LearnerStory[];
};

export type BeyondTheGameTeamContent = {
  headline: string[];
  intro: string;
  /** A person with no image shows a block with their initials instead. */
  people: { name: string; role: string; bio: string; image?: ImageRef }[];
};

export type BeyondTheGameApplyContent = {
  headline: string[];
  body: string;
  aside: { title: string; meta: string; cta: LinkRef };
  sponsor: { strong: string; rest: string; link: LinkRef };
};

/** Content for the BeyondTheGame page. Its sections take these types as props and nothing else. */
export type BeyondTheGamePageContent = PageChrome & {
  hero: BeyondTheGameHeroContent;
  glance: BeyondTheGameGlanceContent;
  upcoming: BeyondTheGameUpcomingContent;
  stages: BeyondTheGameStagesContent;
  path: BeyondTheGamePathContent;
  story: BeyondTheGameStoryContent;
  team: BeyondTheGameTeamContent;
  faq: FaqContent;
  apply: BeyondTheGameApplyContent;
};
