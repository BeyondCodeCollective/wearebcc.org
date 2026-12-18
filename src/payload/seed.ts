/**
 * Loads the site chrome (header and footer globals), Home's events (into the Events
 * collection, with the Events page's extras from src/v01/content/events.ts) and every
 * Home section from src/v01/content/home.ts into Payload as the bcc site's home, plus the
 * Programs collection (Home's program rows and the Programs menu) and the News collection
 * (news.items in src/messages, Spanish layered on where es has the post). Programs are English only.
 * Also the Events page (src/v01/content/events.ts) as the bcc site's events, with its past events,
 * and the About page (src/v01/content/about.ts) as the bcc site's about.
 * The Team and Catalyst pages (legacy pages, one block each) come from the next-intl messages and src/lib/constants.ts.
 * The Privacy Notice, Terms of Use, Contact and Links pages come from src/v01/content/legal.ts, contact.ts and the links block below.
 * Run: npx payload run src/payload/seed.ts. Safe to re-run: it updates in place.
 */
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";
import { about as aboutPage } from "../v01/content/about";
import { events as eventsPage, eventsFooterLinks } from "../v01/content/events";
import { home } from "../v01/content/home";
import { routes as siteRoutes, siteFooter, siteHeader } from "../v01/content/site";
import { normalizeNews, newsInline, newsParagraphs, type NewsPost } from "../lib/news";
import enLanding from "../messages/en/landing.json";
import esLanding from "../messages/es/landing.json";
import { beyondTheGame } from "../v01/content/beyondTheGame";
import { beyondTheMusic } from "../v01/content/beyondTheMusic";
import type { News } from "../payload-types";
import type { ImageRef, LinkRef, ProgramTag } from "../v01/content/types";
import { codeAlong as codeAlongContent } from "../v01/content/codeAlong";

const payload = await getPayload({ config });
const PUBLIC = path.resolve(process.cwd(), "public");

/**
 * The Media id for a repo image, uploading it the first time. Uploads made before the
 * source field existed are matched by file name, including the -1 a name clash adds.
 */
// Uploads run one at a time: blocks map their images with Promise.all, and two parallel
// uploads of the same file both miss the lookup and clash on the file name.
let mediaQueue: Promise<unknown> = Promise.resolve();
function media(ref?: { src: string; alt: string }) {
  const run = mediaQueue.then(() => mediaOnce(ref));
  mediaQueue = run.catch(() => undefined);
  return run;
}

async function mediaOnce(ref?: { src: string; alt: string }) {
  if (!ref) return null;
  const filename = path.basename(ref.src);
  const ext = path.extname(filename);
  const found = await payload.find({
    collection: "media",
    where: {
      or: [
        { source: { equals: ref.src } },
        { filename: { equals: filename } },
        { filename: { equals: `${path.basename(filename, ext)}-1${ext}` } },
      ],
    },
    limit: 1,
  });
  const doc = found.docs[0];
  if (doc) {
    if (doc.source !== ref.src) await payload.update({ collection: "media", id: doc.id, data: { source: ref.src } });
    return doc.id;
  }
  const created = await payload.create({
    collection: "media",
    // A new upload is a draft; the seed's photos are live.
    data: { alt: ref.alt, brand: "bcc", source: ref.src, _status: "published" as const },
    filePath: path.join(PUBLIC, ref.src),
  });
  return created.id;
}

const img = async (name: string, ref?: ImageRef) => ({ [name]: await media(ref), [`${name}Position`]: ref?.position });
const link = (ref: LinkRef) => ({ label: ref.label, href: ref.href });
const timed = (item: { startsAt: string; timeZone: string; timeTbd?: boolean; hideAfter?: string }) => ({
  startsAt: item.startsAt,
  timeZone: item.timeZone,
  timeTbd: Boolean(item.timeTbd),
  hideAfter: item.hideAfter,
});
const options = (field: { label: string; options: string[] }) => ({
  label: field.label,
  options: field.options.map((option) => ({ option })),
});

/** Upserts one event by eventId, and returns its id. */
async function upsertEvent<Data extends { eventId: string }>(data: Data) {
  const found = await payload.find({ collection: "events", where: { site: { equals: "bcc" }, eventId: { equals: data.eventId } }, limit: 1 });
  const doc = found.docs[0]
    ? await payload.update({ collection: "events", id: found.docs[0].id, data })
    : await payload.create({ collection: "events", data: data as never });
  return doc.id;
}

/**
 * The Events page's archive gives a day for some past events and only a month for others:
 * the 1st stands in. Each is in the past, so it never shows in an upcoming list.
 */
const PAST_STARTS: Record<string, string> = {
  "dialogues-morey-2026-11-09": "2026-11-09T00:00:00-05:00",
  "music-lab-2026-11-19": "2026-11-19T00:00:00-05:00",
  "future-cod3rs-camp-2026-06": "2026-06-01T00:00:00-04:00",
  "beyond-the-game-launch-2026-04": "2026-04-01T00:00:00-04:00",
};

/** Upserts one past event from the Events page's archive, and returns its id. Its row links to the recap. */
async function seedPastEvent(event: (typeof eventsPage.archive.events)[number]) {
  const startsAt = PAST_STARTS[event.id];
  if (!startsAt) throw new Error(`seed: no start date for past event ${event.id}`);
  return upsertEvent({
    site: "bcc" as const,
    eventId: event.id,
    title: event.title,
    description: event.description,
    startsAt,
    timeZone: "America/New_York",
    timeTbd: true,
    tags: [],
    meta: event.meta.map((text) => ({ text })),
    facts: [],
    dateLabel: event.dateLabel,
    ...(await img("image", event.image)),
    signup: {},
    pageHidden: event.hidden,
    recap: link(event.cta),
    _status: "published" as const,
  });
}

/** Upserts one Home event into the Events collection by eventId, and returns its id. */
async function seedEvent(event: (typeof home.events.events)[number]) {
  const session = eventsPage.sessions.find((row) => row.id === event.id);
  const data = {
    site: "bcc" as const,
    eventId: event.id,
    title: event.title,
    description: event.description,
    ...timed(event),
    tags: event.tags,
    meta: event.meta.map((text) => ({ text })),
    facts: event.facts ?? [],
    dateLabel: event.dateLabel ?? {},
    ...(await img("image", event.image)),
    signup: link(event.signup),
    hidden: event.hidden,
    pageDescription: session && session.description !== event.description ? session.description : undefined,
    descriptionTail: session?.descriptionTail ?? {},
    flyer: session?.flyer ?? {},
    pageHidden: session ? session.hidden : "Not on the Events page.",
    _status: "published" as const,
  };
  return upsertEvent(data);
}

const header = siteHeader();
const footer = siteFooter();
/** Each site has one header and one footer; this seed fills the bcc ones. */
async function upsertChrome(collection: "headers" | "footers", data: Record<string, unknown>) {
  const existing = await payload.find({ collection, where: { site: { equals: "bcc" } }, limit: 1, depth: 0 });
  const withSite = { ...data, site: "bcc" as const };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (existing.docs[0]) await payload.update({ collection, id: existing.docs[0].id, data: withSite as any });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  else await payload.create({ collection, data: withSite as any });
}
await upsertChrome("headers", {
    _status: "published" as const,
    strip: [],
    logo: (await media({ src: header.logo.src, alt: footer.logo.alt })) as number,
    homeLabel: header.homeLabel,
    navLabel: header.navLabel,
    menuLabel: header.menuLabel,
    nav: header.nav.map((item) => ({ label: item.label, href: item.href, children: item.children ?? [] })),
    cta: link(header.cta),
    donate: link(header.donate),
    campaign: header.campaign,
    languagesLabel: header.languagesLabel,
    quickLinks: (header.quickLinks ?? []).map(link),
});
await upsertChrome("footers", {
    _status: "published" as const,
    logo: (await media(footer.logo)) as number,
    tagline: footer.tagline,
    navLabel: footer.navLabel,
    columns: footer.columns.map((column) => ({
      title: column.title,
      links: column.links.map((row) => ({ ...link(row), external: Boolean(row.external) })),
    })),
    contact: {
      title: footer.contact.title,
      phone: link(footer.contact.phone),
      email: link(footer.contact.email),
      address: footer.contact.address.map((line) => ({ line })),
    },
    legal: footer.legal.map((line) => ({ line })),
});

