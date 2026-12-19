import config from "@payload-config";
import { getPayload, type Payload } from "payload";
import { draftMode } from "next/headers";
import { cache } from "react";
import { normalizeNews, type NewsPost } from "@/lib/news";
import type {
  AboutHeroBlock,
  AudienceColumnsBlock,
  BoardBlock,
  BuildWithUsBlock,
  CouncilBlock,
  FounderBlock,
  ReportBlock,
  TeamBlock,
  WhatWeDoBlock,
  WhyHereBlock,
  BtmClosingBlock,
  BtmHeroBlock,
  BtmWaysBlock,
  BeyondReadyFaqBlock,
  BeyondReadyHeroBlock,
  BeyondReadyJoinBlock,
  BeyondReadyRolesBlock,
  BeyondReadySkillsBlock,
  BeyondReadyWeekBlock,
  BeyondReadyWhyBlock,
  CardGridBlock,
  CentersBringBlock,
  CentersHeroBlock,
  CentersInsideBlock,
  CentersJoinBlock,
  CentersLocationsBlock,
  CentersQuoteBlock,
  CentersStatsBlock,
  CodeAlongAboutBlock,
  CodeAlongBeFirstBlock,
  CodeAlongEpisodesBlock,
  CodeAlongHeroBlock,
  CodeAlongHostsBlock,
  CodeAlongStatBlock,
  CodeAlongStreamingBlock,
  CodeAlongTeachBlock,
  EmailSignupBlock,
  EventArchiveBlock,
  EventsHeroBlock,
  DonateFilmBlock,
  DonateGiveBlock,
  DonateQuestionsBlock,
  DonateStatementBlock,
  DonateWaysBlock,
  Event,
  ImpactReportFrameBlock,
  EventListBlock,
  Footer,
  Header,
  HeroBlock,
  ImpactStatsBlock,
  LogoWallBlock,
  Media,
  MediaSplitBlock,
  News,
  NextUpBlock,
  PartnerCompanyBlock,
  PartnerContactBlock,
  PartnerHeroBlock,
  PartnerWhoBlock,
  Page,
  Program as ProgramDoc,
  ProgramListBlock,
  SessionListBlock,
  SignupBreadcrumbBlock,
  SignupFormBlock,
  SignupSentenceBlock,
  SignupStepsBlock,
  SignupTilesBlock,
  StatementBlock,
  VolunteerClosingBlock,
  VolunteerHeroBlock,
  VolunteerWaysBlock,
  ClosingCtaBlock,
  FaqBlock,
  GlanceBlock,
  RichTextBlock,
  LegalDocBlock,
  ImpactHeroBlock,
  ImpactNetworkBlock,
  ImpactStoriesBlock,
  ImpactQuotesBlock,
  ImpactPartnersBlock,
  LinkCardBlock,
  TeamPageBlock,
  CatalystPageBlock,
  ThreadBandBlock,
  VideoHeroBlock,
  StatsBandBlock,
  NewsTeaserBlock,
  ProgramFinderBlock,
  CityMapBlock,
} from "@/payload-types";
import { LOCALES, THIS_SITE, type Locale, type Site } from "@/payload/sites";
import { fetchLxpEvents, isSiteEventsPath, learnEventsUrl, learnHref, signInUrl, signUpUrl, type LxpEvent } from "@/lib/lxp-events";
import type { CatalystPageContent, TeamPageContent } from "@/lib/legacy-content";
import { codeAlong } from "../content/codeAlong";
import type {
  AboutShowContent,
  BeFirstContent,
  CodeAlongHeroContent,
  EpisodesContent,
  HostsContent,
  MarkedText,
  NowStreamingContent,
  StatContent,
  TeachContent,
} from "../content/codeAlong.types";
import { about as aboutPage } from "../content/about";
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
} from "../content/about.types";
import { centers } from "../content/centers";
import type {
  CentersBringContent,
  CentersHeroContent,
  CentersInsideContent,
  CentersJoinContent,
  CentersLocationsContent,
  CentersQuoteContent,
  CentersStatsContent,
} from "../content/centers.types";
import type { BlocksPageContent, BtmHeroContent, SectionBlock } from "../content/blocks.types";
import { donate } from "../content/donate";
import type { DonatePageContent, Way, WayParagraph, WaysContent } from "../content/donate.types";
import { events as eventsPage } from "../content/events";
import type {
  ArchiveContent,
  EventListContent,
  EventsHeroContent,
  FlyerTone,
  NeverMissContent,
  PastEvent,
  SessionEvent,
} from "../content/events.types";
import type {
  BeyondReadyHeroContent,
  BeyondReadyJoinContent,
  BeyondReadyRolesContent,
  BeyondReadySkillsContent,
  BeyondReadyWeekContent,
  BeyondReadyWhyContent,
} from "../content/beyondReady.types";
import type { FaqContent } from "../sections/beyondShared/Faq";
import type { BeyondTheGameGlanceContent } from "../content/beyondTheGame.types";
import type { ClosingCtaContent } from "../sections/generic/ClosingCta";
import type { LinkCardContent } from "@/components/link-card";
import type { LegalDocContent } from "../sections/generic/LegalDoc";
import type { FreePartnersContent, ImpactHeroContent, NetworkContent, QuotesContent, StoriesContent } from "../content/impact.types";
import type { RichTextContent } from "../sections/generic/RichText";
import type { ThreadBandContent } from "../sections/generic/ThreadBand";
import type { VideoHeroContent } from "../sections/generic/VideoHero";
import type { StatsBandContent } from "../sections/generic/StatsBand";
import type { NewsTeaserContent } from "../sections/generic/NewsTeaser";
import type { ProgramFinderContent } from "../sections/generic/ProgramFinder";
import type { CityMapContent } from "../sections/generic/CityMap";
import { home } from "../content/home";
import {
  btgApplyFromCms,
  btgFaqFromCms,
  btgGlanceFromCms,
  btgHeroFromCms,
  btgPathFromCms,
  btgStagesFromCms,
  btgStoryFromCms,
  btgTeamFromCms,
} from "./cmsBeyondTheGame";
import { partner } from "../content/partner";
import type { Audience, AudienceKey, PartnerPageContent } from "../content/partner.types";
import { signup as signupPage } from "../content/signup";
import type { SignupPageContent } from "../content/signup.types";
import type { SimplePageContent } from "../content/simple.types";
import { dayLabel } from "./time";
import { siteFooter, siteHeader } from "../content/site";
import { withLearnMenu } from "../content/learn";
import type {
  AboutContent,
  EventTag,
  EventsContent,
  FilmContent,
  FooterContent,
  HeaderContent,
  HeroContent,
  HomeEvent,
  ImageRef,
  ImpactContent,
  LinkRef,
  LogoRef,
  NextUpContent,
  PartnerCtaContent,
  PartnersStripContent,
  PathsContent,
  ProgramsContent,
  SignupContent,
  SignupSentenceContent,
  PageChrome,
  StickerRef,
  Surface,
  Timed,
} from "../content/types";

/** Payload sends null for an empty optional field; the content types leave it out. */
const opt = <T>(value: T | null | undefined): T | undefined => value ?? undefined;

const link = (value: { label: string; href: string }): LinkRef => ({ label: value.label, href: value.href });

function timed(block: { startsAt: string; timeZone: string; timeTbd?: boolean | null; hideAfter?: string | null }): Timed {
  return {
    startsAt: block.startsAt,
    timeZone: block.timeZone,
    timeTbd: block.timeTbd || undefined,
    hideAfter: opt(block.hideAfter),
  };
}

/**
 * An upload whose source tag points into public/images/v01/cms/ is served from the repo file of the
 * same name. The CMS file route 404s for uploads made in the admin on Production, so these photos
 * ship with the code and the media doc only carries the tag, the alt text and the published state.
 */
const REPO_MEDIA_DIR = "/images/v01/cms/";
function repoMediaSrc(media: Media): string | undefined {
  const { source, filename } = media;
  return source?.startsWith(REPO_MEDIA_DIR) && filename && source.slice(REPO_MEDIA_DIR.length) === filename ? source : undefined;
}

/** A Payload upload as the ImageRef the v0.1 sections take. */
function image(media: number | Media | null | undefined, position?: string | null): ImageRef | undefined {
  if (!media || typeof media === "number") return undefined;
  // A draft has no url for the public, and its repo photo stays hidden the same way.
  if (media._status === "draft" && !media.url) return undefined;
  const src = repoMediaSrc(media) ?? media.url;
  if (!src) return undefined;
  return { src, alt: media.alt ?? "", position: position ?? undefined };
}

/** The form's endpoint and messages are code, so they come from the file content. */export function heroFromCms(block: HeroBlock, base: HeroContent): HeroContent {  return {
    eyebrow: opt(block.eyebrow),
    surface: block.surface ?? undefined,
    headline: block.headline.map((line) => ({ text: line.text, highlight: line.highlight || undefined })),
    lede: block.lede,
    form: { ...base.form, ...block.form },
    cta: { label: block.cta.label, href: block.cta.href },
    image: image(block.image, block.imagePosition),
    // The collage photos live in code for now, so a CMS save keeps them.
    photos: base.photos,
  };
}

export function impactFromCms(block: ImpactStatsBlock): ImpactContent {
  const { quote } = block;
  return {
    headline: block.headline,
    stats: block.stats.map((stat) => ({ value: stat.value, text: stat.text })),
    quote: {
      label: quote.label,
      text: quote.text,
      attribution: quote.attribution,
      link: { label: quote.link.label, href: quote.link.href },
      image: image(quote.image, quote.imagePosition),
      more: (quote.more ?? []).map((item) => ({
        text: item.text,
        attribution: item.attribution,
        image: image(item.image, item.imagePosition),
      })),
    },
  };
}

export function nextUpFromCms(block: NextUpBlock): NextUpContent {
  return { ...timed(block), label: block.label, text: block.text, cta: link(block.cta) };
}

export function aboutFromCms(block: StatementBlock): AboutContent {
  return {
    headline: block.headline,
    headlineHighlight: block.headlineHighlight,
    label: opt(block.label),
    body: block.body,
    link: link(block.link),
    image: image(block.image, block.imagePosition),
  };
}

export function pathsFromCms(block: CardGridBlock): PathsContent {
  return {
    headline: block.headline,
    lede: block.lede,
    cards: block.cards.map((card) => ({
      title: card.title.map((row) => row.line),
      titleHighlight: card.titleHighlight || undefined,
      label: opt(card.label),
      text: opt(card.text),
      cta: card.cta,
      href: card.href,
      surface: card.surface as Surface,
      image: image(card.image, card.imagePosition),
    })),
  };
}

/** One event as Home's list and the Events page take it. */
export function eventFromCms(event: Event): HomeEvent {
  return {
    ...timed(event),
    id: event.eventId,
    title: event.title,
    description: event.description,
    tags: (event.tags ?? []) as EventTag[],
    meta: (event.meta ?? []).map((row) => row.text),
    facts: event.facts?.length ? event.facts.map((fact) => ({ label: fact.label, value: fact.value })) : undefined,
    dateLabel:
      event.dateLabel?.eyebrow && event.dateLabel.value
        ? { eyebrow: event.dateLabel.eyebrow, value: event.dateLabel.value }
        : undefined,
    image: image(event.image, event.imagePosition),
    signup: { label: event.signup?.label ?? "", href: event.signup?.href ?? "" },
    hidden: opt(event.hidden),
  };
}

