import config from "@payload-config";
import { getPayload, type Payload } from "payload";
import { cache } from "react";
import { normalizeNews, type NewsPost } from "@/lib/news";
import type {
  AboutHeroBlock,
  AudienceColumnsBlock,
  BoardBlock,
  BuildWithUsBlock,
  BeyondFaqBlock,
  CentersBringBlock,
  GameApplyBlock,
  GameGlanceBlock,
  GameHeroBlock,
  GamePathBlock,
  GameStagesBlock,
  GameStoryBlock,
  GameTeamBlock,
  CentersHeroBlock,
  CentersInsideBlock,
  CentersJoinBlock,
  CentersLocationsBlock,
  CentersQuoteBlock,
  CentersStatsBlock,
  BeyondHeroBlock,
  BeyondJoinBlock,
  BeyondSkillsBlock,
  BeyondWeekBlock,
  BeyondWhyBlock,
  CompanyBlock,
  RolePickerBlock,
  PartnerContactBlock,
  PartnerHeroBlock,
  WhoForBlock,
  CouncilBlock,
  FounderBlock,
  ReportBlock,
  TeamBlock,
  WhatWeDoBlock,
  WhyHereBlock,
  CardGridBlock,
  EmailSignupBlock,
  EventArchiveBlock,
  EventsHeroBlock,
  Event,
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
  Page,
  Program as ProgramDoc,
  ProgramListBlock,
  SessionListBlock,
  SignupSentenceBlock,
  StatementBlock,
} from "@/payload-types";
import { LOCALES, THIS_SITE, type Locale } from "@/payload/sites";
import type { BlocksPageContent, SectionBlock } from "../content/blocks.types";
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
import { events as eventsPage } from "../content/events";
import { beyondReady as beyondPage } from "../content/beyondReady";
import type {
  BeyondReadyHeroContent,
  BeyondReadyJoinContent,
  BeyondReadyRolesContent,
  BeyondReadySkillsContent,
  BeyondReadyWeekContent,
  BeyondReadyWhyContent,
} from "../content/beyondReady.types";
import type { FaqContent } from "../sections/beyondShared/Faq";
import { centers as centersPage } from "../content/centers";
import { beyondTheGame as gamePage } from "../content/beyondTheGame";
import type {
  BeyondTheGameApplyContent,
  BeyondTheGameGlanceContent,
  BeyondTheGameHeroContent,
  BeyondTheGamePathContent,
  BeyondTheGameStagesContent,
  BeyondTheGameStoryContent,
  BeyondTheGameTeamContent,
  GlanceItem,
} from "../content/beyondTheGame.types";
import type {
  CentersBringContent,
  CentersHeroContent,
  CentersInsideContent,
  CentersJoinContent,
  CentersLocationsContent,
  CentersQuoteContent,
  CentersStatsContent,
} from "../content/centers.types";
import { partner as partnerPage } from "../content/partner";
import type { PartnerPageContent } from "../content/partner.types";
import type {
  ArchiveContent,
  EventListContent,
  EventsHeroContent,
  FlyerTone,
  NeverMissContent,
  PastEvent,
  SessionEvent,
} from "../content/events.types";
import { home } from "../content/home";
import { dayLabel } from "./time";
import { siteFooter, siteHeader } from "../content/site";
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
  SignupSentenceContent,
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

/** A Payload upload as the ImageRef the v0.1 sections take. */
function image(media: number | Media | null | undefined, position?: string | null): ImageRef | undefined {
  if (!media || typeof media === "number" || !media.url) return undefined;
  return { src: media.url, alt: media.alt ?? "", position: position ?? undefined };
}

