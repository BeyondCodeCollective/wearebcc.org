/** Types for v0.1 page content. Sections take these as props and nothing else. */

export type Surface =
  | "paper"
  | "paper-warm"
  | "ink"
  | "navy"
  | "cobalt"
  | "dark-cobalt"
  | "lemon"
  | "forest"
  | "crimson"
  | "peach";

export type ImageRef = {
  src: string;
  /** Empty string marks a decorative image. */
  alt: string;
  /** CSS object-position: the focal point the design set for this crop. */
  position?: string;
};

/** A decorative sticker. Width and height are the file's own size, for next/image. */
export type StickerRef = {
  src: string;
  width: number;
  height: number;
};

export type LogoRef = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Cap on rendered height, in px, so logos of different shapes look even. */
  maxHeight: number;
};

export type LinkRef = {
  label: string;
  href: string;
  /** True for links that leave the site. */
  external?: boolean;
};

export type NavChild = { title: string; description: string; href: string };

export type NavItem = {
  label: string;
  href: string;
  /** True on the page this item leads to. */
  current?: boolean;
  children?: NavChild[];
  /** Set on the Learn item: it opens a two-half menu (live sessions, on-demand series) instead of a list. */
  learn?: LearnMenu;
};

/** One on-demand series in the Learn menu and on the Learn page. Each links to the learn site's library. */
export type LearnSeries = {
  slug: string;
  title: string;
  /** Short topic tag over the title on the page, for example "GITHUB". */
  topic: string;
  videos: number;
  blurb: string;
  /** Thumbnail under /images/learn. */
  thumb: string;
  href: string;
};

/** The Learn menu: its copy and links are fixed here, its live sessions are read when the page renders. */
export type LearnMenu = {
  live: { label: string; blurb: string; empty: string; every: LinkRef; centers: LinkRef };
  onDemand: { label: string; blurb: string; stuck: LinkRef; all: LinkRef; series: LearnSeries[] };
};

export type LanguageLink = {
  code: string;
  lang: string;
  href: string;
  current?: boolean;
};

export type HeaderContent = {
  /** Sign in to the LXP, on the brand's learn host. Set in code per site, not by the CMS. */
  signIn?: LinkRef;
  logo: { src: string; width: number; height: number };
  homeLabel: string;
  homeHref: string;
  navLabel: string;
  menuLabel: string;
  nav: NavItem[];
  languages: LanguageLink[];
  cta: LinkRef;
  /** The Donate button in the yellow bar and, on desktop, beside Sign up. */
  donate: LinkRef & { current?: boolean };
  /** The campaign line beside Donate in the yellow bar. */
  campaign: string;
  languagesLabel: string;
  /** Direct links shown first in the open mobile menu. */
  quickLinks?: LinkRef[];
  /** Primary nav labels kept in view under the bar on small screens, beside the language switch. */
  phoneNav?: string[];
  phoneNavLabel?: string;
};

/** How a form reaches the server. Kept as data so the block has no fixed URL. */
export type SubscribeConfig = { endpoint: string; source: string };

export type FormMessages = { success: string; successBody: string; error: string };

export type HeroContent = {
  /** A short bracketed line over the headline, for example "[Free for everyone]". */
  eyebrow?: string;
  /** Light grounds only: the ink button and photo shade are drawn for them. Paper when unset. */
  surface?: Extract<Surface, "paper" | "paper-warm" | "peach" | "lemon">;
  headline: { text: string; highlight?: boolean }[];
  lede: string;
  form: {
    label: string;
    placeholder: string;
    submit: string;
    helper: string;
    subscribe: SubscribeConfig;
    messages: FormMessages;
  };
  cta: LinkRef;
  image?: ImageRef;
  /** Four photos for the tilted collage, in slot order. When set they replace `image`. */
  photos?: [ImageRef, ImageRef, ImageRef, ImageRef];
};

/** Anything that should disappear from the page after a point in time. */
export type Timed = {
  /** ISO 8601 start with offset, for example 2026-12-14T12:00:00-05:00. */
  startsAt: string;
  /** IANA time zone the date is shown in. */
  timeZone: string;
  /** True when only the day is known. The item then stays up until that day ends. */
  timeTbd?: boolean;
  /** Overrides the hide time, for items with no single start (a course intake). */
  hideAfter?: string;
};

export type NextUpContent = Timed & {
  label: string;
  text: string;
  cta: LinkRef;
};

export type AboutContent = {
  headline: string;
  headlineHighlight: string;
  /** A small label over the body. Home leaves it out. */
  label?: string;
  body: string;
  link: LinkRef;
  image?: ImageRef;
};

export type PathCard = {
  /** One entry per line of the poster headline. */
  title: string[];
  /** Sets the headline in the surface highlight color. */
  titleHighlight?: boolean;
  /** A short bracketed line over the title, for example "[Build]". */
  label?: string;
  /** One line under the title naming what the path holds. */
  text?: string;
  cta: string;
  href: string;
  surface: Surface;
  image?: ImageRef;
};

export type PathsContent = { headline: string; lede: string; cards: PathCard[] };

export type EventTag = "virtual" | "in-person" | "linkedin-live" | "open" | "invite-only";

export type EventFact = { label: string; value: string };