/** An event as the Events page's board and list take it. With no flyer tone set, it stays off the board. */
export function sessionFromCms(event: Event): SessionEvent {
  const { flyer, descriptionTail } = event;
  return {
    ...eventFromCms(event),
    description: event.pageDescription || event.description,
    descriptionTail: descriptionTail?.lead && descriptionTail.rest ? { lead: descriptionTail.lead, rest: descriptionTail.rest } : undefined,
    flyer: {
      tone: (flyer?.tone ?? "green") as FlyerTone,
      tilt: flyer?.tilt ?? 0,
      text: flyer?.text ?? "",
      hidden: opt(flyer?.hidden) ?? (flyer?.tone ? undefined : "No flyer tone set."),
    },
    hidden: opt(event.pageHidden),
  };
}

/** A past event as an archive row. Its link is the recap; external links open in a new tab. */
export function pastEventFromCms(event: Event): PastEvent {
  const recap = event.recap?.href ? { label: event.recap.label ?? "", href: event.recap.href } : undefined;
  return {
    id: event.eventId,
    title: event.title,
    description: event.pageDescription || event.description,
    meta: (event.meta ?? []).map((row) => row.text),
    dateLabel:
      event.dateLabel?.eyebrow && event.dateLabel.value
        ? { eyebrow: event.dateLabel.eyebrow, value: event.dateLabel.value }
        : dayLabel(timed(event)),
    image: image(event.image, event.imagePosition),
    cta: recap ? { ...recap, ...(/^https?:/.test(recap.href) ? { external: true } : {}) } : { label: "", href: "" },
    hidden: opt(event.pageHidden) ?? (recap ? undefined : "No recap link."),
  };
}

export function eventsHeroFromCms(block: EventsHeroBlock, events: Event[]): EventsHeroContent & { sessions: SessionEvent[] } {
  return {
    breadcrumbLabel: block.breadcrumbLabel,
    breadcrumb: block.breadcrumb.map((item) => ({ label: item.label, href: opt(item.href) })),
    headline: block.headline,
    lede: block.lede,
    note: block.note,
    boardLabel: block.boardLabel,
    sessions: events.map(sessionFromCms),
  };
}

/** The filter chips match on tags, so they come from the file content, as does the sticker until one is uploaded. */
export function sessionListFromCms(
  block: SessionListBlock,
  base: EventListContent,
  events: Event[],
): EventListContent & { sessions: SessionEvent[] } {
  const media = block.sticker;
  const sticker: StickerRef =
    media && typeof media === "object" && media.url && media.width && media.height
      ? { src: media.url, width: media.width, height: media.height }
      : base.sticker;
  return {
    filterLabel: block.filterLabel,
    filters: base.filters,
    empty: { text: block.empty.text, reset: block.empty.reset },
    sticker,
    sessions: events.map(sessionFromCms),
  };
}

export function archiveFromCms(block: EventArchiveBlock): ArchiveContent {
  const picked = block.events.filter((event): event is Event => typeof event === "object" && published(event));
  return { headline: block.headline, note: block.note ?? "", status: block.status ?? "", events: picked.map(pastEventFromCms) };
}

/** The form's endpoint and messages are code, so they come from the file content. */
export function neverMissFromCms(block: EmailSignupBlock, base: NeverMissContent): NeverMissContent {
  return {
    headline: block.headline.map((row) => row.line),
    label: block.label,
    placeholder: block.placeholder,
    submit: block.submit,
    subscribe: base.subscribe,
    messages: base.messages,
  };
}

export function centersHeroFromCms(block: CentersHeroBlock, base: CentersHeroContent): CentersHeroContent {
  return {
    breadcrumb: block.breadcrumb.map((item) => ({ label: item.label, href: opt(item.href) })),
    headline: block.headline.map((line) => ({ text: line.text, highlight: line.highlight || undefined })),
    lede: block.lede,
    primary: link(block.primary),
    // The "Get dates near me" button is gone from the page, so a CMS copy that still has it is ignored.
    host: block.host?.label && block.host.href ? link({ label: block.host.label, href: block.host.href }) : undefined,
    sticker: stickerOf(block.sticker, base.sticker),
  };
}

export function centersLocationsFromCms(block: CentersLocationsBlock): CentersLocationsContent {
  return {
    headline: block.headline,
    cities: block.cities.map((city) => ({
      name: city.name,
      status: city.status,
      statusLabel: city.statusLabel,
      detail: city.detail,
      link: link(city.link),
    })),
    elsewhere: block.elsewhere.map((part) => (part.href ? { label: part.label, href: part.href } : part.label)),
  };
}

export function centersInsideFromCms(block: CentersInsideBlock): CentersInsideContent {
  return {
    headline: block.headline.map((row) => row.line),
    promise: { title: block.promiseTitle, note: block.promiseNote },    stripsLabel: block.stripsLabel,
    strips: block.strips.map((strip) => ({
      title: strip.title,
      text: strip.text,
      image: image(strip.image, strip.imagePosition) ?? { src: "", alt: "" },      zoom: opt(strip.zoom),
    })),  };
}

export function centersStatsFromCms(block: CentersStatsBlock): CentersStatsContent {
  return { stats: block.stats.map((stat) => ({ value: stat.value, text: stat.text, surface: stat.surface })) };
}

export function centersQuoteFromCms(block: CentersQuoteBlock): CentersQuoteContent {
  return {
    image: image(block.image, block.imagePosition) ?? { src: "", alt: "" },
    text: block.text,
    attribution: block.attribution,
  };
}

/** The form's endpoint and messages are code, so they come from the file content. */
export function centersJoinFromCms(block: CentersJoinBlock, base: CentersJoinContent, id: string): CentersJoinContent {
  const input = (field: { label: string; placeholder: string }) => ({ label: field.label, placeholder: field.placeholder });
  return {
    id,
    sticker: stickerOf(block.sticker, base.sticker),
    headline: block.headline.map((row) => row.line),
    body: block.body,
    email: input(block.email),
    want: { label: block.want.label, options: block.want.options.map((row) => row.option) },
    zip: input(block.zip),
    submit: block.submit,
    subscribe: base.subscribe,
    messages: base.messages,
  };
}

export function centersBringFromCms(block: CentersBringBlock): CentersBringContent {
  return { headline: block.headline, cta: link(block.cta) };
}

const LXP_TAGS: Record<string, EventTag[]> = { virtual: ["virtual"], online: ["virtual"], in_person: ["in-person"], "in-person": ["in-person"], hybrid: ["virtual", "in-person"] };

/** "Wed, Dec 16, 12:00 PM EST": the start in the event's own time zone, fixed locale so server and browser agree. */
function whenLabel(event: LxpEvent): string {
  const at = new Date(event.starts_at);
  const day = new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: event.timezone }).format(at);
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZoneName: "short", timeZone: event.timezone }).format(at);
  return `${day}, ${time}`;
}

function audienceLabel(event: LxpEvent): string | undefined {
  const { age_min: min, age_max: max } = event;
  if (min != null && max != null) return `Ages ${min} to ${max}`;
  if (min != null) return `Ages ${min}+`;
  if (max != null) return `Ages up to ${max}`;
  return undefined;
}

/** An event from the LXP feed as the homepage list takes it. Its one button is the LXP's register_url. */
export function eventFromLxp(event: LxpEvent): HomeEvent {
  const format = (event.format ?? "").toLowerCase();
  const audience = audienceLabel(event);
  return {
    id: event.slug,
    title: event.title,
    description: event.description,
    startsAt: event.starts_at,
    timeZone: event.timezone,
    tags: LXP_TAGS[format] ?? [],
    meta: [],
    facts: [
      { label: "When", value: whenLabel(event) },
      { label: "Where", value: event.location ?? (format.includes("person") ? "In person" : "Online") },
      ...(audience ? [{ label: "For", value: audience }] : []),
    ],
    image: event.cover_image_url ? { src: event.cover_image_url, alt: "", position: "center" } : undefined,
    signup: { label: "Register", href: event.register_url },
  };
}

/**
 * The homepage list from the LXP feed. The chips the feed can answer (format) stay; the others
 * (LinkedIn, open to the public) have no source there. The calendar link goes to the LXP's events page.
 */
export function eventsFromLxp(block: EventListBlock, base: EventsContent, events: LxpEvent[], site: Site): EventsContent {
  return {
    headline: block.headline,
    note: block.note,
    filterLabel: block.filterLabel,
    filters: base.filters.filter((filter) => filter.id === "all" || filter.id === "virtual" || filter.id === "in-person"),
    events: events.map(eventFromLxp),
    empty: { text: block.empty.text, reset: block.empty.reset },
    calendar: site === "bgc" ? { label: block.calendar.label, href: learnEventsUrl(site) } : link(block.calendar),
  };
}

/** The filter chips match on tags, so they come from the file content. The events come resolved, in order. */
export function eventsFromCms(block: EventListBlock, base: EventsContent, events: Event[]): EventsContent {
  return {
    headline: block.headline,
    note: block.note,
    filterLabel: block.filterLabel,
    filters: base.filters,
    events: events.map(eventFromCms),
    empty: { text: block.empty.text, reset: block.empty.reset },
    calendar: link(block.calendar),
  };
}

type ProgramRow = NonNullable<ProgramListBlock["programs"]>[number];

/** A program, from the Programs collection or a block row, as the card Programs renders. */
export function programFromCms(program: ProgramDoc | ProgramRow): ProgramsContent["programs"][number] {
  return {
    title: program.title,
    description: program.description,
    tags: (program.tags ?? []).map((tag) => ({ label: tag.label, hideAfter: opt(tag.hideAfter) })),
    cta: link(program.cta),
    image: image(program.image, program.imagePosition),
  };
}

/**
 * The block's picked programs (published ones, in its order), or its own rows when it
 * picks none or none of its picks is published.
 */
export function programsFromCms(block: ProgramListBlock): ProgramsContent {
  const picked = (block.picks ?? []).filter((doc): doc is ProgramDoc => typeof doc === "object" && published(doc));
  return {
    headline: block.headline,
    promise: { title: block.promise.title, note: block.promise.note, body: block.promise.body },
    programs: picked.length ? picked.map(programFromCms) : (block.programs ?? []).map(programFromCms),
    more: { label: block.more.label, links: (block.more.links ?? []).map(link) },
  };
}

export function filmFromCms(block: MediaSplitBlock): FilmContent {
  return {
    headline: block.headline,
    body: block.body,
    label: block.label,
    play: { label: block.play.label, href: block.play.href },
    poster: image(block.poster, block.posterPosition),
  };
}

