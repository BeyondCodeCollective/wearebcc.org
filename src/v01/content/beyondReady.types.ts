import type { FaqContent } from "../sections/beyondShared/Faq";
import type { ImageRef, LinkRef, PageChrome, ProgramWaitlistContent } from "./types";

export type BeyondReadyHeroContent = {
  breadcrumb: { links: LinkRef[]; current: string };
  cover: {
    brand: string;
    cohort: string;
    /** One word per line. */
    title: string[];
    facts: { label: string; value: string }[];
  };
  claim: { before: string; highlight: string };
  lede: string;
  primary: LinkRef;
  /** When set, the email sign-up takes the place of the primary button. */
  signup?: ProgramWaitlistContent;
  secondary: LinkRef;
  groups: LinkRef;
  image: ImageRef;
  /** The film for this page. With no `src` the photo shows on its own, with no placeholder. */
  video?: { src?: string };
};

export type RoleOption = {
  key: string;
  label: string;
  problem: string;
  build: string;
};

export type BeyondReadyRolesContent = {
  headline: string[];
  intro: string;
  groupLabel: string;
  problemLabel: string;
  buildLabel: string;
  roles: RoleOption[];
};

export type BeyondReadySkillsContent = {
  headline: string[];
  intro: string;
  skills: { name: string; body: string }[];
  centerLabel: string;
  /** Spoken description of the loop diagram. */
  loopLabel: string;
};

export type WeekCardTone = "cobalt" | "paper" | "ink" | "lemon";

export type BeyondReadyWeekContent = {
  headline: string[];
  intro: string;
  days: { day: string; card?: { title: string; note: string; tone: WeekCardTone }; off?: string }[];
  closing: string;
};

export type BeyondReadyWhyContent = {
  headline: string;
  claim: { before: string; highlight: string };
  body: string;
};

export type BeyondReadyJoinContent = {
  headline: string;
  body: string[];
  aside: { lines: string[]; cta: LinkRef };
  bring: {
    headline: string;
    items: { title: string; body: string; link: LinkRef }[];
  };
};

/** Content for the BeyondReady page. Its sections take these types as props and nothing else. */
/** Evidence from other Beyond Code programs, labelled as such. Field Ready has no graduates yet. */
export type BeyondReadyProofContent = {
  label: string;
  note: string;
  stat: { value: string; text: string };
  quotes: { text: string; attribution: string }[];
};

/** Who leads the cohort. `photo` is optional: the layout holds a place for it, so adding one later needs no redesign. */
export type BeyondReadyFacilitatorContent = {
  label: string;
  name: string;
  title: string;
  line: string;
  photo?: ImageRef;
};

export type BeyondReadyPageContent = PageChrome & {
  hero: BeyondReadyHeroContent;
  proof: BeyondReadyProofContent;
  facilitator: BeyondReadyFacilitatorContent;
  roles: BeyondReadyRolesContent;
  skills: BeyondReadySkillsContent;
  week: BeyondReadyWeekContent;
  why: BeyondReadyWhyContent;
  faq: FaqContent;
  join: BeyondReadyJoinContent;
};