/** The form's endpoint and messages are code, so they come from the file content. */
export function heroFromCms(block: HeroBlock, base: HeroContent): HeroContent {
  return {
    headline: block.headline.map((line) => ({ text: line.text, highlight: line.highlight || undefined })),
    lede: block.lede,
    form: { ...base.form, ...block.form },
    cta: { label: block.cta.label, href: block.cta.href },
    image: image(block.image, block.imagePosition),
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
  return { headline: block.headline, note: block.note, status: block.status, events: picked.map(pastEventFromCms) };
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
      city: input(sentence.city),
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

export function partnerHeroFromCms(block: PartnerHeroBlock): PartnerPageContent["hero"] {
  const { breadcrumb } = block;
  return {
    breadcrumb: {
      ariaLabel: breadcrumb.ariaLabel,
      home: { label: breadcrumb.homeLabel, href: breadcrumb.homeHref },
      current: breadcrumb.current,
    },
    headline: block.headline.map(lineOf),
    lede: block.lede,
  };
}

export function companyFromCms(block: CompanyBlock, base: PartnerPageContent["company"]): PartnerPageContent["company"] {
  const logos = block.logos.flatMap((row, i): LogoRef[] => {
    const media = row.logo;
    if (typeof media === "number" || !media.url || !media.width || !media.height) return [];
    return [{ src: media.url, alt: media.alt || base.logos[i]?.alt || "", width: media.width, height: media.height, maxHeight: row.maxHeight }];
  });
  return { headline: block.headline, promise: { title: block.promise.title, note: block.promise.note }, logos };
}

export function whoForFromCms(block: WhoForBlock, base: PartnerPageContent["who"]): PartnerPageContent["who"] {
  return {
    headline: block.headline,
    groupLabel: block.groupLabel,
    initial: block.initial,
    audiences: block.audiences.map((row) => ({
      key: row.key,
      label: row.label,
      head: row.head,
      body: row.body,
      cta: link(row.cta),
      image: image(row.image, row.imagePosition) ?? base.audiences.find((audience) => audience.key === row.key)?.image,
    })),
  };
}

/** The endpoint and the field ids and names are code, so they come from the file content. */
export function partnerContactFromCms(block: PartnerContactBlock, base: PartnerPageContent["contact"], id: string): PartnerPageContent["contact"] {
  const { form } = block;
  return {
    id,
    sticker: stickerOf(block.sticker, base.sticker),
    headline: block.headline.map(lineOf),
    intro: block.intro.flatMap((row): PartnerPageContent["contact"]["intro"] =>
      row.label && row.href ? [{ label: row.label, href: row.href }] : row.text ? [row.text] : [],
    ),
    address: block.address.map(lineOf),
    form: {
      ...base.form,
      ariaLabel: form.ariaLabel,
      name: { ...base.form.name, label: form.nameLabel },
      organization: { ...base.form.organization, label: form.organizationLabel },
      email: { ...base.form.email, label: form.emailLabel, placeholder: opt(form.emailPlaceholder) },
      want: { ...base.form.want, label: form.wantLabel, options: form.wantOptions.map((row) => row.option) },
      message: { ...base.form.message, label: form.messageLabel },
      submit: form.submit,
      messages: { success: form.success, successBody: form.successBody, error: form.error },
    },
  };
}

export function beyondHeroFromCms(block: BeyondHeroBlock, base: BeyondReadyHeroContent): BeyondReadyHeroContent {
  return {
    breadcrumb: { links: block.breadcrumb.map((row) => link(row.link)), current: block.current },
    cover: {
      brand: block.cover.brand,
      cohort: block.cover.cohort,
      title: block.cover.title.map(lineOf),
      facts: block.cover.facts.map((row) => ({ label: row.label, value: row.value })),
    },
    claim: { before: block.claim.before, highlight: block.claim.highlight },
    lede: block.lede,
    primary: link(block.primary),
    secondary: link(block.secondary),
    groups: link(block.groups),
    image: photo(block.image, block.imagePosition, base.image),
  };
}

export function rolePickerFromCms(block: RolePickerBlock): BeyondReadyRolesContent {
  return {
    headline: block.headline.map(lineOf),
    intro: block.intro,
    groupLabel: block.groupLabel,
    problemLabel: block.problemLabel,
    buildLabel: block.buildLabel,
    roles: block.roles.map((row) => ({ key: row.key, label: row.label, problem: row.problem, build: row.build })),
  };
}

export function beyondSkillsFromCms(block: BeyondSkillsBlock): BeyondReadySkillsContent {
  return {
    headline: block.headline.map(lineOf),
    intro: block.intro,
    skills: block.skills.map((row) => ({ name: row.name, body: row.body })),
    centerLabel: block.centerLabel,
    loopLabel: block.loopLabel,
  };
}

export function beyondWeekFromCms(block: BeyondWeekBlock): BeyondReadyWeekContent {
  return {
    headline: block.headline.map(lineOf),
    intro: block.intro,
    days: block.days.map((row) =>
      row.cardTitle
        ? { day: row.day, card: { title: row.cardTitle, note: row.cardNote ?? "", tone: row.tone ?? "paper" } }
        : { day: row.day, off: opt(row.off) },
    ),
    closing: block.closing,
  };
}

export function beyondWhyFromCms(block: BeyondWhyBlock): BeyondReadyWhyContent {
  return { headline: block.headline, claim: { before: block.claim.before, highlight: block.claim.highlight }, body: block.body };
}

export function beyondFaqFromCms(block: BeyondFaqBlock): FaqContent {
  return {
    headline: block.headline,
    items: block.items.map((row) => ({ question: row.question, answer: opt(row.answer), ...(row.open ? { open: true } : {}) })),
  };
}

export function beyondJoinFromCms(block: BeyondJoinBlock): BeyondReadyJoinContent {
  return {
    headline: block.headline,
    body: block.body.map(lineOf),
    aside: { lines: block.aside.lines.map(lineOf), cta: link(block.aside.cta) },
    bring: {
      headline: block.bring.headline,
      items: block.bring.items.map((row) => ({ title: row.title, body: row.body, link: link(row.link) })),
    },
  };
}

export function centersHeroFromCms(block: CentersHeroBlock, base: CentersHeroContent): CentersHeroContent {
  return {
    sticker: stickerOf(block.sticker, base.sticker),
    breadcrumb: block.breadcrumb.map((row) => ({ label: row.label, ...(row.href ? { href: row.href } : {}) })),
    headline: block.headline.map((row) => ({ text: row.text, ...(row.highlight ? { highlight: true } : {}) })),
    lede: block.lede,
    primary: link(block.primary),
    secondary: link(block.secondary),
    host: block.host?.label && block.host.href ? link({ label: block.host.label, href: block.host.href }) : undefined,
  };
}

export function centersLocationsFromCms(block: CentersLocationsBlock): CentersLocationsContent {
  return {
    headline: block.headline,
    cities: block.cities.map((row) => ({
      name: row.name,
      status: row.status,
      statusLabel: row.statusLabel,
      detail: row.detail,
      link: link(row.link),
    })),
    elsewhere: block.elsewhere.flatMap((row): CentersLocationsContent["elsewhere"] =>
      row.label && row.href ? [{ label: row.label, href: row.href }] : row.text ? [row.text] : [],
    ),
  };
}

export function centersInsideFromCms(block: CentersInsideBlock, base: CentersInsideContent): CentersInsideContent {
  return {
    headline: block.headline.map(lineOf),
    promise: { title: block.promise.title, note: block.promise.note },
    stripsLabel: block.stripsLabel,
    strips: block.strips.map((row, i) => ({
      title: row.title,
      text: row.text,
      image: photo(row.image, row.imagePosition, base.strips[i]?.image ?? { src: "", alt: "" }),
      ...(row.zoom ? { zoom: row.zoom } : {}),
    })),
  };
}

export function centersStatsFromCms(block: CentersStatsBlock): CentersStatsContent {
  return { stats: block.stats.map((row) => ({ value: row.value, text: row.text, surface: row.surface })) };
}

export function centersQuoteFromCms(block: CentersQuoteBlock, base: CentersQuoteContent): CentersQuoteContent {
  return { image: photo(block.image, block.imagePosition, base.image), text: block.text, attribution: block.attribution };
}

/** The endpoint is code, so it comes from the file content. */
export function centersJoinFromCms(block: CentersJoinBlock, base: CentersJoinContent, id: string): CentersJoinContent {
  return {
    id,
    sticker: stickerOf(block.sticker, base.sticker),
    headline: block.headline.map(lineOf),
    body: block.body,
    email: { label: block.email.label, placeholder: block.email.placeholder },
    want: { label: block.want.label, options: block.want.options.map((row) => row.option) },
    zip: { label: block.zip.label, placeholder: block.zip.placeholder },
    submit: block.submit,
    subscribe: base.subscribe,
    messages: { success: block.messages.success, successBody: block.messages.successBody, error: block.messages.error },
  };
}

export function centersBringFromCms(block: CentersBringBlock): CentersBringContent {
  return { headline: block.headline, cta: link(block.cta) };
}

/** A photo with the alt text set where it is used, when that differs from the photo's own. */
const withAlt = (ref: ImageRef, alt: string | null | undefined): ImageRef => (alt ? { ...ref, alt } : ref);

export function gameHeroFromCms(block: GameHeroBlock): BeyondTheGameHeroContent {
  const thenImage = image(block.then.image, block.then.imagePosition);
  const nextImage = image(block.next.image, block.next.imagePosition);
  return {
    breadcrumb: { links: block.breadcrumb.map((row) => link(row.link)), current: block.current },
    badge: block.badge,
    headline: { lines: block.headline.lines.map(lineOf), accent: block.headline.accent },
    lede: { strong: block.lede.strong, rest: block.lede.rest },
    primary: link(block.primary),
    secondary: link(block.secondary),
    then: { caption: block.then.caption, ...(thenImage ? { image: thenImage } : {}) },
    next: { caption: block.next.caption, accent: block.next.accent, ...(nextImage ? { image: nextImage } : {}) },
  };
}

export function gameGlanceFromCms(block: GameGlanceBlock): BeyondTheGameGlanceContent {
  return {
    label: block.label,
    items: block.items.map((row): GlanceItem => ({
      label: row.label,
      value: row.value,
      ...(row.note ? { note: row.note } : {}),
      ...(row.startsAt
        ? { when: timed({ startsAt: row.startsAt, timeZone: row.timeZone || "America/New_York", timeTbd: row.timeTbd, hideAfter: row.hideAfter }) }
        : {}),
    })),
  };
}

export function gameStagesFromCms(block: GameStagesBlock): BeyondTheGameStagesContent {
  return {
    headline: block.headline.map(lineOf),
    intro: block.intro,
    groupLabel: block.groupLabel,
    startLabel: block.startLabel,
    cta: link(block.cta),
    stages: block.stages.map((row) => ({ key: row.key, label: row.label, head: row.head, body: row.body, start: row.start })),
  };
}

export function gamePathFromCms(block: GamePathBlock): BeyondTheGamePathContent {
  return {
    headline: block.headline.map(lineOf),
    intro: block.intro,
    diagramLabel: block.diagramLabel,
    steps: block.steps.map((row) => ({ kicker: row.kicker, title: row.title, body: row.body, ...(row.upcoming ? { upcoming: true } : {}) })),
  };
}

export function gameStoryFromCms(block: GameStoryBlock, base: BeyondTheGameStoryContent): BeyondTheGameStoryContent {
  return {
    groupLabel: block.groupLabel,
    thenLabel: block.thenLabel,
    nowLabel: block.nowLabel,
    learners: block.learners.map((row, i) => ({
      key: row.key,
      label: row.label,
      then: row.then,
      now: row.now,
      image: withAlt(photo(row.image, row.imagePosition, base.learners.find((learner) => learner.key === row.key)?.image ?? base.learners[i]?.image ?? { src: "", alt: "" }), row.imageAlt),
      ...(row.quote ? { quote: row.quote } : {}),
      name: row.name,
      text: row.text,
      link: link(row.link),
    })),
  };
}

export function gameTeamFromCms(block: GameTeamBlock, base: BeyondTheGameTeamContent): BeyondTheGameTeamContent {
  return {
    headline: block.headline.map(lineOf),
    intro: block.intro,
    people: block.people.map((row, i) => ({
      name: row.name,
      role: row.role,
      bio: row.bio,
      image: withAlt(photo(row.image, row.imagePosition, base.people.find((person) => person.name === row.name)?.image ?? base.people[i]?.image ?? { src: "", alt: "" }), row.imageAlt),
    })),
  };
}

export function gameApplyFromCms(block: GameApplyBlock): BeyondTheGameApplyContent {
  const { aside, sponsor } = block;
  return {
    headline: block.headline.map(lineOf),
    body: block.body,
    aside: { title: aside.title, meta: aside.meta, cta: { ...link(aside.cta), ...(aside.cta.external ? { external: true } : {}) } },
    sponsor: { strong: sponsor.strong, rest: sponsor.rest, link: link(sponsor.link) },
  };
}

/** Where a page sits, for the parts of the header that depend on it. */
type Place = {
  locale: Locale;
  /** The path after the locale: "" for Home, "/donate" for Donate. */
  path: string;
  /** The languages this page exists in. */
  locales: Locale[];
  /** The nav item this page sits under when its own path is not in the nav, for example a program page under Programs. */
  navLabel?: string;
};

/** The language switch: this page in the other language when it has one, that language's Home otherwise. */
function languages(place: Place): HeaderContent["languages"] {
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
  const here = `/${place.locale}${place.path}`;
  return {
    strip: (header.strip ?? []).map((row) => row.text),
    logo: { src: logo.url, width: logo.width, height: logo.height },
    homeLabel: header.homeLabel,
    homeHref: place.path ? `/${place.locale}` : "#top",
    navLabel: header.navLabel,
    menuLabel: header.menuLabel,
    nav: (header.nav ?? []).map((item) => ({
      label: item.label,
      href: item.href,
      ...(item.href === here || item.label === place.navLabel ? { current: true } : {}),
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
};

type PageBlock = NonNullable<Page["layout"]>[number];

/** Payload's block as the section it renders. Parts that are code (form endpoints, filter chips) come from Home's file content. */
function toSection(block: PageBlock, events: Event[]): SectionBlock | undefined {
  const key = block.id ?? block.blockType;
  const id = opt(block.anchor) ?? ANCHORS[block.blockType];
  switch (block.blockType) {
    case "hero":
      return { type: "hero", key, id, content: heroFromCms(block, home.hero) };
    case "nextUp":
      return { type: "nextUp", key, id, content: nextUpFromCms(block) };
    case "programList":
      return { type: "programs", key, id, content: programsFromCms(block) };
    case "cardGrid":
      return { type: "paths", key, id, content: pathsFromCms(block) };
    case "eventList":
      return { type: "events", key, id, content: eventsFromCms(block, home.events, events) };
    case "statement":
      return { type: "about", key, id, content: aboutFromCms(block) };
    case "impactStats":
      return { type: "impact", key, id, content: impactFromCms(block) };
    case "mediaSplit":
      return { type: "film", key, id, content: filmFromCms(block) };
    case "logoWall":
      return { type: "partners", key, id, content: partnersFromCms(block) };
    case "audienceColumns":
      return { type: "partnerCta", key, id, content: partnerCtaFromCms(block) };
    case "signupSentence":
      return { type: "signup", key, id, content: signupFromCms(block, home.signup) };
    case "eventsHero":
      return { type: "eventsHero", key, id, content: eventsHeroFromCms(block, events) };
    case "sessionList":
      return { type: "sessionList", key, id, content: sessionListFromCms(block, eventsPage.list, events) };
    case "eventArchive":
      return { type: "archive", key, id, content: archiveFromCms(block) };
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
    case "partnerHero":
      return { type: "partnerHero", key, id, content: partnerHeroFromCms(block) };
    case "company":
      return { type: "company", key, id, content: companyFromCms(block, partnerPage.company) };
    case "whoFor":
      return { type: "whoFor", key, id, content: whoForFromCms(block, partnerPage.who) };
    case "partnerContact":
      return { type: "partnerContact", key, id, content: partnerContactFromCms(block, partnerPage.contact, id ?? "contact") };
    case "beyondHero":
      return { type: "beyondHero", key, id, content: beyondHeroFromCms(block, beyondPage.hero) };
    case "rolePicker":
      return { type: "rolePicker", key, id, content: rolePickerFromCms(block) };
    case "beyondSkills":
      return { type: "beyondSkills", key, id, content: beyondSkillsFromCms(block) };
    case "beyondWeek":
      return { type: "beyondWeek", key, id, content: beyondWeekFromCms(block) };
    case "beyondWhy":
      return { type: "beyondWhy", key, id, content: beyondWhyFromCms(block) };
    case "beyondFaq":
      return { type: "beyondFaq", key, id, content: beyondFaqFromCms(block) };
    case "beyondJoin":
      return { type: "beyondJoin", key, id, content: beyondJoinFromCms(block) };
    case "centersHero":
      return { type: "centersHero", key, id, content: centersHeroFromCms(block, centersPage.hero) };
    case "centersLocations":
      return { type: "centersLocations", key, id, content: centersLocationsFromCms(block) };
    case "centersInside":
      return { type: "centersInside", key, id, content: centersInsideFromCms(block, centersPage.inside) };
    case "centersStats":
      return { type: "centersStats", key, id, content: centersStatsFromCms(block) };
    case "centersQuote":
      return { type: "centersQuote", key, id, content: centersQuoteFromCms(block, centersPage.quote) };
    case "centersJoin":
      return { type: "centersJoin", key, id, content: centersJoinFromCms(block, centersPage.join, id ?? "join") };
    case "centersBring":
      return { type: "centersBring", key, id, content: centersBringFromCms(block) };
    case "gameHero":
      return { type: "gameHero", key, id, content: gameHeroFromCms(block) };
    case "gameGlance":
      return { type: "gameGlance", key, id, content: gameGlanceFromCms(block) };
    case "gameStages":
      return { type: "gameStages", key, id, content: gameStagesFromCms(block) };
    case "gamePath":
      return { type: "gamePath", key, id, content: gamePathFromCms(block) };
    case "gameStory":
      return { type: "gameStory", key, id, content: gameStoryFromCms(block, gamePage.story) };
    case "gameTeam":
      return { type: "gameTeam", key, id, content: gameTeamFromCms(block, gamePage.team) };
    case "gameApply":
      return { type: "gameApply", key, id, content: gameApplyFromCms(block) };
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

/** The CMS, or null when this build has no database. */
async function cms(): Promise<Payload | null> {
  if (!process.env.DATABASE_URI && !process.env.PAYLOAD_DATABASE_URL) return null;
  return getPayload({ config });
}

/**
 * The events an event list shows: the ones it picked, in its order, or every
 * published event on this site, soonest first. Past events hide themselves in the section.
 */
async function eventsFor(payload: Payload, block: { events?: (number | Event)[] | null }, locale: Locale): Promise<Event[]> {
  const picked = (block.events ?? []).filter((event): event is Event => typeof event === "object" && published(event));
  if (block.events?.length) return picked;
  const { docs } = await payload.find({
    collection: "events",
    where: { site: { equals: THIS_SITE }, _status: { equals: "published" } },
    sort: "startsAt",
    locale,
    fallbackLocale: "en",
    depth: 1,
    limit: 100,
  });
  return docs;
}

/** Pages that sit under a nav item without a nav link of their own, by slug. */
/** Pages whose other language is still a legacy page at the same path, so the language switch links there and not to that language's Home. */
const LEGACY_LOCALES: Record<string, Locale[]> = { "field-ready": ["es"], "beyond-code-centers": ["es"], "beyond-the-game": ["es"] };

const NAV_PARENT: Record<string, string> = { "field-ready": "Programs", "beyond-code-centers": "Programs", "beyond-the-game": "Programs" };

export type LoadedPage = BlocksPageContent & { title: string; description?: string; locales: Locale[] };

/**
 * A published page of this site by slug, its blocks in order, with the header and footer globals.
 * "missing" when there is no such page or it has no copy in this language yet (a page is in Spanish
 * once its Spanish title is filled in). "offline" when the database is unset or down, so the caller
 * can fall back to the file content.
 */
export async function loadPage(slug: string, locale: Locale): Promise<LoadedPage | "missing" | "offline"> {
  let payload: Payload | null;
  try {
    payload = await cms();
  } catch (error) {
    console.warn("Payload unavailable, falling back to the file content", error);
    return "offline";
  }
  if (!payload) return "offline";
  try {
    const where = { site: { equals: THIS_SITE }, slug: { equals: slug }, _status: { equals: "published" } };
    const titles = await payload.find({ collection: "pages", where, locale: "all", depth: 0, limit: 1, select: { title: true } });
    const title = titles.docs[0]?.title as unknown as Partial<Record<Locale, string | null>> | undefined;
    if (!title) return "missing";
    const locales = LOCALES.filter((code) => title[code]);
    if (!locales.includes(locale)) return "missing";

    const [{ docs }, header, footer] = await Promise.all([
      payload.find({ collection: "pages", where, locale, fallbackLocale: "en", depth: 2, limit: 1 }),
      payload.findGlobal({ slug: "header", locale, fallbackLocale: "en", depth: 1 }),
      payload.findGlobal({ slug: "footer", locale, fallbackLocale: "en", depth: 1 }),
    ]);
    const page = docs[0];
    if (!page) return "missing";

    const blocks = await Promise.all(
      (page.layout ?? []).map(async (block) =>
        toSection(block, PICKS_EVENTS.has(block.blockType) && "events" in block ? await eventsFor(payload, block, locale) : []),
      ),
    );
    const path = slug === "home" ? "" : `/${slug}`;
    const place = { locale, path, locales: [...new Set([...locales, ...(LEGACY_LOCALES[slug] ?? [])])], navLabel: NAV_PARENT[slug] };
    return {
      title: page.title,
      description: opt(page.description),
      locales,
      // Until the globals are filled in, the chrome comes from src/v01/content/site.ts.
      header: headerFromCms(header, place) ?? { ...siteHeader({ homeHref: path ? undefined : "#top" }), languages: languages(place) },
      footer: withFooterLinks(footerFromCms(footer) ?? siteFooter(), page.footerLinks),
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
  const fromRepo = media.source && media.filename && media.source.split("/").pop() === media.filename;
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
const loadNews = cache(async (locale: Locale, includeDrafts: boolean): Promise<NewsPost[] | null> => {
  try {
    const payload = await cms();
    if (!payload) return null;
    const query = { collection: "news" as const, locale, fallbackLocale: "en" as const, depth: 1, limit: 500, sort: "-date" };
    const [published, drafts] = await Promise.all([
      payload.find({ ...query, where: { site: { equals: THIS_SITE }, _status: { equals: "published" } } }),
      includeDrafts
        ? payload.find({ ...query, draft: true, where: { site: { equals: THIS_SITE }, _status: { equals: "draft" } } })
        : null,
    ]);
    if (!published.docs.length) return null;
    let docs = [...published.docs, ...(drafts?.docs ?? [])];
    // A post is in a language other than English once its title is filled in there, as a page is.
    if (locale !== "en") {
      const titled = await payload.find({
        collection: "news",
        where: { site: { equals: THIS_SITE } },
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

/**
 * The posts the news pages show: the CMS's when it has any, the messages' news.items
 * otherwise. Drafts only with includeDrafts, as normalizeNews.
 */
export async function newsPosts(
  locale: Locale,
  fallback: unknown,
  { includeDrafts = false }: { includeDrafts?: boolean } = {},
): Promise<NewsPost[]> {
  return (await loadNews(locale, includeDrafts)) ?? normalizeNews(fallback, { includeDrafts });
}