export function partnersFromCms(block: LogoWallBlock): PartnersStripContent {
  const logos = block.logos.flatMap((row): LogoRef[] => {
    const media = row.logo;
    if (typeof media === "number" || !media.url || !media.width || !media.height) return [];
    return [{ src: media.url, alt: media.alt ?? "", width: media.width, height: media.height, maxHeight: row.maxHeight }];
  });
  return { label: block.label, ariaLabel: block.ariaLabel, logos };
}

export function partnerCtaFromCms(block: AudienceColumnsBlock): PartnerCtaContent {
  return {
    headline: block.headline,
    columns: block.columns.map((column) => ({
      label: column.label,
      title: column.title,
      body: column.body,
      cta: link(column.cta),
      image: image(column.image, column.imagePosition),
    })),
  };
}

export function partnerHeroFromCms(block: PartnerHeroBlock): PartnerPageContent["hero"] {
  return {
    breadcrumb: { ariaLabel: block.breadcrumbLabel, home: link(block.home), current: block.current },
    headline: block.headline.map((row) => row.line),
    lede: block.lede,
  };
}

export function partnerCompanyFromCms(block: PartnerCompanyBlock): PartnerPageContent["company"] {
  const { logos } = partnersFromCms({ ...block, label: "", ariaLabel: "", blockType: "logoWall" });
  return { headline: block.headline, promise: { title: block.promiseTitle, note: block.promiseNote }, logos };
}

export function partnerWhoFromCms(block: PartnerWhoBlock): PartnerPageContent["who"] {
  return {
    headline: block.headline,
    groupLabel: block.groupLabel,
    initial: block.initial as AudienceKey,
    audiences: block.audiences.map(
      (row): Audience => ({
        key: row.key as AudienceKey,
        label: row.label,
        head: row.head,
        body: row.body,
        cta: link(row.cta),
        image: image(row.image, row.imagePosition),
      }),
    ),
  };
}

/** The field ids and names, the endpoint, the sticker and the sent or failed lines are code, so they come from the file content. */
export function partnerContactFromCms(block: PartnerContactBlock, base: PartnerPageContent["contact"]): PartnerPageContent["contact"] {
  const { form } = base;
  return {
    ...base,
    headline: block.headline.map((row) => row.line),
    intro: block.intro.map((row) => (row.href ? { label: row.text, href: row.href } : row.text)),
    address: block.address.map((row) => row.line),
    form: {
      ...form,
      ariaLabel: block.formLabel,
      name: { ...form.name, label: block.nameLabel },
      organization: { ...form.organization, label: block.organizationLabel },
      email: { ...form.email, label: block.emailLabel, placeholder: block.emailPlaceholder },
      want: { ...form.want, label: block.want.label, options: block.want.options.map((row) => row.option) },
      message: { ...form.message, label: block.messageLabel },
      submit: block.submit,
    },
  };
}

/** The form's endpoint and messages are code, so they come from the file content. */
export function signupFromCms(block: SignupSentenceBlock, base: SignupSentenceContent): SignupSentenceContent {
  const { sentence } = block;
  const input = (field: { label: string; placeholder: string }) => ({ label: field.label, placeholder: field.placeholder });
  const options = (field: { label: string; options: { option: string }[] }) => ({
    label: field.label,
    options: field.options.map((row) => row.option),
  });
  return {
    ariaLabel: block.ariaLabel,
    sentence: {
      intro: sentence.intro,
      name: input(sentence.name),
      want: sentence.want,
      interest: options(sentence.interest),
      place: sentence.place,
      zip: input(sentence.city),
      cityEnd: sentence.cityEnd,
      write: sentence.write,
      language: options(sentence.language),
      at: sentence.at,
      email: input(sentence.email),
      end: sentence.end,
    },
    submit: block.submit,
    note: block.note,
    subscribe: base.subscribe,
    messages: base.messages,
    sticker: image(block.sticker, block.stickerPosition),
  };
}

/** An uploaded sticker with its own size, or the file content's until one is uploaded. */
function stickerOf(media: number | Media | null | undefined, base: StickerRef): StickerRef;
function stickerOf(media: number | Media | null | undefined, base?: StickerRef): StickerRef | undefined;
function stickerOf(media: number | Media | null | undefined, base?: StickerRef): StickerRef | undefined {
  return media && typeof media === "object" && media.url && media.width && media.height
    ? { src: media.url, width: media.width, height: media.height }
    : base;
}

/** A photo from the CMS, or the file content's when none is uploaded. */
const photo = (media: number | Media | null | undefined, position: string | null | undefined, base: ImageRef): ImageRef =>
  image(media, position) ?? base;

const lineOf = (row: { line: string }) => row.line;
const downloadOf = (value: { label?: string | null; href?: string | null; external?: boolean | null } | null | undefined): LinkRef | undefined =>
  value?.label && value.href ? { label: value.label, href: value.href, ...(value.external ? { external: true } : {}) } : undefined;

export function aboutHeroFromCms(block: AboutHeroBlock, base: AboutHeroContent): AboutHeroContent {
  const photos = block.photos.map((row, i) => photo(row.image, row.imagePosition, base.photos[i]));
  return {
    breadcrumb: { homeLabel: block.breadcrumb.homeLabel, homeHref: block.breadcrumb.homeHref, current: block.breadcrumb.current },
    headline: block.headline.map(lineOf),
    lede: block.lede,
    mission: { label: block.mission.label, body: block.mission.body },
    link: link(block.link),
    photos: photos as AboutHeroContent["photos"],
    sticker: stickerOf(block.sticker, base.sticker),
  };
}

export function founderFromCms(block: FounderBlock, base: FounderContent): FounderContent {
  return {
    ariaLabel: block.ariaLabel,
    label: block.label,
    aside: block.aside,
    image: photo(block.image, block.imagePosition, base.image),
    quote: block.quote,
    name: block.name,
    role: block.role,
  };
}

export function whatWeDoFromCms(block: WhatWeDoBlock, base: WhatWeDoContent): WhatWeDoContent {
  return {
    headline: block.headline.map(lineOf),
    lede: block.lede,
    cards: block.cards.map((card, i) => ({
      surface: card.surface,
      image: photo(card.image, card.imagePosition, base.cards[i]?.image ?? { src: "", alt: "" }),
      title: card.title,
      number: card.number,
      body: card.body,
      links: (card.links ?? []).map(link),
    })),
  };
}

export function whyHereFromCms(block: WhyHereBlock, base: WhyHereContent): WhyHereContent {
  return {
    label: block.label,
    statement: { before: block.statement.before, highlight: block.statement.highlight, after: block.statement.after },
    columns: block.columns.map((column) => ({ title: column.title, body: column.body })),
    image: photo(block.image, block.imagePosition, base.image),
    badge: { title: block.badge.title, note: block.badge.note },
    sticker: stickerOf(block.sticker, base.sticker),
  };
}

export function teamFromCms(block: TeamBlock, base: TeamContent, id: string): TeamContent {
  return {
    id,
    headline: block.headline,
    listLabel: block.listLabel,
    prevLabel: block.prevLabel,
    nextLabel: block.nextLabel,
    members: block.members.map((member, i) => ({
      name: member.name,
      role: member.role,
      href: member.href,
      linkLabel: member.linkLabel,
      image: photo(member.image, member.imagePosition, base.members[i]?.image ?? { src: "", alt: member.name }),
      tone: member.tone,
      tilt: member.tilt,
    })),
  };
}

export function boardFromCms(block: BoardBlock, id: string): BoardContent {
  return { id, headline: block.headline, members: block.members.map((member) => ({ name: member.name, role: member.role })) };
}

export function councilFromCms(block: CouncilBlock): CouncilContent {
  return {
    headline: block.headline,
    lede: block.lede,
    members: block.members.map((member) => ({ name: member.name, affiliation: member.affiliation })),
  };
}

export function reportFromCms(block: ReportBlock, id: string): ReportContent {
  const cta = downloadOf(block.cta);
  if (!cta) throw new Error("The report block needs its download link.");
  return {
    id,
    coverTop: block.coverTop,
    coverTitle: block.coverTitle.map(lineOf),
    coverBottom: block.coverBottom,
    headline: block.headline,
    paragraphs: block.paragraphs.map((row) => row.text),
    spaced: block.spaced || undefined,
    cta,
    also: downloadOf(block.also),
    sticker: stickerOf(block.sticker),
  };
}

export function buildWithUsFromCms(block: BuildWithUsBlock): BuildWithUsContent {
  return {
    headline: block.headline,
    actions: block.actions.map((action) => ({ label: action.label, href: action.href, variant: action.variant })),
  };
}
/**
 * Pages that sit under a primary nav item their own path does not match, by slug: the item they
 * mark as current (src/v01/content/site.ts passes the same label as siteHeader's current).
 */
const NAV_PARENT: Record<string, string> = { "beyond-the-music": "Programs" };
/** A link row; one to another site opens in a new tab, as the file content sets them. */
const ctaLink = (value: { label: string; href: string }): LinkRef => ({
  ...link(value),
  ...(/^https?:/.test(value.href) ? { external: true } : {}),
});

const marked = (rows: { text: string; mark?: boolean | null }[]): MarkedText =>
  rows.map((row) => ({ text: row.text, ...(row.mark ? { mark: true } : {}) }));

export function codeAlongHeroFromCms(block: CodeAlongHeroBlock, base: CodeAlongHeroContent): CodeAlongHeroContent {
  const logo = image(block.logo);
  return {
    badge: block.badge,
    logo: { src: logo?.src ?? base.logo.src, alt: logo?.alt ?? base.logo.alt, size: block.logoSize },
    headline: marked(block.headline),
    credit: block.credit,
    creditEmphasis: block.creditEmphasis,
    lede: block.lede.map((row) => row.paragraph),
    primaryCta: ctaLink(block.primaryCta),
    secondaryCta: ctaLink(block.secondaryCta),
    still: image(block.still, block.stillPosition) ?? base.still,
  };
}

export function codeAlongStreamingFromCms(block: CodeAlongStreamingBlock, base: NowStreamingContent): NowStreamingContent {
  return {
    badge: block.badge,
    headline: block.headline,
    playLabel: block.playLabel,
    playHref: block.playHref,
    image: image(block.image, block.imagePosition) ?? base.image,
    cta: ctaLink(block.cta),
  };
}

export function codeAlongStatFromCms(block: CodeAlongStatBlock): StatContent {
  return { badge: block.badge, value: block.value, caption: block.caption };
}

export function codeAlongEpisodesFromCms(block: CodeAlongEpisodesBlock, base: EpisodesContent): EpisodesContent {
  return {
    badge: block.badge,
    headline: block.headline,
    lede: block.lede,
    episodes: block.episodes.map((row, index) => ({
      id: `ep-${index + 1}`,
      badge: row.badge,
      title: row.title,
      href: row.href,
      watch: row.watch,
      image: image(row.image, row.imagePosition) ?? base.episodes[index]?.image ?? base.episodes[0].image,
    })),
    // The block has no field for this yet, so the link comes from the content file.
    submit: base.submit,
  };
}