export type HomeEvent = Timed & {
  id: string;
  title: string;
  description: string;
  /** Machine tags: what the filter chips match on. */
  tags: EventTag[];
  /** The bracketed labels from the design. Shown only when an event has no facts. */
  meta: string[];
  /** Plain answers to when, where and who it is for. Leave out a fact that is not known yet. */
  facts?: EventFact[];
  /** Replaces the weekday and date drawn from startsAt. */
  dateLabel?: { eyebrow: string; value: string };
  image?: ImageRef;
  /** Sign-up link for this event. */
  signup: LinkRef;
  /** Set to keep the event off the page. Say why. */
  hidden?: string;
};

export type EventsContent = {
  headline: string;
  note: string;
  filterLabel: string;
  filters: { id: "all" | EventTag; label: string }[];
  events: HomeEvent[];
  empty: { text: string; reset: string };
  calendar: LinkRef;
};

export type ProgramTag = { label: string; hideAfter?: string };

export type Program = {
  title: string;
  description: string;
  tags: ProgramTag[];
  cta: LinkRef;
  image?: ImageRef;
};

export type ProgramsContent = {
  headline: string;
  promise: { title: string; note: string; body: string };
  programs: Program[];
  more: { label: string; links: LinkRef[] };
};

/** One learner's words, exactly as they gave them, and who said them. */
export type LearnerQuote = { text: string; attribution: string; image?: ImageRef };

export type ImpactContent = {
  headline: string;
  stats: { value: string; text: string }[];
  /** The first learner quote, then any more. With more than one they show one at a time, with arrows between them. */
  quote: LearnerQuote & { label: string; link: LinkRef; more?: LearnerQuote[] };
};

export type FilmContent = {
  headline: string;
  body: string;
  label: string;
  play: { label: string; href: string };
  /** Still frame for the film. Without it the play button sits with the copy. */
  poster?: ImageRef;
};

export type PartnersStripContent = { label: string; ariaLabel: string; logos: LogoRef[] };

export type PartnerCtaContent = {
  headline: string;
  columns: { label: string; title: string; body: string; cta: LinkRef; image?: ImageRef }[];
};

/** Which session or program a sign-up is for. Shown above the form when the link named one. */
export type SignupContext = {
  /** For example "You’re saving a seat for". */
  label: string;
  title: string;
  /** The day, when there is one. */
  when?: string;
  facts: EventFact[];
  note: string;
};

/**
 * A waitlist sign-up. The sentence ends at the one thing it is for, then asks where the person is
 * and what field they work in: "…and I want to join the Field Ready waitlist. I am based in ___ and I work in ___."
 */
export type SignupWaitlist = {
  /** What the person is asking for. Sent as their choice. */
  choice: string;
  /** "I am based in", before the ZIP code. */
  based: string;
  /** "and I work in", before the industry. */
  work: string;
  industry: { label: string; placeholder: string };
};

/**
 * The waitlist form on a program page, under a heading that names the program. The form is the same
 * SignupContent the Sign up page uses, so the fields, handler and endpoint do not change.
 */
export type ProgramWaitlistContent = {
  headline: string;
  lede: string;
  /** Starts, length, cost: one compact line under the lede. */
  facts: EventFact[];
  /** The line that opens the optional fields under the email. */
  moreLabel: string;
  form: SignupContent;
};

export type SignupContent = {
  ariaLabel: string;
  headline: string;
  lede: string;
  context?: SignupContext;
  /** Set for a waitlist: there is no list to choose from, and the form asks for an industry. */
  waitlist?: SignupWaitlist;
  /** A program with one thing to ask for and no industry question: the choice is sent without a list to pick from. */
  fixedChoice?: string;
  /** The words between the fields: "Hi, I’m ___ and I want to ___ in ___. Write to me in ___ at ___." */
  words: { intro: string; want: string; place: string; cityEnd: string; write: string; at: string; end: string };
  fields: {
    name: { label: string; placeholder: string };
    email: { label: string; placeholder: string };
    interest: { label: string; options: string[] };
    zip: { label: string; placeholder: string };
    language: { label: string; options: string[] };
  };
  submit: string;
  note: string;
  subscribe: SubscribeConfig;
  messages: FormMessages;
  /** Decorative sticker that overlaps the footer. */
  sticker?: ImageRef;
};

/** Home sign-up, set as one fill-in sentence (the approved comp). */
export type SignupSentenceContent = {
  ariaLabel: string;
  sentence: {
    intro: string;
    name: { label: string; placeholder: string };
    want: string;
    interest: { label: string; options: string[] };
    place: string;
    zip: { label: string; placeholder: string };
    cityEnd: string;
    write: string;
    language: { label: string; options: string[] };
    at: string;
    email: { label: string; placeholder: string };
    end: string;
  };
  submit: string;
  note: string;
  subscribe: SubscribeConfig;
  messages: FormMessages;
  sticker?: ImageRef;
};

export type FooterContent = {
  logo: { src: string; alt: string; width: number; height: number };
  tagline: string;
  navLabel: string;
  columns: { title: string; links: LinkRef[] }[];
  /** How to reach the team, printed on every page. */
  contact: { title: string; phone: LinkRef; email: LinkRef; address: string[] };
  legal: string[];
};

/** What every v0.1 page carries besides its own sections. */
export type PageChrome = {
  header: HeaderContent;
  footer: FooterContent;
};

export type HomeContent = {
  header: HeaderContent;
  hero: HeroContent;
  nextUp: NextUpContent;
  about: AboutContent;
  paths: PathsContent;
  events: EventsContent;
  programs: ProgramsContent;
  impact: ImpactContent;
  film: FilmContent;
  partners: PartnersStripContent;
  partnerCta: PartnerCtaContent;
  signup: SignupSentenceContent;
  footer: FooterContent;
};