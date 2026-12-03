import config from "@payload-config";
import { getPayload } from "payload";
import type {
  AudienceColumnsBlock,
  CardGridBlock,
  EventListBlock,
  HeroBlock,
  ImpactStatsBlock,
  LogoWallBlock,
  Media,
  MediaSplitBlock,
  NextUpBlock,
  Page,
  ProgramListBlock,
  SignupSentenceBlock,
  StatementBlock,
} from "@/payload-types";
import type {
  AboutContent,
  EventTag,
  EventsContent,
  FilmContent,
  HeroContent,
  HomeContent,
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

/** The filter chips match on tags, so they come from the file content. */
export function eventsFromCms(block: EventListBlock, base: EventsContent): EventsContent {
  return {
    headline: block.headline,
    note: block.note,
    filterLabel: block.filterLabel,
    filters: base.filters,
    events: (block.events ?? []).map((event) => ({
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
      signup: link(event.signup),
      hidden: opt(event.hidden),
    })),
    empty: { text: block.empty.text, reset: block.empty.reset },
    calendar: link(block.calendar),
  };
}

export function programsFromCms(block: ProgramListBlock): ProgramsContent {
  return {
    headline: block.headline,
    promise: { title: block.promise.title, note: block.promise.note, body: block.promise.body },
    programs: block.programs.map((program) => ({
      title: program.title,
      description: program.description,
      tags: (program.tags ?? []).map((tag) => ({ label: tag.label, hideAfter: opt(tag.hideAfter) })),
      cta: link(program.cta),
      image: image(program.image, program.imagePosition),
    })),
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

/** Each block's section of HomeContent. Header and footer are site chrome, not page blocks. */
function applyBlock(content: HomeContent, block: NonNullable<Page["layout"]>[number], base: HomeContent): HomeContent {
  switch (block.blockType) {
    case "hero":
      return { ...content, hero: heroFromCms(block, base.hero) };
    case "nextUp":
      return { ...content, nextUp: nextUpFromCms(block) };
    case "programList":
      return { ...content, programs: programsFromCms(block) };
    case "cardGrid":
      return { ...content, paths: pathsFromCms(block) };
    case "eventList":
      return { ...content, events: eventsFromCms(block, base.events) };
    case "statement":
      return { ...content, about: aboutFromCms(block) };
    case "impactStats":
      return { ...content, impact: impactFromCms(block) };
    case "mediaSplit":
      return { ...content, film: filmFromCms(block) };
    case "logoWall":
      return { ...content, partners: partnersFromCms(block) };
    case "audienceColumns":
      return { ...content, partnerCta: partnerCtaFromCms(block) };
    case "signupSentence":
      return { ...content, signup: signupFromCms(block, base.signup) };
    default:
      return content;
  }
}

/**
 * Home with every block Payload holds swapped in. Header and footer,
 * and the whole page when the database is unset or down, come from src/v01/content/home.ts.
 */
export async function getHomeContent(fallback: HomeContent): Promise<HomeContent> {
  if (!process.env.DATABASE_URI && !process.env.PAYLOAD_DATABASE_URL) return fallback;
  try {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "pages",
      where: { site: { equals: "bcc" }, slug: { equals: "home" } },
      depth: 1,
      limit: 1,
    });
    return (docs[0]?.layout ?? []).reduce((content, block) => applyBlock(content, block, fallback), fallback);
  } catch (error) {
    console.warn("Payload unavailable, Home falls back to src/v01/content/home.ts", error);
    return fallback;
  }
}