export function codeAlongAboutFromCms(block: CodeAlongAboutBlock): AboutShowContent {
  return {
    badge: block.badge,
    headline: marked(block.headline),
    body: block.body.map((row) => row.paragraph),
    cta: ctaLink(block.cta),
    codeLabel: block.codeLabel,
    code: block.code.map((line) =>
      (line.tokens ?? []).map((token) => ({ text: token.text, ...(token.kind ? { kind: token.kind } : {}) })),
    ),
  };
}export function codeAlongHostsFromCms(block: CodeAlongHostsBlock, base: HostsContent): HostsContent {
  return {
    badge: block.badge,
    headline: block.headline,
    lede: block.lede,
    hosts: block.hosts.map((row, index) => ({
      name: row.name,      role: row.role,
      image: image(row.image) ?? base.hosts[index]?.image ?? base.hosts[0].image,
    })),
  };}

export function codeAlongTeachFromCms(block: CodeAlongTeachBlock): TeachContent {
  return { badge: block.badge, headline: marked(block.headline), lede: block.lede, cta: ctaLink(block.cta) };
}

/** The form's endpoint and messages are code, so they come from the file content. */
export function codeAlongBeFirstFromCms(block: CodeAlongBeFirstBlock, base: BeFirstContent): BeFirstContent {
  return {
    badge: block.badge,
    headline: block.headline,
    lede: block.lede,
    label: block.label,
    placeholder: block.placeholder,
    submit: block.submit,
    fine: block.fine,
    fineEmphasis: block.fineEmphasis,
    subscribe: base.subscribe,
    messages: base.messages,
  };
}

const lines = (rows: { line: string }[]) => rows.map((row) => row.line);

export function beyondReadyHeroFromCms(block: BeyondReadyHeroBlock): BeyondReadyHeroContent {
  return {
    breadcrumb: { links: block.breadcrumb.map(link), current: block.breadcrumbCurrent },
    cover: {
      brand: block.brand,
      cohort: block.cohort,
      title: lines(block.title),
      facts: block.facts.map((fact) => ({ label: fact.label, value: fact.value })),
    },
    claim: { before: block.claimBefore, highlight: block.claimHighlight },
    lede: block.lede,
    primary: link(block.primary),
    secondary: link(block.secondary),
    groups: link(block.groups),
    image: image(block.image, block.imagePosition) ?? { src: "", alt: "" },
  };
}

export function beyondReadyRolesFromCms(block: BeyondReadyRolesBlock): BeyondReadyRolesContent {
  return {
    headline: lines(block.headline),
    intro: block.intro,
    groupLabel: block.groupLabel,
    problemLabel: block.problemLabel,
    buildLabel: block.buildLabel,
    roles: block.roles.map((role) => ({ key: role.slug, label: role.label, problem: role.problem, build: role.build })),
  };
}

export function beyondReadySkillsFromCms(block: BeyondReadySkillsBlock): BeyondReadySkillsContent {
  return {
    headline: lines(block.headline),
    intro: block.intro,
    skills: block.skills.map((skill) => ({ name: skill.name, body: skill.body })),
    centerLabel: block.centerLabel,
    loopLabel: block.loopLabel,
  };
}

export function beyondReadyWeekFromCms(block: BeyondReadyWeekBlock): BeyondReadyWeekContent {
  return {
    headline: lines(block.headline),
    intro: block.intro,
    days: block.days.map((day) =>
      day.off
        ? { day: day.day, off: day.off }
        : { day: day.day, card: { title: day.title ?? "", note: day.note ?? "", tone: day.tone ?? "paper" } },
    ),
    closing: block.closing,
  };
}

export function beyondReadyWhyFromCms(block: BeyondReadyWhyBlock): BeyondReadyWhyContent {
  return { headline: block.headline, claim: { before: block.claimBefore, highlight: block.claimHighlight }, body: block.body };
}

export function beyondReadyFaqFromCms(block: BeyondReadyFaqBlock): FaqContent {
  return {
    headline: block.headline,
    items: block.items.map((item) => ({
      question: item.question,
      answer: opt(item.answer),
      open: item.open || undefined,
    })),
  };
}

export function beyondReadyJoinFromCms(block: BeyondReadyJoinBlock): BeyondReadyJoinContent {
  return {
    headline: block.headline,
    body: lines(block.body),
    aside: { lines: lines(block.asideLines), cta: link(block.cta) },
    bring: {
      headline: block.bringHeadline,
      items: block.bringItems.map((item) => ({ title: item.title, body: item.body, link: link(item.link) })),
    },
  };
}

/** The Sign up page's breadcrumb. */
export function signupBreadcrumbFromCms(block: SignupBreadcrumbBlock): SignupPageContent["breadcrumb"] {
  return { ariaLabel: block.ariaLabel, home: link(block.home), current: block.current };
}

/** The Sign up form. Its endpoint and messages are code, so they come from the file content. */
export function signupFormFromCms(block: SignupFormBlock, base: SignupContent): SignupContent {
  const input = (field: { label: string; placeholder: string }) => ({ label: field.label, placeholder: field.placeholder });
  const options = (field: { label: string; options: { option: string }[] }) => ({
    label: field.label,
    options: field.options.map((row) => row.option),
  });
  return {
    ariaLabel: block.ariaLabel,
    headline: block.headline,
    lede: block.lede,
    words: { ...block.words },
    fields: {
      name: input(block.fields.name),
      email: input(block.fields.email),
      interest: options(block.fields.interest),
      zip: input(block.fields.city),
      language: options(block.fields.language),
    },
    submit: block.submit,
    note: block.note,
    subscribe: base.subscribe,
    messages: base.messages,
    sticker: image(block.sticker, block.stickerPosition),
  };
}

export function signupStepsFromCms(block: SignupStepsBlock): NonNullable<SignupPageContent["next"]> {
  return { headline: block.headline, steps: block.steps.map((row) => ({ title: row.title, body: row.body })) };
}

export function signupTilesFromCms(block: SignupTilesBlock): SignupPageContent["tiles"] {
  return block.tiles.map((tile) => ({ lines: tile.lines.map((row) => row.line), link: link(tile.link), surface: tile.surface }));
}

export function volunteerHeroFromCms(block: VolunteerHeroBlock): Pick<SimplePageContent, "hero" | "actions"> {
  return {
    hero: {
      breadcrumb: { ariaLabel: block.breadcrumbLabel, home: { label: block.homeLabel, href: block.homeHref }, current: block.current },
      headline: block.headline.map((row) => row.line),
      lede: block.lede,
    },
    actions: block.actions?.length
      ? block.actions.map((action) => ({ ...link(action), ...(action.external ? { external: true } : {}), variant: action.variant }))
      : undefined,
  };
}

export function volunteerWaysFromCms(block: VolunteerWaysBlock): WaysContent & { surface: Surface } {
  return {
    headline: block.headline.map((row) => row.line),
    surface: block.surface as Surface,
    items: block.items.map((item) =>
      item.kind === "link" && item.link?.label && item.link.href
        ? {
            kind: "link" as const,
            title: item.title,
            body: item.body,
            link: { ...link({ label: item.link.label, href: item.link.href }), ...(item.link.external ? { external: true } : {}) },
          }
        : { kind: "text" as const, title: item.title, body: item.body },
    ),
  };
}

export function volunteerClosingFromCms(block: VolunteerClosingBlock): SimplePageContent["closing"] {
  return { headline: block.headline, cta: link(block.cta) };
}

/** Where a page sits, for the parts of the header that depend on it. */
type Place = {
  /** The nav item this page sits under when its path is not the item's link. */
  parent?: string;
  locale: Locale;
  /** The path after the locale: "" for Home, "/donate" for Donate. */
  path: string;
  /** The languages this page exists in. */
  locales: Locale[];
  /** The site the page belongs to. bgc is English only, with no language switch and no /en prefix. */
  site?: Site;
  /** The nav item this page sits under, as its English label ("Programs") or its path after the locale ("/about"). */
  navCurrent?: string;
};

/** The Donate opener. The Donorbox form, its campaign and the fallback address are code, from the file content. */
export function donateGiveFromCms(block: DonateGiveBlock, base: DonatePageContent["give"]): DonatePageContent["give"] {
  return {
    breadcrumb: { ariaLabel: block.breadcrumbAriaLabel, home: link(block.breadcrumbHome), current: block.breadcrumbCurrent },
    headline: [block.headlineFirst, block.headlineAccent],
    tagline: block.tagline,    body: block.body.map((row) => row.line),
    trust: block.trust,
    otherWays: link(block.otherWays),
    fallback: { ...base.fallback, label: block.fallbackLabel },
    donorbox: { ...base.donorbox, ariaLabel: block.donorboxAriaLabel },  };
}

/** The Donate sentence. Its sticker is code. */
export function donateStatementFromCms(block: DonateStatementBlock, base: DonatePageContent["statement"]): DonatePageContent["statement"] {
  return {
    sticker: base.sticker,
    segments: block.segments.map((row) => ({ text: row.text, ...(row.tone ? { tone: row.tone } : {}) })),
  };
}

export function donateFilmFromCms(block: DonateFilmBlock): DonatePageContent["video"] {
  return {
    href: block.href,
    ariaLabel: block.ariaLabel,
    image: image(block.image, block.imagePosition) ?? { src: "", alt: "" },
    headline: block.headline.map((row) => row.line),
    label: block.label,
  };
}

function wayFromCms(row: NonNullable<DonateWaysBlock["items"]>[number]): Way {
  if (row.kind === "link") return { kind: "link", title: row.title, body: row.body ?? "", link: { label: row.link?.label ?? "", href: row.link?.href ?? "" } };
  if (row.kind === "text") return { kind: "text", title: row.title, body: row.body ?? "" };
  return {
    kind: "details",
    title: row.title,
    paragraphs: (row.paragraphs ?? []).map((paragraph): WayParagraph =>
      paragraph.form === "lines"
        ? { lines: (paragraph.lines ?? []).map((line) => line.line) }
        : { text: (paragraph.parts ?? []).map((part) => (part.href ? { label: part.text, href: part.href } : part.text)) },
    ),
  };
}

export function donateWaysFromCms(block: DonateWaysBlock): DonatePageContent["ways"] {
  return { headline: block.headline.map((row) => row.line), items: block.items.map(wayFromCms) };
}

export function donateQuestionsFromCms(block: DonateQuestionsBlock): DonatePageContent["questions"] {
  return { headline: block.headline, items: block.items.map((row) => ({ question: row.question, answer: row.answer })) };
}

/** The language switch: this page in the other language when it has one, that language's Home otherwise. */
function languages(place: Place): HeaderContent["languages"] {
  if (place.site === "bgc") return [];
  return LOCALES.map((locale) =>
    locale === place.locale
      ? { code: locale.toUpperCase(), lang: locale, href: "#top", current: true }
      : {
          code: locale.toUpperCase(),
          lang: locale,
          href: place.locales.includes(locale) ? `/${locale}${place.path}` : `/${locale}`,
        },
  );
}