const eventIds: number[] = [];
for (const event of home.events.events) eventIds.push(await seedEvent(event));

const { hero, nextUp, programs, paths, events, about, impact, film, partners, partnerCta, signup } = home;
const s = signup.sentence;

// Same order as the sections in src/v01/pages/Home.
const layout = [
  {
    blockType: "hero" as const,
    headline: hero.headline.map((line) => ({ text: line.text, highlight: Boolean(line.highlight) })),
    lede: hero.lede,
    form: { label: hero.form.label, placeholder: hero.form.placeholder, submit: hero.form.submit, helper: hero.form.helper },
    cta: link(hero.cta),
    ...(await img("image", hero.image)),
  },
  { blockType: "nextUp" as const, label: nextUp.label, text: nextUp.text, cta: link(nextUp.cta), ...timed(nextUp) },
  {
    blockType: "programList" as const,
    headline: programs.headline,
    promise: programs.promise,
    programs: await Promise.all(
      programs.programs.map(async (program) => ({
        title: program.title,
        description: program.description,
        tags: program.tags.map((tag) => ({ label: tag.label, hideAfter: tag.hideAfter })),
        cta: link(program.cta),
        ...(await img("image", program.image)),
      })),
    ),
    more: { label: programs.more.label, links: programs.more.links.map(link) },
  },
  {
    blockType: "cardGrid" as const,
    headline: paths.headline,
    lede: paths.lede,
    cards: await Promise.all(
      paths.cards.map(async (card) => ({
        title: card.title.map((line) => ({ line })),
        titleHighlight: Boolean(card.titleHighlight),
        cta: card.cta,
        href: card.href,
        surface: card.surface,
        ...(await img("image", card.image)),
      })),
    ),
  },
  {
    blockType: "eventList" as const,
    headline: events.headline,
    note: events.note,
    filterLabel: events.filterLabel,
    events: eventIds,
    empty: events.empty,
    calendar: link(events.calendar),
  },
  {
    blockType: "statement" as const,
    headline: about.headline,
    headlineHighlight: about.headlineHighlight,
    label: about.label,
    body: about.body,
    link: link(about.link),
    ...(await img("image", about.image)),
  },
  {
    blockType: "impactStats" as const,
    headline: impact.headline,
    stats: impact.stats,
    quote: {
      label: impact.quote.label,
      text: impact.quote.text,
      attribution: impact.quote.attribution,
      link: link(impact.quote.link),
      ...(await img("image", impact.quote.image)),
      more: await Promise.all(
        (impact.quote.more ?? []).map(async (item) => ({ text: item.text, attribution: item.attribution, ...(await img("image", item.image)) })),
      ),
    },
  },
  {
    blockType: "mediaSplit" as const,
    headline: film.headline,
    body: film.body,
    label: film.label,
    play: film.play,
    ...(await img("poster", film.poster)),
  },
  {
    blockType: "logoWall" as const,
    label: partners.label,
    ariaLabel: partners.ariaLabel,
    logos: await Promise.all(partners.logos.map(async (logo) => ({ logo: (await media(logo)) as number, maxHeight: logo.maxHeight }))),
  },
  {
    blockType: "audienceColumns" as const,
    headline: partnerCta.headline,
    columns: await Promise.all(
      partnerCta.columns.map(async (column) => ({
        label: column.label,
        title: column.title,
        body: column.body,
        cta: link(column.cta),
        ...(await img("image", column.image)),
      })),
    ),
  },
  {
    blockType: "signupSentence" as const,
    ariaLabel: signup.ariaLabel,
    sentence: {
      intro: s.intro,
      name: s.name,
      want: s.want,
      interest: options(s.interest),
      place: s.place,
      // The CMS field is still called city; it now holds the ZIP code field.
      city: s.zip,
      cityEnd: s.cityEnd,
      write: s.write,
      language: options(s.language),
      at: s.at,
      email: s.email,
      end: s.end,
    },
    submit: signup.submit,
    note: signup.note,
    ...(await img("sticker", signup.sticker)),
  },
];

// Programs: every Home program row plus each program in the Programs menu, by slug.
const slugify = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const menu = header.nav.find((item) => item.label === "Programs")?.children ?? [];
const programRows: Array<{ title: string; description: string; tags: ProgramTag[]; cta: LinkRef; image?: ImageRef }> = [
  ...programs.programs,
  // In the menu but not on Home: the description is the program page's lede.
  {
    title: "Beyond the Game",
    description: `${beyondTheGame.hero.lede.strong}${beyondTheGame.hero.lede.rest}`,
    tags: [],
    cta: { label: "Explore Beyond the Game", href: siteRoutes.beyondTheGame },
  },
  {
    title: "Beyond the Music",
    description: beyondTheMusic.hero.lede,
    tags: [],
    cta: { label: "Explore Beyond the Music", href: siteRoutes.beyondTheMusic },
    image: beyondTheMusic.image,
  },
];
const programIds = new Map<string, number>();
for (const program of programRows) {
  const slug = slugify(program.title);
  const data = {
    site: "bcc" as const,
    slug,
    title: program.title,
    navDescription: menu.find((item) => item.title === program.title)?.description,
    description: program.description,
    tags: program.tags.map((tag) => ({ label: tag.label, hideAfter: tag.hideAfter })),
    cta: link(program.cta),
    ...(await img("image", program.image)),
    _status: "published" as const,
  };
  const found = await payload.find({ collection: "programs", where: { site: { equals: "bcc" }, slug: { equals: slug } }, limit: 1 });
  const doc = found.docs[0]
    ? await payload.update({ collection: "programs", id: found.docs[0].id, data })
    : await payload.create({ collection: "programs", data });
  programIds.set(slug, doc.id);
}

// Home's program cards pick the collection's programs, in Home's order; its rows stay as the fallback.
const programList = layout.find((block) => block.blockType === "programList");
if (programList) Object.assign(programList, { picks: programs.programs.map((program) => programIds.get(slugify(program.title))) });

/**
 * A post body as Lexical rich text: one paragraph per blank-line block (newsParagraphs),
 * [label](url) as links (newsInline), and a single newline as a line break.
 */
function lexical(body: string): News["body"] {
  const text = (value: string) => ({ type: "text", text: value, format: 0, detail: 0, mode: "normal", style: "", version: 1 });
  const runs = (value: string) =>
    value.split("\n").flatMap((line, i) => [...(i ? [{ type: "linebreak", version: 1 }] : []), ...(line ? [text(line)] : [])]);
  const node = { direction: "ltr", format: "", indent: 0 };
  return {
    root: {
      ...node,
      type: "root",
      version: 1,
      children: newsParagraphs(body).map((paragraph) => ({
        ...node,
        type: "paragraph",
        version: 1,
        textFormat: 0,
        textStyle: "",
        children: newsInline(paragraph).flatMap((part) =>
          typeof part === "string"
            ? runs(part)
            : [{ ...node, type: "link", version: 3, fields: { linkType: "custom", url: part.href, newTab: false }, children: [text(part.label)] }],
        ),
      })),
    },
  } as unknown as News["body"];
}