/** The header global, with the current nav item and the logo and language links set for this page. */
export function headerFromCms(header: Header, place: Place): HeaderContent | undefined {
  const logo = header.logo;
  if (!logo || typeof logo === "number" || !logo.url || !logo.width || !logo.height) return undefined;
  const here = place.site === "bgc" ? place.path : `/${place.locale}${place.path}`;
  return {
    logo: { src: logo.url, width: logo.width, height: logo.height },
    homeLabel: header.homeLabel,
    homeHref: place.path ? (place.site === "bgc" ? "/" : `/${place.locale}`) : "#top",
    navLabel: header.navLabel,
    menuLabel: header.menuLabel,
    nav: (header.nav ?? []).map((item) => ({
      label: item.label,
      href: item.href,
      // A page under a menu marks that item as current: by its parent label or navCurrent (a label or a path).
      ...(item.href === here ||
      item.label === place.parent ||
      (place.navCurrent && (item.label === place.navCurrent || item.href === `/${place.locale}${place.navCurrent}`))
        ? { current: true }
        : {}),
      ...(item.children?.length
        ? { children: item.children.map((child) => ({ title: child.title, description: child.description, href: child.href })) }
        : {}),
    })),
    languages: languages(place),
    cta: link(header.cta),
    donate: { ...link(header.donate), current: header.donate.href === here },
    campaign: header.campaign,
    languagesLabel: header.languagesLabel,
    quickLinks: header.quickLinks?.length ? header.quickLinks.map(link) : undefined,
  };
}

export function footerFromCms(footer: Footer): FooterContent | undefined {
  const logo = footer.logo;
  if (!logo || typeof logo === "number" || !logo.url || !logo.width || !logo.height) return undefined;
  return {
    logo: { src: logo.url, alt: logo.alt ?? "", width: logo.width, height: logo.height },
    tagline: footer.tagline,
    navLabel: footer.navLabel,
    columns: (footer.columns ?? []).map((column) => ({
      title: column.title,
      links: (column.links ?? []).map((row) => ({ ...link(row), ...(row.external ? { external: true } : {}) })),
    })),
    contact: {
      title: footer.contact.title,
      phone: link(footer.contact.phone),
      email: link(footer.contact.email),
      address: (footer.contact.address ?? []).map((row) => row.line),
    },
    legal: (footer.legal ?? []).map((row) => row.line),
  };
}

/** The usual section id for each block type, as Home has always used them. A block's anchor field overrides it. */
/** Beyond the Music's opener. The breadcrumb's home link and the buttons are links, the photo comes from Media. */
export function btmHeroFromCms(block: BtmHeroBlock): BtmHeroContent {
  return {
    hero: {
      breadcrumb: { ariaLabel: block.breadcrumbAriaLabel, home: link(block.home), current: block.current },
      headline: block.headline.map((row) => row.line),
      lede: block.lede,
    },
    actions: block.actions?.length ? block.actions.map((row) => ({ ...link(row), variant: row.variant })) : undefined,
    image: image(block.image, block.imagePosition),
  };
}

/** A row with a link is a link row, one without is a plain text row. */
export function btmWaysFromCms(block: BtmWaysBlock): WaysContent & { surface: Surface } {
  return {
    headline: block.headline.map((row) => row.line),
    surface: block.surface,
    items: block.items.map((row): Way =>
      row.link?.href && row.link.label
        ? { kind: "link", title: row.title, body: row.body, link: link({ label: row.link.label, href: row.link.href }) }
        : { kind: "text", title: row.title, body: row.body },
    ),
  };
}

/* Generic blocks, shared by any page and by GFX1000 comps. */

export function glanceFromCms(block: GlanceBlock): BeyondTheGameGlanceContent {
  return { label: block.label, items: block.items.map((item) => ({ label: item.label, value: item.value, note: opt(item.note) })) };
}

export function faqFromCms(block: FaqBlock): FaqContent {
  return {
    headline: block.headline,
    items: block.items.map((item) => ({ question: item.question, answer: opt(item.answer), open: item.open || undefined })),
  };
}

export function closingCtaFromCms(block: ClosingCtaBlock): ClosingCtaContent {
  return { headline: block.headline, body: opt(block.body), cta: link(block.cta), surface: block.surface };
}

export function richTextFromCms(block: RichTextBlock): RichTextContent {
  return {
    label: opt(block.label),
    headline: opt(block.headline),
    paragraphs: block.paragraphs.map((row) => row.text),
    surface: block.surface,
  };
}

export function impactHeroFromCms(block: ImpactHeroBlock): ImpactHeroContent {
  return {
    breadcrumb: { homeLabel: block.homeLabel, homeHref: block.homeHref, current: block.current },
    headline: block.headline.map((row) => ({ text: row.text, accent: row.accent || undefined })),
    lede: block.lede,
  };
}

export function impactNetworkFromCms(block: ImpactNetworkBlock): NetworkContent {
  const [first, second, third] = block.captions.map((caption) => ({ title: caption.title, body: caption.body, tone: caption.tone }));
  if (!first || !second || !third) throw new Error("The impactNetwork block needs three captions.");
  return {
    ariaLabel: block.ariaLabel,
    hub: { value: block.hub.value, label: block.hub.label },
    passed: { value: block.passed.value, label: block.passed.label },
    reach: { value: block.reach.value, label: block.reach.label },
    captions: [first, second, third],
  };
}

export function impactStoriesFromCms(block: ImpactStoriesBlock): StoriesContent {
  return {
    headline: block.headline.map(lineOf),
    lede: block.lede,
    stories: block.stories.map((story) => {
      const photo = image(story.image, story.imagePosition);
      if (!photo) throw new Error("Every impact story needs its photo.");
      return {
        surface: story.surface as Surface,
        image: photo,
        imageSide: story.imageSide,
        meta: story.meta,
        title: story.title,
        body: story.body,
        stats: opt(story.stats),
        link: link(story.link),
      };
    }),
  };
}

export function impactQuotesFromCms(block: ImpactQuotesBlock): QuotesContent {
  return {
    groupLabel: block.groupLabel,
    dotsLabel: block.dotsLabel,
    dotLabel: block.dotLabel,
    slides: block.slides.map((slide) => ({ quote: slide.quote, caption: slide.caption })),
  };
}

export function impactPartnersFromCms(block: ImpactPartnersBlock): FreePartnersContent {
  return {
    headline: block.headline.map(lineOf),
    aside: { title: block.asideTitle, note: block.asideNote },
    partners: block.partners.flatMap((row): FreePartnersContent["partners"] => {
      const media = row.logo;
      if (media && typeof media !== "number" && media.url && media.width && media.height) {
        return [{ logo: { src: media.url, alt: media.alt ?? "", width: media.width, height: media.height, maxHeight: row.maxHeight ?? 44 } }];
      }
      return row.name ? [{ name: row.name }] : [];
    }),
  };
}

export function legalDocFromCms(block: LegalDocBlock): LegalDocContent {
  return {
    label: opt(block.label),
    title: block.title,
    updated: opt(block.updated),
    items: block.items.map((row) => ({ kind: row.kind, text: row.text })),
  };
}

export function linkCardFromCms(block: LinkCardBlock): LinkCardContent {
  return {
    headline: block.headline,
    lede: block.lede,
    questions: opt(block.questions),
    email: block.email,
    links: block.links.map((row) => ({ label: row.label, blurb: row.blurb, href: row.href })),
    qr: { title: block.qrTitle, body: block.qrBody, alt: block.qrAlt, image: block.qrImage, href: block.qrHref },
    donate: { label: block.donateLabel, href: block.donateHref },
    footer: block.footer,
  };
}

export function videoHeroFromCms(block: VideoHeroBlock): VideoHeroContent {
  return {
    headline: block.headline,
    body: block.body,
    cta: link(block.cta),
    videoUrl: block.videoUrl,
    poster: image(block.poster, block.posterPosition),
    surface: block.surface ?? "ink",
  };
}

export function statsBandFromCms(block: StatsBandBlock): StatsBandContent {
  return { headline: block.headline, stats: block.stats.map((stat) => ({ value: stat.value, text: stat.text })) };
}

export function newsTeaserFromCms(block: NewsTeaserBlock, posts: News[]): NewsTeaserContent {
  return {
    headline: block.headline,
    readLabel: block.readLabel,
    viewAll: link(block.viewAll),
    posts: posts.slice(0, block.count).map((post) => ({ title: post.title, href: `/news/${post.slug}`, image: image(post.image) })),
  };
}

/** The finder lists the published Programs of the page's own site; the caller has already scoped them. */
export function programFinderFromCms(block: ProgramFinderBlock, programs: ProgramDoc[]): ProgramFinderContent {
  return {
    headline: block.headline,
    lede: opt(block.lede),
    locationLabel: block.locationLabel,
    allCitiesLabel: block.allCitiesLabel,
    ageLabel: block.ageLabel,
    allAgesLabel: block.allAgesLabel,
    resultsLabel: block.resultsLabel,
    clearLabel: block.clearLabel,
    empty: { title: block.emptyTitle, body: block.emptyBody, cta: block.emptyCta?.label && block.emptyCta.href ? link({ label: block.emptyCta.label, href: block.emptyCta.href }) : undefined },
    ageGroups: block.ageGroups.map((group) => ({ key: group.key, label: group.label })),
    programs: programs.map((program) => ({ ...programFromCms(program), city: opt(program.city), ageGroup: opt(program.ageGroup) })),
  };
}

export function cityMapFromCms(block: CityMapBlock): CityMapContent {
  return {
    headline: block.headline,
    lede: opt(block.lede),
    image: image(block.image),
    cities: block.cities.map((city) => ({ name: city.name, description: city.description, x: city.x, y: city.y })),
  };
}

export function threadBandFromCms(block: ThreadBandBlock): ThreadBandContent {
  return { colors: block.colors.map((row) => row.color) };
}

export function btmClosingFromCms(block: BtmClosingBlock): { headline: string; cta: LinkRef } {
  return { headline: block.headline, cta: link(block.cta) };
}

const ANCHORS: Partial<Record<PageBlock["blockType"], string>> = {
  programList: "programs",
  cardGrid: "paths",
  eventList: "events",
  statement: "about",
  impactStats: "impact",
  audienceColumns: "partner",
  signupSentence: "signup",
  team: "team",
  board: "board",
  report: "report",
  btgStages: "stage",
  btgPath: "path",
  btgStory: "proof",
  btgTeam: "team",
  btgFaq: "faq",
  btgApply: "apply",
  donateWays: "ways",
  beyondReadyRoles: "roles",
  beyondReadySkills: "outcomes",
  beyondReadyWeek: "how",
  beyondReadyWhy: "why",
  beyondReadyFaq: "faq",
  beyondReadyJoin: "join",
  faq: "faq",
};

type PageBlock = NonNullable<Page["layout"]>[number];

/** Payload's block as the section it renders. Parts that are code (form endpoints, filter chips) come from Home's file content. */
function toSection(block: PageBlock, events: Event[], feed: LxpEvent[], site: Site, news: News[] = [], sitePrograms: ProgramDoc[] = []): SectionBlock | undefined {
  const key = block.id ?? block.blockType;
  const id = opt(block.anchor) ?? ANCHORS[block.blockType];
  switch (block.blockType) {
    case "hero":
      return { type: "hero", key, id, content: heroFromCms(block, home.hero) };
    case "nextUp":
      const nextUp = nextUpFromCms(block);
      return { type: "nextUp", key, id, content: { ...nextUp, cta: { ...nextUp.cta, href: learnHref(nextUp.cta.href, site) } } };
    case "programList":
      return { type: "programs", key, id, content: programsFromCms(block) };
    case "cardGrid":
      return { type: "paths", key, id, content: pathsFromCms(block) };
    case "eventList":
      return { type: "events", key, id, content: eventsFromLxp(block, home.events, feed, site) };
    case "statement":
      return { type: "about", key, id, content: aboutFromCms(block) };    case "impactStats":
      return { type: "impact", key, id, content: impactFromCms(block) };
    case "mediaSplit":
      return { type: "film", key, id, content: filmFromCms(block) };
    case "logoWall":
      return { type: "partners", key, id, content: partnersFromCms(block) };
    case "audienceColumns":
      return { type: "partnerCta", key, id, content: partnerCtaFromCms(block) };
    case "signupSentence":
      return { type: "signup", key, id, content: signupFromCms(block, home.signup) };    case "eventsHero":
      return { type: "eventsHero", key, id, content: eventsHeroFromCms(block, events) };
    case "sessionList":
      return { type: "sessionList", key, id, content: sessionListFromCms(block, eventsPage.list, events) };    case "eventArchive":
      return { type: "archive", key, id, content: archiveFromCms(block) };
    case "impactReportFrame":
      return { type: "impactReportFrame", key, id, content: { src: block.src, title: block.title } };
    case "emailSignup":
      return { type: "neverMiss", key, id, content: neverMissFromCms(block, eventsPage.neverMiss) };
    case "aboutHero":
      return { type: "aboutHero", key, id, content: aboutHeroFromCms(block, aboutPage.hero) };
    case "founder":
      return { type: "founder", key, id, content: founderFromCms(block, aboutPage.founder) };
    case "whatWeDo":
      return { type: "whatWeDo", key, id, content: whatWeDoFromCms(block, aboutPage.whatWeDo) };
    case "whyHere":
      return { type: "whyHere", key, id, content: whyHereFromCms(block, aboutPage.whyHere) };
    case "team":
      return { type: "team", key, id, content: teamFromCms(block, aboutPage.team, id ?? "team") };
    case "board":
      return { type: "board", key, id, content: boardFromCms(block, id ?? "board") };
    case "council":
      return { type: "council", key, id, content: councilFromCms(block) };
    case "report":
      return { type: "report", key, id, content: reportFromCms(block, id ?? "report") };
    case "buildWithUs":
      return { type: "buildWithUs", key, id, content: buildWithUsFromCms(block) };
    case "centersHero":
      return { type: "centersHero", key, id, content: centersHeroFromCms(block, centers.hero) };
    case "centersLocations":
      return { type: "centersLocations", key, id, content: centersLocationsFromCms(block) };
    case "centersInside":
      return { type: "centersInside", key, id, content: centersInsideFromCms(block) };
    case "centersStats":
      return { type: "centersStats", key, id, content: centersStatsFromCms(block) };
    case "centersQuote":
      return { type: "centersQuote", key, id, content: centersQuoteFromCms(block) };
    case "centersJoin":
      return { type: "centersJoin", key, id, content: centersJoinFromCms(block, centers.join, id ?? centers.join.id) };
    case "centersBring":
      return { type: "centersBring", key, id, content: centersBringFromCms(block) };
    case "btgHero":
      return { type: "btgHero", key, id, content: btgHeroFromCms(block) };
    case "btgGlance":
      return { type: "btgGlance", key, id, content: btgGlanceFromCms(block) };
    case "btgStages":
      return { type: "btgStages", key, id, content: btgStagesFromCms(block) };
    case "btgPath":
      return { type: "btgPath", key, id, content: btgPathFromCms(block) };
    case "btgStory":
      return { type: "btgStory", key, id, content: btgStoryFromCms(block) };
    case "btgTeam":
      return { type: "btgTeam", key, id, content: btgTeamFromCms(block) };
    case "btgFaq":
      return { type: "btgFaq", key, id, content: btgFaqFromCms(block) };
    case "btgApply":
      return { type: "btgApply", key, id, content: btgApplyFromCms(block) };
    case "btmHero":
      return { type: "btmHero", key, id, content: btmHeroFromCms(block) };
    case "btmWays":
      return { type: "btmWays", key, id, content: btmWaysFromCms(block) };
    case "btmClosing":
      return { type: "btmClosing", key, id, content: btmClosingFromCms(block) };
    case "codeAlongHero":
      return { type: "codeAlongHero", key, id, content: codeAlongHeroFromCms(block, codeAlong.hero) };
    case "codeAlongStreaming":
      return { type: "codeAlongStreaming", key, id, content: codeAlongStreamingFromCms(block, codeAlong.streaming) };
    case "codeAlongStat":
      return { type: "codeAlongStat", key, id, content: codeAlongStatFromCms(block) };
    case "codeAlongEpisodes":
      return { type: "codeAlongEpisodes", key, id, content: codeAlongEpisodesFromCms(block, codeAlong.episodes) };
    case "codeAlongAbout":
      return { type: "codeAlongAbout", key, id, content: codeAlongAboutFromCms(block) };
    case "codeAlongHosts":
      return { type: "codeAlongHosts", key, id, content: codeAlongHostsFromCms(block, codeAlong.hosts) };
    case "codeAlongTeach":
      return { type: "codeAlongTeach", key, id, content: codeAlongTeachFromCms(block) };
    case "codeAlongBeFirst":
      return { type: "codeAlongBeFirst", key, id, content: codeAlongBeFirstFromCms(block, codeAlong.beFirst) };
    case "donateGive":
      return { type: "donateGive", key, id, content: donateGiveFromCms(block, donate.give) };
    case "donateStatement":
      return { type: "donateStatement", key, id, content: donateStatementFromCms(block, donate.statement) };
    case "donateFilm":
      return { type: "donateFilm", key, id, content: donateFilmFromCms(block) };
    case "donateWays":
      return { type: "donateWays", key, id, content: donateWaysFromCms(block) };
    case "donateQuestions":
      return { type: "donateQuestions", key, id, content: donateQuestionsFromCms(block) };
    case "beyondReadyHero":
      return { type: "beyondReadyHero", key, id, content: beyondReadyHeroFromCms(block) };
    case "beyondReadyRoles":
      return { type: "beyondReadyRoles", key, id, content: beyondReadyRolesFromCms(block) };
    case "beyondReadySkills":
      return { type: "beyondReadySkills", key, id, content: beyondReadySkillsFromCms(block) };
    case "beyondReadyWeek":
      return { type: "beyondReadyWeek", key, id, content: beyondReadyWeekFromCms(block) };
    case "beyondReadyWhy":
      return { type: "beyondReadyWhy", key, id, content: beyondReadyWhyFromCms(block) };
    case "beyondReadyFaq":
      return { type: "beyondReadyFaq", key, id, content: beyondReadyFaqFromCms(block) };
    case "beyondReadyJoin":
      return { type: "beyondReadyJoin", key, id, content: beyondReadyJoinFromCms(block) };
    case "partnerHero":
      return { type: "partnerHero", key, id, content: partnerHeroFromCms(block) };
    case "partnerCompany":
      return { type: "partnerCompany", key, id, content: partnerCompanyFromCms(block) };
    case "partnerWho":
      return { type: "partnerWho", key, id, content: partnerWhoFromCms(block) };
    case "partnerContact":
      return { type: "partnerContact", key, id, content: partnerContactFromCms(block, partner.contact) };
    case "signupBreadcrumb":
      return { type: "signupBreadcrumb", key, id, content: signupBreadcrumbFromCms(block) };
    case "signupForm":
      return { type: "signupForm", key, id, content: signupFormFromCms(block, signupPage.form) };
    case "signupSteps":
      return { type: "signupSteps", key, id, content: signupStepsFromCms(block) };
    case "signupTiles":
      return { type: "signupTiles", key, id, content: { tiles: signupTilesFromCms(block) } };
    case "volunteerHero":
      return { type: "volunteerHero", key, id, content: volunteerHeroFromCms(block) };
    case "volunteerWays":
      return { type: "volunteerWays", key, id, content: volunteerWaysFromCms(block) };
    case "volunteerClosing":
      return { type: "volunteerClosing", key, id, content: volunteerClosingFromCms(block) };
    case "glance":
      return { type: "glance", key, id, content: glanceFromCms(block) };
    case "faq":
      return { type: "faq", key, id, content: faqFromCms(block) };
    case "closingCta":
      return { type: "closingCta", key, id, content: closingCtaFromCms(block) };
    case "richText":
      return { type: "richText", key, id, content: richTextFromCms(block) };
    case "threadBand":
      return { type: "threadBand", key, id, content: threadBandFromCms(block) };
    case "videoHero":
      return { type: "videoHero", key, id, content: videoHeroFromCms(block) };
    case "statsBand":
      return { type: "statsBand", key, id, content: statsBandFromCms(block) };
    case "newsTeaser":
      return { type: "newsTeaser", key, id, content: newsTeaserFromCms(block, news) };
    case "programFinder":
      return { type: "programFinder", key, id, content: programFinderFromCms(block, sitePrograms) };
    case "cityMap":
      return { type: "cityMap", key, id, content: cityMapFromCms(block) };
    case "impactHero":
      return { type: "impactHero", key, id, content: impactHeroFromCms(block) };
    case "impactNetwork":
      return { type: "impactNetwork", key, id, content: impactNetworkFromCms(block) };
    case "impactStories":
      return { type: "impactStories", key, id, content: impactStoriesFromCms(block) };
    case "impactQuotes":
      return { type: "impactQuotes", key, id, content: impactQuotesFromCms(block) };
    case "impactPartners":
      return { type: "impactPartners", key, id, content: impactPartnersFromCms(block) };
    case "legalDoc":
      return { type: "legalDoc", key, id, content: legalDocFromCms(block) };
    case "linkCard":
      return { type: "linkCard", key, id, content: linkCardFromCms(block) };
    default:
      return undefined;
  }
}

const published = (doc: { _status?: string | null }) => doc._status !== "draft";

/** Blocks whose events list falls back to every event on this site when nothing is picked. */
const PICKS_EVENTS = new Set<PageBlock["blockType"]>(["eventList", "eventsHero", "sessionList"]);

/** A page's own footer links, added to the end of the last column, as siteFooter's extraLinks does. */
function withFooterLinks(footer: FooterContent, links: Page["footerLinks"]): FooterContent {
  if (!links?.length) return footer;
  const extra = links.map((row) => ({ ...link(row), ...(row.external ? { external: true } : {}) }));
  const last = footer.columns.length - 1;
  return {
    ...footer,
    columns: footer.columns.map((column, index) => (index === last ? { ...column, links: [...column.links, ...extra] } : column)),
  };
}