/** The legacy single link (linkUrl, linkLabel) and the links list, as the links array. */
const postLinks = (post: NewsPost) => [
  ...(post.linkUrl ? [{ label: post.linkLabel || post.linkUrl, href: post.linkUrl }] : []),
  ...(post.links ?? []).map((row) => ({ label: row.label, description: row.description, href: row.url })),
];

// News: every post in the English messages, Spanish copy layered on where the es file has the post.
const enPosts = normalizeNews(enLanding.news.items, { includeDrafts: true });
const esPosts = new Map(normalizeNews(esLanding.news.items, { includeDrafts: true }).map((post) => [post.slug, post]));
let spanish = 0;
for (const post of enPosts) {
  const draft = Boolean(post.draft);
  const data = {
    site: "bcc" as const,
    slug: post.slug,
    title: post.title,
    date: post.date,
    category: post.category,
    excerpt: post.excerpt,
    ...(await img("image", { src: post.image, alt: post.imageAlt, position: post.imagePosition })),
    imageAlt: post.imageAlt,
    author: post.author,
    body: lexical(post.body),
    links: postLinks(post),
    video: post.video
      ? {
          src: post.video.src,
          poster: await media({ src: post.video.poster, alt: post.video.headline.join(" ") }),
          headline: post.video.headline.map((line) => ({ line })),
          body: post.video.body,
          duration: post.video.duration,
        }
      : {},
    _status: draft ? ("draft" as const) : ("published" as const),
  };
  const found = await payload.find({
    collection: "news",
    where: { site: { equals: "bcc" }, slug: { equals: post.slug } },
    limit: 1,
    draft: true,
    locale: "en",
  });
  const doc: News = found.docs[0]
    ? await payload.update({ collection: "news", id: found.docs[0].id, data, draft, locale: "en" })
    : await payload.create({ collection: "news", data, draft, locale: "en" });

  const es = esPosts.get(post.slug);
  if (!es) continue;
  // Arrays are shared rows with localized cells, so the Spanish pass reuses the English row ids.
  const esLinks = postLinks(es);
  await payload.update({
    collection: "news",
    id: doc.id,
    locale: "es",
    draft,
    data: {
      title: es.title,
      category: es.category,
      excerpt: es.excerpt,
      imageAlt: es.imageAlt,
      author: es.author,
      body: lexical(es.body),
      ...(esLinks.length === (doc.links ?? []).length
        ? { links: (doc.links ?? []).map((row, i) => ({ ...row, ...esLinks[i] })) }
        : {}),
      ...(es.video && doc.video
        ? {
            video: {
              ...doc.video,
              poster: typeof doc.video.poster === "object" ? doc.video.poster?.id : doc.video.poster,
              headline: (doc.video.headline ?? []).map((row, i) => ({ ...row, line: es.video?.headline[i] ?? row.line })),
              body: es.video.body,
            },
          }
        : {}),
      _status: draft ? ("draft" as const) : ("published" as const),
    },
  });
  spanish++;
}

const where = { site: { equals: "bcc" }, slug: { equals: "home" } };
const existing = await payload.find({ collection: "pages", where, limit: 1 });
const data = { title: "Home", site: "bcc" as const, slug: "home", layout, _status: "published" as const };
if (existing.docs[0]) await payload.update({ collection: "pages", id: existing.docs[0].id, data });
else await payload.create({ collection: "pages", data });
console.log(`Seeded ${programRows.length} programs, ${enPosts.length} posts (${spanish} with Spanish), the header, footer, ${eventIds.length} events and the bcc home: ${layout.map((block) => block.blockType).join(", ")}`);
// The Events page: its past events, then its sections in the order of src/v01/pages/Events.
// The board and the list pick Home's events in the file's order, which is not date order
// (Field Ready starts in January but is listed last).
const pastIds: number[] = [];
for (const event of eventsPage.archive.events) pastIds.push(await seedPastEvent(event));
const { hero: eventsHero, list, archive, neverMiss } = eventsPage;
const eventsLayout = [
  {
    blockType: "eventsHero" as const,
    breadcrumbLabel: eventsHero.breadcrumbLabel,
    breadcrumb: eventsHero.breadcrumb.map((item) => ({ label: item.label, href: item.href })),
    headline: eventsHero.headline,
    lede: eventsHero.lede,
    note: eventsHero.note,
    boardLabel: eventsHero.boardLabel,
    events: eventIds,
  },
  {
    blockType: "sessionList" as const,
    filterLabel: list.filterLabel,
    events: eventIds,
    empty: list.empty,
    ...(await img("sticker", { src: list.sticker.src, alt: "" })),
  },
  { blockType: "eventArchive" as const, headline: archive.headline, note: archive.note, status: archive.status, events: pastIds },
  {
    blockType: "emailSignup" as const,
    headline: neverMiss.headline.map((line) => ({ line })),
    label: neverMiss.label,
    placeholder: neverMiss.placeholder,
    submit: neverMiss.submit,
  },
];
const eventsPageData = {
  title: "Events",
  site: "bcc" as const,
  slug: "events",
  footerLinks: eventsFooterLinks.map((row) => ({ label: row.label, href: row.href, external: Boolean(row.external) })),
  layout: eventsLayout,
  _status: "published" as const,
};
const eventsWhere = { site: { equals: "bcc" }, slug: { equals: "events" } };
const eventsExisting = await payload.find({ collection: "pages", where: eventsWhere, limit: 1 });
if (eventsExisting.docs[0]) await payload.update({ collection: "pages", id: eventsExisting.docs[0].id, data: eventsPageData });
else await payload.create({ collection: "pages", data: eventsPageData });
console.log(`Seeded ${pastIds.length} past events and the bcc events page: ${eventsLayout.map((block) => block.blockType).join(", ")}`);