/** True inside the editor's preview: the page, header, footer and posts then show their latest draft. */
async function previewing(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    // Outside a request (the seed script, a build step) there is no draft mode.
    return false;
  }
}

/** A global read as a draft can hold its logo as a bare id; swap in the Media document so the chrome can use its file. */
async function withLogo<T extends { logo?: number | Media | null }>(payload: Payload, global: T | undefined, preview: boolean): Promise<T | undefined> {
  if (!global || typeof global.logo !== "number") return global;
  const logo = await payload.findByID({ collection: "media", id: global.logo, depth: 0, context: { preview } }).catch(() => null);
  return logo ? { ...global, logo } : global;
}

/** The CMS, or null when this build has no database. */
async function cms(): Promise<Payload | null> {
  if (!process.env.DATABASE_URI && !process.env.PAYLOAD_DATABASE_URL) return null;
  return getPayload({ config });
}

/**
 * The events an event list shows: the ones it picked, in its order, or every
 * published event on this site, soonest first. Past events hide themselves in the section.
 */
async function eventsFor(payload: Payload, block: { events?: (number | Event)[] | null }, locale: Locale, site: Site): Promise<Event[]> {
  const picked = (block.events ?? []).filter((event): event is Event => typeof event === "object" && published(event));
  if (block.events?.length) return picked;
  const { docs } = await payload.find({
    collection: "events",
    where: { site: { equals: site }, _status: { equals: "published" } },
    sort: "startsAt",
    locale,
    fallbackLocale: "en",
    depth: 1,
    limit: 100,
  });
  return docs;
}

/**
 * The header as the LXP-first sites show it: the Events item goes straight to the LXP's events
 * page, and Sign in is added, set here per site because the header collection has no field for it.
 */
export function toLearnHeader(source: HeaderContent, site: Site): HeaderContent {
  // bcc only: the Events item becomes the Learn menu (live sessions and on-demand series).
  const header = site === "bcc" ? withLearnMenu(source) : source;
  const go = (item: LinkRef): LinkRef => ({ ...item, href: learnHref(item.href, site) });
  return {
    ...header,
    nav: header.nav.map((item) => ({
      ...item,
      href: learnHref(item.href, site),
      ...(item.children ? { children: item.children.map((child) => ({ ...child, href: learnHref(child.href, site) })) } : {}),
    })),
    quickLinks: header.quickLinks?.map(go),
    signIn: { label: "Sign in", href: signInUrl(site) },
    // bcc only: the header Sign up button opens the LXP sign-up. The /sign-up form page and ?for= links stay.
    ...(site === "bcc" ? { cta: { ...header.cta, href: signUpUrl(site) } } : {}),
  };
}

export function toLearnFooter(footer: FooterContent, site: Site): FooterContent {
  if (site !== "bcc") {
    return { ...footer, columns: footer.columns.map((column) => ({ ...column, links: column.links.map((item) => ({ ...item, href: learnHref(item.href, site) })) })) };
  }
  // bcc only: the footer's Events link says Learn and goes to the Learn page, and one Events link follows it, to Learn's Live section.
  const eventsHref = learnEventsUrl(site);
  const isLearn = (href: string) => /^\/(?:(?:en|es)\/)?learn\/?$/.test(href);
  const rename = (item: LinkRef): LinkRef =>
    isSiteEventsPath(item.href) ? { ...item, label: item.href.startsWith("/es") ? "Aprende" : "Learn", href: item.href.replace(/events\/?$/, "learn") } : item;
  return {
    ...footer,
    columns: footer.columns.map((column) => ({
      ...column,
      links: column.links
        .filter((item) => item.href !== eventsHref)
        .flatMap((item) => {
          const learn = rename(item);
          if (!isLearn(learn.href)) return [learn];
          const es = learn.href.startsWith("/es");
          return [learn, { label: es ? "Eventos" : "Events", href: `/${es ? "es" : "en"}/learn#live` }];
        }),
    })),
  };
}

/**
 * The Field Ready waitlist button goes to its entry in the LXP feed (register_url), found by program or
 * slug. With no such entry yet it keeps its current target.
 * TODO(LXP): confirm the Field Ready slug the feed will use; this matches "field-ready" and "beyond-ready".
 */
function withFieldReadyLink(section: SectionBlock, feed: LxpEvent[]): SectionBlock {
  if (section.type !== "programs") return section;
  const entry = feed.find((event) => /^(field|beyond)-ready/.test(event.program ?? event.slug));
  if (!entry) return section;
  const content = section.content;
  return {
    ...section,
    content: {
      ...content,
      programs: content.programs.map((program) =>
        /waitlist/i.test(program.cta.label) && /(field|beyond)-ready/.test(program.cta.href)
          ? { ...program, cta: { ...program.cta, href: entry.register_url } }
          : program,
      ),
    },
  } as SectionBlock;
}

/**
 * A site's header and footer on their own, for routes that are not a Pages document (the bgc news list and
 * articles). The same chrome loadPage puts on a page: the published globals, or the file chrome until the site has its own.
 */
export async function loadSiteChrome(site: Site, path = "/news"): Promise<PageChrome> {
  const fallback: PageChrome = {
    header: toLearnHeader({ ...siteHeader(), languages: [] }, site),
    footer: toLearnFooter(siteFooter(), site),
  };
  try {
    const payload = await cms();
    if (!payload) return fallback;
    const preview = await previewing();
    const chrome = { where: { site: { equals: site } }, locale: "en" as const, fallbackLocale: "en" as const, depth: 1, limit: 1, draft: preview, context: { preview } };
    const [headers, footers] = await Promise.all([payload.find({ collection: "headers", ...chrome }), payload.find({ collection: "footers", ...chrome })]);
    const live = <T extends { _status?: string | null }>(doc: T | undefined) => (doc && (preview || doc._status !== "draft") ? doc : undefined);
    const header = await withLogo(payload, live(headers.docs[0]), preview);
    const footer = await withLogo(payload, live(footers.docs[0]), preview);
    const place = { locale: "en" as const, path, locales: ["en" as const], site, navCurrent: "News" };
    return {
      header: toLearnHeader((header && headerFromCms(header, place)) ?? fallback.header, site),
      footer: toLearnFooter((footer && footerFromCms(footer)) || fallback.footer, site),
    };
  } catch (error) {
    console.warn(`Payload unavailable, the ${site} chrome falls back to the file content`, error);
    return fallback;
  }
}

export type LoadedPage = BlocksPageContent & { title: string; description?: string; locales: Locale[] };

/**
 * A published page of this site by slug, its blocks in order, with the header and footer globals.
 * "missing" when there is no such page or it has no copy in this language yet (a page is in Spanish
 * once its Spanish title is filled in). "offline" when the database is unset or down, so the caller
 * can fall back to the file content.
 */
export async function loadPage(slug: string, locale: Locale, site: Site = THIS_SITE): Promise<LoadedPage | "missing" | "offline"> {
  let payload: Payload | null;
  try {
    payload = await cms();
  } catch (error) {
    console.warn("Payload unavailable, falling back to the file content", error);
    return "offline";
  }
  if (!payload) return "offline";
  try {
    const preview = await previewing();
    // The preview reads each document's latest draft. context.preview lets draft uploads keep their address.
    const read = { draft: preview, context: { preview } };
    const where = { site: { equals: site }, slug: { equals: slug }, ...(preview ? {} : { _status: { equals: "published" as const } }) };
    const titles = await payload.find({ collection: "pages", where, locale: "all", depth: 0, limit: 1, select: { title: true }, ...read });
    const title = titles.docs[0]?.title as unknown as Partial<Record<Locale, string | null>> | undefined;
    if (!title) return "missing";
    // The preview shows the language being edited even before its title is filled in.
    const locales = LOCALES.filter((code) => title[code] || (preview && code === locale));
    if (!locales.includes(locale)) return "missing";

    const chrome = { where: { site: { equals: site } }, locale, fallbackLocale: "en" as const, depth: 1, limit: 1, ...read };
    const [{ docs }, headers, footers] = await Promise.all([
      payload.find({ collection: "pages", where, locale, fallbackLocale: "en", depth: 2, limit: 1, ...read }),
      payload.find({ collection: "headers", ...chrome }),
      payload.find({ collection: "footers", ...chrome }),
    ]);
    const header = headers.docs[0];
    const footer = footers.docs[0];
    // A header or footer that was never published (or does not exist for this site) has no live copy: the page keeps the file chrome until someone publishes it.
    const live = <T extends { _status?: string | null }>(doc: T | undefined) => (doc && (preview || doc._status !== "draft") ? doc : undefined);
        // A draft read can leave its logo as a bare id, so fetch the file when that happens.
    const liveHeader = await withLogo(payload, live(header), preview);
    const liveFooter = await withLogo(payload, live(footer), preview);
    const page = docs[0];
    if (!page) return "missing";

    // Newest posts of this site, read once for every news teaser on the page.
    const teaserCount = Math.max(0, ...(page.layout ?? []).flatMap((block) => (block.blockType === "newsTeaser" ? [block.count] : [])));
    const teasers = teaserCount
      ? (
          await payload.find({
            collection: "news",
            where: { site: { equals: site }, _status: { equals: "published" } },
            sort: "-date",
            locale,
            fallbackLocale: "en",
            depth: 1,
            limit: teaserCount,
          })
        ).docs
      : [];
    // Published programs of this site only, read once for every program finder on the page.
    const sitePrograms = (page.layout ?? []).some((block) => block.blockType === "programFinder")
      ? (
          await payload.find({
            collection: "programs",
            where: { site: { equals: site }, _status: { equals: "published" } },
            sort: "createdAt",
            locale,
            fallbackLocale: "en",
            depth: 1,
            limit: 100,
          })
        ).docs
      : [];
    // The homepage list and the Field Ready waitlist link read the LXP feed, once per page.
    const wantsFeed = (page.layout ?? []).some((block) => block.blockType === "eventList" || block.blockType === "programList");
    const feed = wantsFeed ? (await fetchLxpEvents({ brand: site, when: "upcoming", limit: 12 })).events : [];
    const blocks = (
      await Promise.all(
        (page.layout ?? []).map(async (block) =>
          toSection(block, PICKS_EVENTS.has(block.blockType) && "events" in block && block.blockType !== "eventList" ? await eventsFor(payload, block, locale, site) : [], feed, site, teasers, sitePrograms),
        ),
      )
    ).map((section) => (section ? withFieldReadyLink(section, feed) : section));
    const path = slug === "home" ? "" : `/${slug}`;
    const place = { locale, path, locales, site, navCurrent: opt(page.navCurrent), parent: NAV_PARENT[slug] };
    return {
      title: page.title,
      description: opt(page.description),
      locales,
      // Until the site's header and footer are filled in, the chrome comes from src/v01/content/site.ts.
      header: toLearnHeader((liveHeader && headerFromCms(liveHeader, place)) ?? { ...siteHeader({ homeHref: path ? undefined : "#top" }), languages: languages(place) }, site),
      footer: toLearnFooter(withFooterLinks((liveFooter && footerFromCms(liveFooter)) || siteFooter(), page.footerLinks), site),
      blocks: blocks.filter((block): block is SectionBlock => Boolean(block)),
    };
  } catch (error) {
    console.warn(`Payload unavailable, /${locale}/${slug} falls back to the file content`, error);
    return "offline";
  }
}
/**
 * A Payload upload as a repo path. Seeded uploads keep the public/ path they came from
 * in source, so a post shows the same file as before; an upload made in the admin has no
 * source, or a different file name, and is served from the CMS.
 */
function mediaPath(media: number | Media | null | undefined): { src: string; alt: string } | undefined {
  if (!media || typeof media === "number") return undefined;
  if (media._status === "draft" && !media.url) return undefined;
  // Only a public path ("/images/...") is a repo file; a tag like bgc/<file> or live-import:<file> names an upload, served from the CMS.
  const fromRepo = media.source?.startsWith("/") && media.filename && media.source.split("/").pop() === media.filename;
  const src = fromRepo ? media.source : media.url;
  return src ? { src, alt: media.alt ?? "" } : undefined;
}

type LexicalNode = { type?: string; text?: string; fields?: { url?: string | null }; children?: LexicalNode[] };

/**
 * A post's rich text back as the body the news pages split: paragraphs on blank lines,
 * a line break as a newline and a link as [label](url), the inverse of the seed's lexical().
 * Other formatting (bold, headings, lists) keeps its words and drops its style.
 */
export function newsBodyFromCms(body: News["body"]): string {
  const text = (node: LexicalNode): string => (node.children ?? []).map(inline).join("");
  const inline = (node: LexicalNode): string => {
    if (node.type === "text") return node.text ?? "";
    if (node.type === "linebreak") return "\n";
    if ((node.type === "link" || node.type === "autolink") && node.fields?.url) return `[${text(node)}](${node.fields.url})`;
    return text(node);
  };
  const root = (body as { root?: LexicalNode } | null)?.root;
  return (root?.children ?? []).map(text).filter(Boolean).join("\n\n");
}

/** A News post as the NewsPost the news pages take. */
export function newsPostFromCms(doc: News): NewsPost {
  const photo = mediaPath(doc.image);
  const poster = mediaPath(doc.video?.poster);
  const video = doc.video;
  return {
    slug: doc.slug,
    // The date field holds a timestamp; the pages take the day.
    date: doc.date.slice(0, 10),
    category: doc.category,
    title: doc.title,
    excerpt: doc.excerpt,
    image: photo?.src ?? "",
    imageAlt: opt(doc.imageAlt) ?? photo?.alt ?? "",
    imagePosition: opt(doc.imagePosition),
    body: newsBodyFromCms(doc.body),
    author: opt(doc.author),
    draft: doc._status === "draft" || undefined,
    links: doc.links?.length
      ? doc.links.map((row) => ({ label: row.label, url: row.href, description: opt(row.description) }))
      : undefined,
    video:
      video?.src && poster
        ? {
            src: video.src,
            poster: poster.src,
            headline: (video.headline ?? []).map((row) => row.line),
            body: video.body ?? "",
            duration: opt(video.duration),
          }
        : undefined,
  };
}

/**
 * This site's posts from the CMS, newest first, drafts included when asked (their latest
 * draft). Outside English, only posts with a title in that language. Null when the CMS is offline or has no published post here yet, so the caller
 * keeps the posts in the messages. Cached per request: the article's page and layout share it.
 */
const loadNews = cache(async (locale: Locale, includeDrafts: boolean, preview = false, site: Site = THIS_SITE): Promise<NewsPost[] | null> => {
  try {
    const payload = await cms();
    if (!payload) return null;
    if (preview) return loadNewsPreview(payload, locale, site);
    const query = { collection: "news" as const, locale, fallbackLocale: "en" as const, depth: 1, limit: 500, sort: "-date" };
    const [published, drafts] = await Promise.all([
      payload.find({ ...query, where: { site: { equals: site }, _status: { equals: "published" } } }),
      includeDrafts
        ? payload.find({ ...query, draft: true, where: { site: { equals: site }, _status: { equals: "draft" } } })
        : null,
    ]);
    if (!published.docs.length) return null;
    // A published post with unsaved edits also comes back as a draft. Keep only the published
    // copy, so the draft can never shadow its live slug and turn the article into a 404.
    const live = new Set(published.docs.flatMap((doc) => [`id:${doc.id}`, `slug:${doc.slug}`]));
    const newDrafts = (drafts?.docs ?? []).filter((doc) => !live.has(`id:${doc.id}`) && !live.has(`slug:${doc.slug}`));
    let docs = [...published.docs, ...newDrafts];
    // A post is in a language other than English once its title is filled in there, as a page is.
    if (locale !== "en") {
      const titled = await payload.find({
        collection: "news",
        where: { site: { equals: site } },
        locale,
        fallbackLocale: false,
        draft: includeDrafts,
        depth: 0,
        limit: 500,
        select: { title: true },
      });
      const ids = new Set(titled.docs.filter((doc) => doc.title).map((doc) => doc.id));
      docs = docs.filter((doc) => ids.has(doc.id));
    }
    return normalizeNews(docs.map(newsPostFromCms), { includeDrafts });
  } catch (error) {
    console.warn("Payload unavailable, news falls back to the messages", error);
    return null;
  }
});

/** The slugs of a site's published pages, or null when the CMS is unreachable. A nested page keeps its slash (about-us/faqs). */
export async function publishedPageSlugs(site: Site): Promise<string[] | null> {
  try {
    const payload = await cms();
    if (!payload) return null;
    const { docs } = await payload.find({ collection: "pages", where: { site: { equals: site }, _status: { equals: "published" } }, depth: 0, limit: 500, pagination: false, select: { slug: true } });
    const slugs = docs.map((doc) => doc.slug).filter((slug): slug is string => typeof slug === "string" && slug.length > 0);
    return slugs.length ? slugs : null;
  } catch (error) {
    console.warn("Payload unavailable, the sitemap falls back to the known pages", error);
    return null;
  }
}

/** The editor's preview of the news pages: every post of this site as its latest draft, with its draft flag cleared so the article resolves. */
async function loadNewsPreview(payload: Payload, locale: Locale, site: Site): Promise<NewsPost[] | null> {
  const found = await payload.find({
    collection: "news",
    where: { site: { equals: site } },
    locale,
    fallbackLocale: "en",
    draft: true,
    context: { preview: true },
    depth: 1,
    limit: 500,
    sort: "-date",
  });
  if (!found.docs.length) return null;
  return normalizeNews(found.docs.map((doc) => newsPostFromCms({ ...doc, _status: "published" })));
}

/**
 * The posts the news pages show: the CMS's when it has any, the messages' news.items
 * otherwise. Drafts only with includeDrafts, as normalizeNews.
 */
export async function newsPosts(
  locale: Locale,
  fallback: unknown,
  { includeDrafts = false, site = THIS_SITE }: { includeDrafts?: boolean; site?: Site } = {},
): Promise<NewsPost[]> {
  const preview = await previewing();
  return (await loadNews(locale, includeDrafts || preview, preview, site)) ?? normalizeNews(fallback, { includeDrafts });
}
/** Rows of {value} (how the CMS stores a list of plain wordRows) back as the strings. */
const wordRows = (rows: { value: string }[] | null | undefined): string[] => (rows ?? []).map((row) => row.value);

function teamPageFromCms(block: TeamPageBlock): TeamPageContent {
  return {
    back: block.back,
    hero: { ...block.hero },
    founder: { ...block.founder, press: (block.founder.press ?? []).map((row) => ({ name: row.name, href: row.href })) },
    leaders: (block.leaders ?? []).map((row) => ({ name: row.name, role: row.role, image: row.image, bio: row.bio })),
    edQuote: { ...block.edQuote },
    council: { ...block.council, members: (block.council.members ?? []).map((row) => ({ name: row.name, org: row.org, image: row.image })) },
    founderQuote: { ...block.founderQuote },
    mission: { ...block.mission, pillars: (block.mission.pillars ?? []).map((row) => ({ label: row.label, title: row.title, description: row.description })) },
  };
}

function catalystPageFromCms(block: CatalystPageBlock): CatalystPageContent {
  const rows = <T, R>(list: T[] | null | undefined, map: (row: T) => R): R[] => (list ?? []).map(map);
  return {
    hero: { ...block.hero },
    stats: rows(block.stats, (row) => ({ stat: row.stat, label: row.label })),
    gap: { ...block.gap },
    program: { ...block.program, cells: rows(block.program.cells, (row) => ({ title: row.title, text: row.text })) },
    tracks: { ...block.tracks, items: rows(block.tracks.items, (row) => ({ title: row.title, text: row.text, tags: wordRows(row.tags) })) },
    workshops: {
      ...block.workshops,
      cards: rows(block.workshops.cards, (row) => ({
        badge: row.badge,
        title: row.title,
        lead: row.lead || undefined,
        text: row.text,
        stat: row.stat || undefined,
        statSource: row.statSource || undefined,
        dates: row.dates?.length ? wordRows(row.dates) : undefined,
        cta: row.cta,
        href: row.href,
        facilitator: row.facilitator?.name
          ? { name: row.facilitator.name, role: row.facilitator.role || undefined, bio: row.facilitator.bio ?? "", photo: row.facilitator.photo ?? "" }
          : undefined,
      })),
    },
    verticals: { ...block.verticals, items: wordRows(block.verticals.items) },
    stories: { ...block.stories, items: rows(block.stories.items, (row) => ({ quote: row.quote, name: row.name, role: row.role, image: row.image || undefined })) },
    signup: { ...block.signup, interestOptions: wordRows(block.signup.interestOptions) },
    why: { ...block.why },
    employers: { ...block.employers, cards: rows(block.employers.cards, (row) => ({ title1: row.title1, title2: row.title2, text: row.text, cta: row.cta, prefill: row.prefill || undefined })) },
  };
}

/**
 * The content of a legacy page (team, catalyst) from the English CMS page with this slug, shaped for its view.
 * Undefined when there is no database, no published page, or no such block on it: the route then serves its file copy.
 */
export async function loadLegacyContent(slug: "team", type: "teamPage", site?: Site): Promise<TeamPageContent | undefined>;
export async function loadLegacyContent(slug: "catalyst", type: "catalystPage", site?: Site): Promise<CatalystPageContent | undefined>;
export async function loadLegacyContent(slug: string, type: "teamPage" | "catalystPage", site: Site = THIS_SITE): Promise<TeamPageContent | CatalystPageContent | undefined> {
  try {
    const payload = await cms();
    if (!payload) return undefined;
    const where = { site: { equals: site }, slug: { equals: slug }, _status: { equals: "published" } };
    const { docs } = await payload.find({ collection: "pages", where, locale: "en", depth: 0, limit: 1 });
    const block = (docs[0]?.layout ?? []).find((row) => row.blockType === type);
    if (block?.blockType === "teamPage") return teamPageFromCms(block);
    if (block?.blockType === "catalystPage") return catalystPageFromCms(block);
  } catch (error) {
    console.warn(`Payload unavailable, /${slug} falls back to the file content`, error);
  }
  return undefined;
}