// The About page: its sections in the order of src/v01/pages/About, slug about.
const { hero: aboutHero, founder, whatWeDo, whyHere, team, board, council, report, build } = aboutPage;
const download = (ref: LinkRef) => ({ ...link(ref), external: Boolean(ref.external) });
const downloadIf = (ref?: LinkRef) => (ref ? download(ref) : undefined);
const optional = async (ref?: { src: string }) => (ref ? ((await media({ src: ref.src, alt: "" })) as number) : undefined);
const aboutLayout = [
  {
    blockType: "aboutHero" as const,
    breadcrumb: aboutHero.breadcrumb,
    headline: aboutHero.headline.map((line) => ({ line })),
    lede: aboutHero.lede,
    mission: aboutHero.mission,
    link: link(aboutHero.link),
    photos: await Promise.all(aboutHero.photos.map((photo) => img("image", photo))),
    sticker: (await media({ src: aboutHero.sticker.src, alt: "" })) as number,
  },
  {
    blockType: "founder" as const,
    ariaLabel: founder.ariaLabel,
    label: founder.label,
    aside: founder.aside,
    ...(await img("image", founder.image)),
    quote: founder.quote,
    name: founder.name,
    role: founder.role,
  },
  {
    blockType: "whatWeDo" as const,
    headline: whatWeDo.headline.map((line) => ({ line })),
    lede: whatWeDo.lede,
    cards: await Promise.all(
      whatWeDo.cards.map(async (card) => ({
        surface: card.surface,
        ...(await img("image", card.image)),
        title: card.title,
        number: card.number,
        body: card.body,
        links: card.links.map(link),
      })),
    ),
  },
  {
    blockType: "whyHere" as const,
    label: whyHere.label,
    statement: whyHere.statement,
    columns: whyHere.columns,
    ...(await img("image", whyHere.image)),
    badge: whyHere.badge,
    sticker: (await media({ src: whyHere.sticker.src, alt: "" })) as number,
  },
  {
    blockType: "team" as const,
    headline: team.headline,
    listLabel: team.listLabel,
    prevLabel: team.prevLabel,
    nextLabel: team.nextLabel,
    members: await Promise.all(
      team.members.map(async (member) => ({
        name: member.name,
        role: member.role,
        href: member.href,
        linkLabel: member.linkLabel,
        ...(await img("image", member.image)),
        tone: member.tone,
        tilt: member.tilt,
      })),
    ),
  },
  { blockType: "board" as const, headline: board.headline, members: board.members },
  { blockType: "council" as const, headline: council.headline, lede: council.lede, members: council.members },
  {
    blockType: "report" as const,
    coverTop: report.coverTop,
    coverTitle: report.coverTitle.map((line) => ({ line })),
    coverBottom: report.coverBottom,
    headline: report.headline,
    paragraphs: report.paragraphs.map((text) => ({ text })),
    cta: download(report.cta),
    also: downloadIf(report.also),
    sticker: await optional(report.sticker),
  },
  { blockType: "buildWithUs" as const, headline: build.headline, actions: build.actions },
];
const aboutPageData = { title: "About", site: "bcc" as const, slug: "about", layout: aboutLayout, _status: "published" as const };
const aboutWhere = { site: { equals: "bcc" }, slug: { equals: "about" } };
const aboutExisting = await payload.find({ collection: "pages", where: aboutWhere, limit: 1 });
if (aboutExisting.docs[0]) await payload.update({ collection: "pages", id: aboutExisting.docs[0].id, data: aboutPageData });
else await payload.create({ collection: "pages", data: aboutPageData });
console.log(`Seeded the bcc about page: ${aboutLayout.map((block) => block.blockType).join(", ")}`);
// --- page: beyond-code-centers ---
{
  const { centers } = await import("../v01/content/centers");
  const layout = [
    {
      blockType: "centersHero" as const,
      breadcrumb: centers.hero.breadcrumb.map((item) => ({ label: item.label, href: item.href })),
      headline: centers.hero.headline.map((line) => ({ text: line.text, highlight: Boolean(line.highlight) })),
      lede: centers.hero.lede,
      primary: link(centers.hero.primary),
      // The page no longer shows a second link (cms.ts ignores it), but the block still requires one.
      secondary: link(centers.hero.secondary ?? { label: "See upcoming sessions", href: siteRoutes.events }),
      host: centers.hero.host ? link(centers.hero.host) : undefined,
      ...(await img("sticker", { src: centers.hero.sticker.src, alt: "" })),
    },
    {
      blockType: "centersLocations" as const,
      headline: centers.locations.headline,
      cities: centers.locations.cities.map((city) => ({
        name: city.name,
        status: city.status,
        statusLabel: city.statusLabel,
        detail: city.detail,
        link: link(city.link),
      })),
      elsewhere: centers.locations.elsewhere.map((part) => (typeof part === "string" ? { label: part } : link(part))),
    },
    {
      blockType: "centersInside" as const,
      headline: centers.inside.headline.map((line) => ({ line })),
      promiseTitle: centers.inside.promise.title,
      promiseNote: centers.inside.promise.note,
      stripsLabel: centers.inside.stripsLabel,
      strips: await Promise.all(
        centers.inside.strips.map(async (strip) => ({
          title: strip.title,
          text: strip.text,
          zoom: strip.zoom,
          ...(await img("image", strip.image)),
        })),
      ),
    },
    {
      blockType: "centersStats" as const,
      stats: centers.stats.stats.map((stat) => ({ value: stat.value, text: stat.text, surface: stat.surface })),
    },
    {
      blockType: "centersQuote" as const,
      text: centers.quote.text,
      attribution: centers.quote.attribution,
      ...(await img("image", centers.quote.image)),
    },
    {
      blockType: "centersJoin" as const,
      anchor: centers.join.id,
      headline: centers.join.headline.map((line) => ({ line })),
      body: centers.join.body,
      email: centers.join.email,
      want: options(centers.join.want),
      zip: centers.join.zip,
      submit: centers.join.submit,
      ...(await img("sticker", { src: centers.join.sticker.src, alt: "" })),
    },
    { blockType: "centersBring" as const, headline: centers.bring.headline, cta: link(centers.bring.cta) },
  ];
  const data = {
    title: "Beyond Centers",
    site: "bcc" as const,
    slug: "beyond-code-centers",
    footerLinks: [],
    layout,
    _status: "published" as const,
  };
  const where = { site: { equals: "bcc" }, slug: { equals: "beyond-code-centers" } };
  const found = await payload.find({ collection: "pages", where, limit: 1 });
  if (found.docs[0]) await payload.update({ collection: "pages", id: found.docs[0].id, data });
  else await payload.create({ collection: "pages", data });
  console.log(`Seeded the bcc beyond-code-centers page: ${layout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: beyond-code-centers ---
// --- page: beyond-the-game ---
{
  const { hero, glance, stages, path, story, team, faq, apply } = beyondTheGame;
  const lines = (rows: string[]) => rows.map((line) => ({ line }));
  const btgLayout = [
    {
      blockType: "btgHero" as const,
      breadcrumb: hero.breadcrumb.links.map(link),
      current: hero.breadcrumb.current,
      badge: hero.badge,
      headline: lines(hero.headline.lines),
      accent: hero.headline.accent,
      ledeStrong: hero.lede.strong,
      ledeRest: hero.lede.rest,
      primary: link(hero.primary),
      secondary: link(hero.secondary),
      thenCaption: hero.then.caption,
      ...(await img("thenImage", hero.then.image)),
      nextCaption: hero.next.caption,
      nextAccent: hero.next.accent,
      ...(await img("nextImage", hero.next.image)),
    },
    {
      blockType: "btgGlance" as const,
      label: glance.label,
      items: glance.items.map((item) => ({
        label: item.label,
        value: item.value,
        note: item.note,
        ...(item.when ? timed(item.when) : {}),
      })),
    },
    {
      blockType: "btgStages" as const,
      headline: lines(stages.headline),
      intro: stages.intro,
      groupLabel: stages.groupLabel,
      startLabel: stages.startLabel,
      cta: link(stages.cta),
      stages: stages.stages.map((stage) => ({ label: stage.label, head: stage.head, body: stage.body, start: stage.start })),
    },
    {
      blockType: "btgPath" as const,
      headline: lines(path.headline),
      intro: path.intro,
      diagramLabel: path.diagramLabel,
      steps: path.steps.map((step) => ({ kicker: step.kicker, title: step.title, body: step.body, upcoming: Boolean(step.upcoming) })),
    },
    {
      blockType: "btgStory" as const,
      groupLabel: story.groupLabel,
      thenLabel: story.thenLabel,
      nowLabel: story.nowLabel,
      learners: await Promise.all(
        story.learners.map(async (learner) => ({
          label: learner.label,
          then: learner.then,
          now: learner.now,
          ...(await img("image", learner.image)),
          quote: learner.quote,
          name: learner.name,
          text: learner.text,
          link: link(learner.link),
        })),
      ),
    },
    {
      blockType: "btgTeam" as const,
      headline: lines(team.headline),
      intro: team.intro,
      people: await Promise.all(
        team.people.map(async (person) => ({ name: person.name, role: person.role, bio: person.bio, ...(await img("image", person.image)) })),
      ),
    },
    {
      blockType: "btgFaq" as const,
      headline: faq.headline,
      items: faq.items.map((item) => ({ question: item.question, answer: item.answer, open: Boolean(item.open) })),
    },
    {
      blockType: "btgApply" as const,
      headline: lines(apply.headline),
      body: apply.body,
      aside: {
        title: apply.aside.title,
        meta: apply.aside.meta,
        cta: link(apply.aside.cta),
        ctaExternal: Boolean(apply.aside.cta.external),
      },
      sponsor: { strong: apply.sponsor.strong, rest: apply.sponsor.rest, link: link(apply.sponsor.link) },
    },
  ];
  const btgData = {
    title: "Beyond the Game",
    site: "bcc" as const,
    slug: "beyond-the-game",
    navCurrent: "Programs",
    layout: btgLayout,
    _status: "published" as const,
  };
  const btgWhere = { site: { equals: "bcc" }, slug: { equals: "beyond-the-game" } };
  const btgExisting = await payload.find({ collection: "pages", where: btgWhere, limit: 1 });
  if (btgExisting.docs[0]) await payload.update({ collection: "pages", id: btgExisting.docs[0].id, data: btgData });
  else await payload.create({ collection: "pages", data: btgData });
  console.log(`Seeded the bcc beyond-the-game page: ${btgLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: beyond-the-game ---
// --- page: beyond-the-music ---
// Beyond the Music: the Simple page in src/v01/content/beyondTheMusic.ts as three block kinds, in page order.
{
  const { hero, actions, image, sections, closing } = beyondTheMusic;
  const btmLayout = [
    {
      blockType: "btmHero" as const,
      breadcrumbAriaLabel: hero.breadcrumb.ariaLabel,
      home: link(hero.breadcrumb.home),
      current: hero.breadcrumb.current,
      headline: hero.headline.map((line) => ({ line })),
      lede: hero.lede,
      actions: (actions ?? []).map((action) => ({ ...link(action), variant: action.variant })),
      ...(await img("image", image)),
    },
    ...sections.map((section, index) => ({
      blockType: "btmWays" as const,
      headline: section.headline.map((line) => ({ line })),
      surface: section.surface ?? (index % 2 === 0 ? ("paper-warm" as const) : ("paper" as const)),
      items: section.items.map((item) => ({
        title: item.title,
        body: item.kind === "details" ? "" : item.body,
        link: item.kind === "link" ? link(item.link) : {},
      })),
    })),
    { blockType: "btmClosing" as const, headline: closing.headline, cta: link(closing.cta) },
  ];
  const btmData = { title: "Beyond the Music", site: "bcc" as const, slug: "beyond-the-music", layout: btmLayout, _status: "published" as const };
  const btmWhere = { site: { equals: "bcc" }, slug: { equals: "beyond-the-music" } };
  const btmExisting = await payload.find({ collection: "pages", where: btmWhere, limit: 1 });
  if (btmExisting.docs[0]) await payload.update({ collection: "pages", id: btmExisting.docs[0].id, data: btmData });
  else await payload.create({ collection: "pages", data: btmData });
  console.log(`Seeded the bcc beyond-the-music page: ${btmLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: beyond-the-music ---
// --- page: code-along ---
{
  const ca = codeAlongContent;
  const marked = (rows: { text: string; mark?: boolean }[]) => rows.map((row) => ({ text: row.text, mark: Boolean(row.mark) }));
  const paragraphs = (rows: string[]) => rows.map((paragraph) => ({ paragraph }));
  const codeAlongLayout = [
    {
      blockType: "codeAlongHero" as const,
      breadcrumbLabel: ca.hero.breadcrumbLabel,
      breadcrumb: ca.hero.breadcrumb.map((item) => ({ label: item.label, href: item.href })),
      badge: ca.hero.badge,
      ...(await img("logo", ca.hero.logo)),
      logoSize: ca.hero.logo.size,
      headline: marked(ca.hero.headline),
      credit: ca.hero.credit,
      creditEmphasis: ca.hero.creditEmphasis,
      lede: paragraphs(ca.hero.lede),
      primaryCta: link(ca.hero.primaryCta),
      secondaryCta: link(ca.hero.secondaryCta),
      ...(await img("still", ca.hero.still)),
    },
    {
      blockType: "codeAlongStreaming" as const,
      badge: ca.streaming.badge,
      headline: ca.streaming.headline,
      playLabel: ca.streaming.playLabel,
      playHref: ca.streaming.playHref,
      ...(await img("image", ca.streaming.image)),
      cta: link(ca.streaming.cta),
    },
    { blockType: "codeAlongStat" as const, ...ca.stat },
    {
      blockType: "codeAlongEpisodes" as const,
      badge: ca.episodes.badge,
      headline: ca.episodes.headline,
      lede: ca.episodes.lede,
      episodes: await Promise.all(
        ca.episodes.episodes.map(async (episode) => ({
          badge: episode.badge,
          title: episode.title,
          href: episode.href,
          watch: episode.watch,
          ...(await img("image", episode.image)),
        })),
      ),
    },
    {
      blockType: "codeAlongAbout" as const,
      badge: ca.about.badge,
      headline: marked(ca.about.headline),
      body: paragraphs(ca.about.body),
      cta: link(ca.about.cta),
      codeLabel: ca.about.codeLabel,
      code: ca.about.code.map((line) => ({ tokens: line.map((token) => ({ text: token.text, kind: token.kind })) })),
    },
    {
      blockType: "codeAlongHosts" as const,
      badge: ca.hosts.badge,
      headline: ca.hosts.headline,
      lede: ca.hosts.lede,
      hosts: await Promise.all(
        ca.hosts.hosts.map(async (host) => ({ name: host.name, role: host.role, image: await media(host.image) })),
      ),
    },
    {
      blockType: "codeAlongTeach" as const,
      badge: ca.teach.badge,
      headline: marked(ca.teach.headline),
      lede: ca.teach.lede,
      cta: link(ca.teach.cta),
    },
    {
      blockType: "codeAlongBeFirst" as const,
      badge: ca.beFirst.badge,
      headline: ca.beFirst.headline,
      lede: ca.beFirst.lede,
      label: ca.beFirst.label,
      placeholder: ca.beFirst.placeholder,
      submit: ca.beFirst.submit,
      fine: ca.beFirst.fine,
      fineEmphasis: ca.beFirst.fineEmphasis,
    },
  ];
  const codeAlongData = {
    title: "Code Along Beyond",
    site: "bcc" as const,
    slug: "code-along",
    layout: codeAlongLayout,
    _status: "published" as const,
  };
  const codeAlongWhere = { site: { equals: "bcc" }, slug: { equals: "code-along" } };
  const codeAlongExisting = await payload.find({ collection: "pages", where: codeAlongWhere, limit: 1 });
  if (codeAlongExisting.docs[0]) await payload.update({ collection: "pages", id: codeAlongExisting.docs[0].id, data: codeAlongData });
  else await payload.create({ collection: "pages", data: codeAlongData });
  console.log(`Seeded the bcc code-along page: ${codeAlongLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: code-along ---
// --- page: donate ---
{
  const { donate } = await import("../v01/content/donate");
  const { give, statement, video, ways, questions } = donate;
  const donateLayout = [
    {
      blockType: "donateGive" as const,
      breadcrumbAriaLabel: give.breadcrumb.ariaLabel,
      breadcrumbHome: link(give.breadcrumb.home),
      breadcrumbCurrent: give.breadcrumb.current,
      headlineFirst: give.headline[0],
      headlineAccent: give.headline[1],
      tagline: give.tagline,
      body: give.body.map((line) => ({ line })),
      trust: give.trust,
      otherWays: link(give.otherWays),
      fallbackLabel: give.fallback.label,
      donorboxAriaLabel: give.donorbox.ariaLabel,
    },
    {
      blockType: "donateStatement" as const,
      segments: statement.segments.map((segment) => ({ text: segment.text, tone: segment.tone })),
    },
    {
      blockType: "donateFilm" as const,
      href: video.href,
      ariaLabel: video.ariaLabel,
      ...(await img("image", video.image)),
      headline: video.headline.map((line) => ({ line })),
      label: video.label,
    },
    {
      blockType: "donateWays" as const,
      headline: ways.headline.map((line) => ({ line })),
      items: ways.items.map((item) =>
        item.kind === "link"
          ? { kind: "link" as const, title: item.title, body: item.body, link: link(item.link) }
          : item.kind === "text"
            ? { kind: "text" as const, title: item.title, body: item.body }
            : {
                kind: "details" as const,
                title: item.title,
                paragraphs: item.paragraphs.map((paragraph) =>
                  "lines" in paragraph
                    ? { form: "lines" as const, lines: paragraph.lines.map((line) => ({ line })) }
                    : {
                        form: "text" as const,
                        parts: paragraph.text.map((part) =>
                          typeof part === "string" ? { text: part } : { text: part.label, href: part.href },
                        ),
                      },
                ),
              },
      ),
    },
    {
      blockType: "donateQuestions" as const,
      headline: questions.headline,
      items: questions.items.map((item) => ({ question: item.question, answer: item.answer })),
    },
  ];
  const donateData = {
    title: "Donate",
    site: "bcc" as const,
    slug: "donate",
    layout: donateLayout,
    _status: "published" as const,
  };
  const donateExisting = await payload.find({ collection: "pages", where: { site: { equals: "bcc" }, slug: { equals: "donate" } }, limit: 1 });
  if (donateExisting.docs[0]) await payload.update({ collection: "pages", id: donateExisting.docs[0].id, data: donateData });
  else await payload.create({ collection: "pages", data: donateData });
  console.log(`Seeded the bcc donate page: ${donateLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: donate ---
// --- page: field-ready ---
{
  const { beyondReady: br } = await import("../v01/content/beyondReady");
  const wk = br.week;
  const frLayout = [
    {
      blockType: "beyondReadyHero" as const,
      breadcrumb: br.hero.breadcrumb.links.map(link),
      breadcrumbCurrent: br.hero.breadcrumb.current,
      brand: br.hero.cover.brand,
      cohort: br.hero.cover.cohort,
      title: br.hero.cover.title.map((line) => ({ line })),
      facts: br.hero.cover.facts,
      claimBefore: br.hero.claim.before,
      claimHighlight: br.hero.claim.highlight,
      lede: br.hero.lede,
      primary: link(br.hero.primary),
      secondary: link(br.hero.secondary),
      groups: link(br.hero.groups),
      ...(await img("image", br.hero.image)),
    },
    {
      blockType: "beyondReadyRoles" as const,
      headline: br.roles.headline.map((line) => ({ line })),
      intro: br.roles.intro,
      groupLabel: br.roles.groupLabel,
      problemLabel: br.roles.problemLabel,
      buildLabel: br.roles.buildLabel,
      roles: br.roles.roles.map((role) => ({ slug: role.key, label: role.label, problem: role.problem, build: role.build })),
    },
    {
      blockType: "beyondReadySkills" as const,
      headline: br.skills.headline.map((line) => ({ line })),
      intro: br.skills.intro,
      skills: br.skills.skills,
      centerLabel: br.skills.centerLabel,
      loopLabel: br.skills.loopLabel,
    },
    {
      blockType: "beyondReadyWeek" as const,
      headline: wk.headline.map((line) => ({ line })),
      intro: wk.intro,
      days: wk.days.map((day) => ({ day: day.day, off: day.off, title: day.card?.title, note: day.card?.note, tone: day.card?.tone })),
      closing: wk.closing,
    },
    {
      blockType: "beyondReadyWhy" as const,
      headline: br.why.headline,
      claimBefore: br.why.claim.before,
      claimHighlight: br.why.claim.highlight,
      body: br.why.body,
    },
    {
      blockType: "beyondReadyFaq" as const,
      headline: br.faq.headline,
      items: br.faq.items.map((item) => ({ question: item.question, answer: item.answer, open: Boolean(item.open) })),
    },
    {
      blockType: "beyondReadyJoin" as const,
      headline: br.join.headline,
      body: br.join.body.map((line) => ({ line })),
      asideLines: br.join.aside.lines.map((line) => ({ line })),
      cta: link(br.join.aside.cta),
      bringHeadline: br.join.bring.headline,
      bringItems: br.join.bring.items.map((item) => ({ title: item.title, body: item.body, link: link(item.link) })),
    },
  ];
  const frData = { title: "Field Ready", site: "bcc" as const, slug: "field-ready", navCurrent: "Programs", layout: frLayout, _status: "published" as const };
  const frFound = await payload.find({ collection: "pages", where: { site: { equals: "bcc" }, slug: { equals: "field-ready" } }, limit: 1 });
  if (frFound.docs[0]) await payload.update({ collection: "pages", id: frFound.docs[0].id, data: frData });
  else await payload.create({ collection: "pages", data: frData });
  console.log(`Seeded the bcc field-ready page: ${frLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: field-ready ---
// --- page: impact-report ---
{
  const { impactReport } = await import("../v01/content/impactReport");
  const data = {
    title: "Impact report",
    site: "bcc" as const,
    slug: "impact-report",
    layout: [{ blockType: "impactReportFrame" as const, src: impactReport.report.src, title: impactReport.report.title }],
    _status: "published" as const,
  };
  const found = await payload.find({ collection: "pages", where: { site: { equals: "bcc" }, slug: { equals: "impact-report" } }, limit: 1 });
  if (found.docs[0]) await payload.update({ collection: "pages", id: found.docs[0].id, data });
  else await payload.create({ collection: "pages", data });
  console.log("Seeded the bcc impact-report page: impactReportFrame");
}
// --- end page: impact-report ---
// --- page: impact ---
{
  const { impact } = await import("../v01/content/impact");
  const { hero, network, stories, quotes, report: impactReportSection, partners } = impact;
  const impactLayout = [
    {
      blockType: "impactHero" as const,
      homeLabel: hero.breadcrumb.homeLabel,
      homeHref: hero.breadcrumb.homeHref,
      current: hero.breadcrumb.current,
      headline: hero.headline.map((line) => ({ text: line.text, accent: Boolean(line.accent) })),
      lede: hero.lede,
    },
    {
      blockType: "impactNetwork" as const,
      ariaLabel: network.ariaLabel,
      hub: network.hub,
      passed: network.passed,
      reach: network.reach,
      captions: network.captions.map((caption) => ({ title: caption.title, body: caption.body, tone: caption.tone })),
    },
    {
      blockType: "impactStories" as const,
      headline: stories.headline.map((line) => ({ line })),
      lede: stories.lede,
      stories: await Promise.all(
        stories.stories.map(async (story) => ({
          surface: story.surface,
          ...(await img("image", story.image)),
          imageSide: story.imageSide,
          meta: story.meta,
          title: story.title,
          body: story.body,
          stats: story.stats,
          link: link(story.link),
        })),
      ),
    },
    {
      blockType: "impactQuotes" as const,
      groupLabel: quotes.groupLabel,
      dotsLabel: quotes.dotsLabel,
      dotLabel: quotes.dotLabel,
      slides: quotes.slides.map((slide) => ({ quote: slide.quote, caption: slide.caption })),
    },
    {
      blockType: "report" as const,
      anchor: impactReportSection.id,
      coverTop: impactReportSection.coverTop,
      coverTitle: impactReportSection.coverTitle.map((line) => ({ line })),
      coverBottom: impactReportSection.coverBottom,
      headline: impactReportSection.headline,
      paragraphs: impactReportSection.paragraphs.map((text) => ({ text })),
      spaced: Boolean(impactReportSection.spaced),
      cta: download(impactReportSection.cta),
      also: downloadIf(impactReportSection.also),
      sticker: await optional(impactReportSection.sticker),
    },
    {
      blockType: "impactPartners" as const,
      headline: partners.headline.map((line) => ({ line })),
      asideTitle: partners.aside.title,
      asideNote: partners.aside.note,
      partners: await Promise.all(
        partners.partners.map(async (partner) =>
          "logo" in partner
            ? { logo: (await media(partner.logo)) as number, maxHeight: partner.logo.maxHeight }
            : { name: partner.name },
        ),
      ),
    },
  ];
  // Impact is hidden for now: /en/impact redirects to the impact report, so this page is stored but not shown.
  const data = { title: "Impact", site: "bcc" as const, slug: "impact", navCurrent: "Impact", layout: impactLayout, _status: "published" as const };
  const found = await payload.find({ collection: "pages", where: { site: { equals: "bcc" }, slug: { equals: "impact" } }, limit: 1 });
  if (found.docs[0]) await payload.update({ collection: "pages", id: found.docs[0].id, data });
  else await payload.create({ collection: "pages", data });
  console.log(`Seeded the bcc impact page: ${impactLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: impact ---
// --- page: partners ---
{
  const { partner } = await import("../v01/content/partner");
  const { hero, company, who, contact } = partner;
  const partnersLayout = [
    {
      blockType: "partnerHero" as const,
      breadcrumbLabel: hero.breadcrumb.ariaLabel,
      home: link(hero.breadcrumb.home),
      current: hero.breadcrumb.current,
      headline: hero.headline.map((line) => ({ line })),
      lede: hero.lede,
    },
    {
      blockType: "partnerCompany" as const,
      headline: company.headline,
      promiseTitle: company.promise.title,
      promiseNote: company.promise.note,
      logos: await Promise.all(company.logos.map(async (logo) => ({ logo: (await media(logo)) as number, maxHeight: logo.maxHeight }))),
    },
    {
      blockType: "partnerWho" as const,
      headline: who.headline,
      groupLabel: who.groupLabel,
      initial: who.initial,
      audiences: await Promise.all(
        who.audiences.map(async (audience) => ({
          key: audience.key,
          label: audience.label,
          head: audience.head,
          body: audience.body,
          cta: link(audience.cta),
          ...(await img("image", audience.image)),
        })),
      ),
    },
    {
      blockType: "partnerContact" as const,
      headline: contact.headline.map((line) => ({ line })),
      intro: contact.intro.map((part) => (typeof part === "string" ? { text: part } : { text: part.label, href: part.href })),
      address: contact.address.map((line) => ({ line })),
      formLabel: contact.form.ariaLabel,
      nameLabel: contact.form.name.label,
      organizationLabel: contact.form.organization.label,
      emailLabel: contact.form.email.label,
      emailPlaceholder: contact.form.email.placeholder ?? "",
      want: options(contact.form.want),
      messageLabel: contact.form.message.label,
      submit: contact.form.submit,
    },
  ];
  const partnersData = { title: "Hire and partner", site: "bcc" as const, slug: "partners", layout: partnersLayout, _status: "published" as const };
  const partnersWhere = { site: { equals: "bcc" }, slug: { equals: "partners" } };
  const partnersExisting = await payload.find({ collection: "pages", where: partnersWhere, limit: 1 });
  if (partnersExisting.docs[0]) await payload.update({ collection: "pages", id: partnersExisting.docs[0].id, data: partnersData });
  else await payload.create({ collection: "pages", data: partnersData });
  console.log(`Seeded the bcc partners page: ${partnersLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: partners ---
// --- page: sign-up ---
{
  const { signup: signupFile } = await import("../v01/content/signup");
  const form = signupFile.form;
  const signupLayout = [
    {
      blockType: "signupBreadcrumb" as const,
      ariaLabel: signupFile.breadcrumb.ariaLabel,
      home: link(signupFile.breadcrumb.home),
      current: signupFile.breadcrumb.current,
    },
    {
      blockType: "signupForm" as const,
      ariaLabel: form.ariaLabel,
      headline: form.headline,
      lede: form.lede,
      words: { ...form.words },
      fields: {
        name: { label: form.fields.name.label, placeholder: form.fields.name.placeholder },
        email: { label: form.fields.email.label, placeholder: form.fields.email.placeholder },
        interest: options(form.fields.interest),
        city: { label: form.fields.zip.label, placeholder: form.fields.zip.placeholder },
        language: options(form.fields.language),
      },
      submit: form.submit,
      note: form.note,
      ...(await img("sticker", form.sticker)),
    },
    {
      blockType: "signupTiles" as const,
      tiles: signupFile.tiles.map((tile) => ({
        lines: tile.lines.map((line) => ({ line })),
        link: link(tile.link),
        surface: tile.surface,
      })),
    },
  ];
  const signupData = { title: "Sign up", site: "bcc" as const, slug: "sign-up", layout: signupLayout, _status: "published" as const };
  const signupWhere = { site: { equals: "bcc" }, slug: { equals: "sign-up" } };
  const signupExisting = await payload.find({ collection: "pages", where: signupWhere, limit: 1 });
  if (signupExisting.docs[0]) await payload.update({ collection: "pages", id: signupExisting.docs[0].id, data: signupData });
  else await payload.create({ collection: "pages", data: signupData });
  console.log(`Seeded the bcc sign-up page: ${signupLayout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: sign-up ---
// --- page: volunteer ---
{
  const { volunteer } = await import("../v01/content/volunteer");
  const { hero, actions = [], sections, closing } = volunteer;
  const layout = [
    {
      blockType: "volunteerHero" as const,
      breadcrumbLabel: hero.breadcrumb.ariaLabel,
      homeLabel: hero.breadcrumb.home.label,
      homeHref: hero.breadcrumb.home.href,
      current: hero.breadcrumb.current,
      headline: hero.headline.map((line) => ({ line })),
      lede: hero.lede,
      actions: actions.map((action) => ({ label: action.label, href: action.href, external: Boolean(action.external), variant: action.variant })),
    },
    ...sections.map((section, index) => ({
      blockType: "volunteerWays" as const,
      anchor: section.id,
      headline: section.headline.map((line) => ({ line })),
      surface: (section as { surface?: string }).surface ?? (index % 2 === 0 ? "paper-warm" : "paper"),
      items: section.items.flatMap((item) =>
        item.kind === "details"
          ? []
          : [
              {
                kind: item.kind,
                title: item.title,
                body: item.body,
                ...(item.kind === "link" ? { link: { label: item.link.label, href: item.link.href, external: Boolean(item.link.external) } } : {}),
              },
            ],
      ),
    })),
    { blockType: "volunteerClosing" as const, headline: closing.headline, cta: { label: closing.cta.label, href: closing.cta.href } },
  ];
  const data = {
    title: "Volunteer",
    description: "Mentor, teach or support an event with Beyond Code Collective. Sign up, browse open roles and report your hours.",
    site: "bcc" as const,
    slug: "volunteer",
    navCurrent: "/about",
    layout,
    _status: "published" as const,
  };
  const where = { site: { equals: "bcc" }, slug: { equals: "volunteer" } };
  const existing = await payload.find({ collection: "pages", where, limit: 1 });
  if (existing.docs[0]) await payload.update({ collection: "pages", id: existing.docs[0].id, data: data as never });
  else await payload.create({ collection: "pages", data: data as never });
  console.log(`Seeded the bcc volunteer page: ${layout.map((block) => block.blockType).join(", ")}`);
}
// --- end page: volunteer ---

// --- pages: privacy, terms, contact, links ---
{
  const { privacy, terms } = await import("../v01/content/legal");
  const { contact } = await import("../v01/content/contact");
  const { SITE } = await import("../lib/constants");
  const upsertPage = async (data: { slug: string; title: string; layout: ({ blockType: string } & Record<string, unknown>)[] } & Record<string, unknown>) => {
    const where = { site: { equals: "bcc" }, slug: { equals: data.slug } };
    const existing = await payload.find({ collection: "pages", where, limit: 1 });
    const full = { site: "bcc" as const, _status: "published" as const, ...data };
    if (existing.docs[0]) await payload.update({ collection: "pages", id: existing.docs[0].id, data: full as never });
    else await payload.create({ collection: "pages", data: full as never });
    console.log(`Seeded the bcc ${data.slug} page: ${data.layout.map((block) => block.blockType).join(", ")}`);
  };

  for (const [slug, doc, description] of [
    ["privacy", privacy, "Beyond Code Collective Privacy Notice. Learn how we collect, use, and protect your personal information."],
    ["terms", terms, "Beyond Code Collective Terms of Use. Read our terms governing use of our websites and services."],
  ] as const) {
    await upsertPage({
      title: doc.title.replace(/\b(\w)(\w*)/g, (_, first: string, rest: string) => first + rest.toLowerCase()),
      description,
      slug,
      layout: [{ blockType: "legalDoc", label: doc.label, title: doc.title, updated: doc.updated, items: doc.items }],
    });
  }

  // Contact: the same blocks as Volunteer. /en/contact still redirects to /en/partners#contact, so this page is stored but not shown.
  await upsertPage({
    title: "Contact",
    description: "Call or write to Beyond Code Collective: learners, partners, donors, press and volunteers.",
    slug: "contact",
    navCurrent: "/about",
    layout: [
      {
        blockType: "volunteerHero",
        breadcrumbLabel: contact.hero.breadcrumb.ariaLabel,
        homeLabel: contact.hero.breadcrumb.home.label,
        homeHref: contact.hero.breadcrumb.home.href,
        current: contact.hero.breadcrumb.current,
        headline: contact.hero.headline.map((line) => ({ line })),
        lede: contact.hero.lede,
        actions: (contact.actions ?? []).map((action) => ({ label: action.label, href: action.href, external: Boolean(action.external), variant: action.variant })),
      },
      ...contact.sections.map((section, index) => ({
        blockType: "volunteerWays",
        anchor: section.id,
        headline: section.headline.map((line) => ({ line })),
        surface: (section as { surface?: string }).surface ?? (index % 2 === 0 ? "paper-warm" : "paper"),
        items: section.items.flatMap((item) =>
          item.kind === "details"
            ? []
            : [
                {
                  kind: item.kind,
                  title: item.title,
                  body: item.body,
                  ...(item.kind === "link" ? { link: { label: item.link.label, href: item.link.href, external: Boolean(item.link.external) } } : {}),
                },
              ],
        ),
      })),
      { blockType: "volunteerClosing", headline: contact.closing.headline, cta: { label: contact.closing.cta.label, href: contact.closing.cta.href } },
    ],
  });

  // Links: the card alone, with no site chrome (src/app/[locale]/links renders just the linkCard block).
  await upsertPage({
    title: "Where to start",
    description: "Catalyst, BCC Academy, Beyond The Game and Beyond Anything, in one place.",
    slug: "links",
    layout: [
      {
        blockType: "linkCard",
        headline: "Where to start",
        lede: "Four programs and the platform behind them. Explore whichever one fits.",
        questions: "Questions?",
        email: "partnerships@wearebcc.org",
        links: [
          { label: "Catalyst", blurb: "Our workforce program. From skill to career, for adult learners.", href: "https://www.wearebcc.org/en/catalyst?src=links" },
          { label: "BCC Academy", blurb: "The learning platform. Live cohorts, taught by real instructors.", href: "https://learn.wearebcc.org?src=links" },
          { label: "Beyond The Game", blurb: "Tech careers for athletes, on and off the field.", href: "https://www.wearebcc.org/beyond-the-game-deck?src=links" },
          { label: "Beyond Anything", blurb: "The project, and where it is going next.", href: "https://beyondanything.org?src=links" },
          { label: "For Employers", blurb: "Hire from the cohort, or help shape what we teach.", href: "https://www.wearebcc.org/en/catalyst?src=links#employers" },
        ],
        qrTitle: "Scan to share",
        qrBody: "Point a camera here, or tap to open it full screen.",
        qrAlt: "QR code linking to this page",
        qrImage: "/images/links/qr.png",
        qrHref: "/en/links/share",
        donateLabel: "Support this work",
        donateHref: `${SITE.donateUrl}?src=links`,
        footer: "wearebcc.org",
      },
    ],
  });
}
// --- end pages: privacy, terms, contact, links ---

// --- pages: team, catalyst ---
// The legacy team and catalyst pages as their own blocks. The file copy (src/messages plus constants) is the source.
{
  const fs = await import("fs");
  const { teamPageFileContent, catalystPageFileContent } = await import("../lib/legacy-content");
  const read = (name: string) => JSON.parse(fs.readFileSync(path.join(process.cwd(), "src/messages/en", name), "utf8"));
  const messages = { ...read("common.json"), ...read("landing.json") };
  const upsertPage = async (data: { slug: string; title: string; layout: ({ blockType: string } & Record<string, unknown>)[] } & Record<string, unknown>) => {
    const where = { site: { equals: "bcc" }, slug: { equals: data.slug } };
    const existing = await payload.find({ collection: "pages", where, limit: 1 });
    const full = { site: "bcc" as const, _status: "published" as const, ...data };
    if (existing.docs[0]) await payload.update({ collection: "pages", id: existing.docs[0].id, data: full as never });
    else await payload.create({ collection: "pages", data: full as never });
    console.log(`Seeded the bcc ${data.slug} page: ${data.layout.map((block) => block.blockType).join(", ")}`);
  };
  const values = (list: readonly string[] | undefined) => (list ?? []).map((value) => ({ value }));

  const team = teamPageFileContent(messages);
  await upsertPage({
    title: "Cristina Mancini & Team",
    description: "Meet Cristina Mancini, Founder & CEO of Beyond Code Collective (BCC), and the leadership team building intergenerational opportunity in tech.",
    slug: "team",
    layout: [{ blockType: "teamPage", ...team }],
  });

  const catalyst = catalystPageFileContent(messages);
  await upsertPage({
    title: "Catalyst: From Skill to Career",
    description: "Catalyst is an 8–12 week, cohort-based workforce program for adult learners ready to move into tech.",
    slug: "catalyst",
    layout: [
      {
        blockType: "catalystPage",
        ...catalyst,
        tracks: { ...catalyst.tracks, items: catalyst.tracks.items.map((item) => ({ ...item, tags: values(item.tags) })) },
        workshops: {
          ...catalyst.workshops,
          cards: catalyst.workshops.cards.map((card) => ({ ...card, dates: values(card.dates) })),
        },
        verticals: { ...catalyst.verticals, items: values(catalyst.verticals.items) },
        signup: { ...catalyst.signup, interestOptions: values(catalyst.signup.interestOptions) },
      },
    ],
  });
}
// --- end pages: team, catalyst ---
process.exit(0);
