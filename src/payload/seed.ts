/**
 * Loads the site chrome (header and footer globals), Home's events (into the Events
 * collection, with the Events page's extras from src/v01/content/events.ts) and every
 * Home section from src/v01/content/home.ts into Payload as the bcc site's home, plus the
 * Programs collection (Home's program rows and the Programs menu) and the News collection
 * (news.items in src/messages, Spanish layered on where es has the post). Programs are English only.
 * Also the Events page (src/v01/content/events.ts) as the bcc site's events, with its past events,
 * the About page (src/v01/content/about.ts) as the bcc site's about, and the Hire and partner
 * page (src/v01/content/partner.ts) as the bcc site's partners, and the Beyond Ready page
 * (src/v01/content/beyondReady.ts) as the bcc site's field-ready, and the Beyond Centers page
 * (src/v01/content/centers.ts) as the bcc site's beyond-code-centers, and the Beyond the Game
 * page (src/v01/content/beyondTheGame.ts) as the bcc site's beyond-the-game.
 * Run: npx payload run src/payload/seed.ts. Safe to re-run: it updates in place.
 */
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";
import { about as aboutPage } from "../v01/content/about";
import { events as eventsPage, eventsFooterLinks } from "../v01/content/events";
import { beyondReady as beyondPage } from "../v01/content/beyondReady";
import { centers as centersPage } from "../v01/content/centers";
import { partner as partnerPage } from "../v01/content/partner";
import { home } from "../v01/content/home";
import { routes as siteRoutes, siteFooter, siteHeader } from "../v01/content/site";
import { normalizeNews, newsInline, newsParagraphs, type NewsPost } from "../lib/news";
import enLanding from "../messages/en/landing.json";
import esLanding from "../messages/es/landing.json";
import { beyondTheGame } from "../v01/content/beyondTheGame";
import { beyondTheMusic } from "../v01/content/beyondTheMusic";
import type { News } from "../payload-types";
import type { ImageRef, LinkRef, ProgramTag } from "../v01/content/types";

const payload = await getPayload({ config });
const PUBLIC = path.resolve(process.cwd(), "public");

/**
 * The Media id for a repo image, uploading it the first time. Uploads made before the
 * source field existed are matched by file name, including the -1 a name clash adds.
 */
async function media(ref?: { src: string; alt: string }) {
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
    data: { alt: ref.alt, brand: "bcc", source: ref.src },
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
await payload.updateGlobal({
  slug: "header",
  data: {
    strip: header.strip.map((text) => ({ text })),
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
  },
});
await payload.updateGlobal({
  slug: "footer",
  data: {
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
  },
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
      city: s.city,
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
// (Beyond Ready starts in January but is listed last).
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
// The Hire and partner page: its sections in the order of src/v01/pages/Partner, slug partners (the route is /partners).
const { hero: partnerHero, company, who, contact: partnerContact } = partnerPage;
const partnerLayout = [
  {
    blockType: "partnerHero" as const,
    breadcrumb: {
      ariaLabel: partnerHero.breadcrumb.ariaLabel,
      homeLabel: partnerHero.breadcrumb.home.label,
      homeHref: partnerHero.breadcrumb.home.href,
      current: partnerHero.breadcrumb.current,
    },
    headline: partnerHero.headline.map((line) => ({ line })),
    lede: partnerHero.lede,
  },
  {
    blockType: "company" as const,
    headline: company.headline,
    promise: company.promise,
    logos: await Promise.all(company.logos.map(async (logo) => ({ logo: (await media(logo)) as number, maxHeight: logo.maxHeight }))),
  },
  {
    blockType: "whoFor" as const,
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
    sticker: (await media({ src: partnerContact.sticker.src, alt: "" })) as number,
    headline: partnerContact.headline.map((line) => ({ line })),
    intro: partnerContact.intro.map((part) => (typeof part === "string" ? { text: part } : link(part))),
    address: partnerContact.address.map((line) => ({ line })),
    form: {
      ariaLabel: partnerContact.form.ariaLabel,
      nameLabel: partnerContact.form.name.label,
      organizationLabel: partnerContact.form.organization.label,
      emailLabel: partnerContact.form.email.label,
      emailPlaceholder: partnerContact.form.email.placeholder,
      wantLabel: partnerContact.form.want.label,
      wantOptions: partnerContact.form.want.options.map((option) => ({ option })),
      messageLabel: partnerContact.form.message.label,
      submit: partnerContact.form.submit,
      ...partnerContact.form.messages,
    },
  },
];
const partnerPageData = { title: "Hire & partner", site: "bcc" as const, slug: "partners", layout: partnerLayout, _status: "published" as const };
const partnerWhere = { site: { equals: "bcc" }, slug: { equals: "partners" } };
const partnerExisting = await payload.find({ collection: "pages", where: partnerWhere, limit: 1 });
if (partnerExisting.docs[0]) await payload.update({ collection: "pages", id: partnerExisting.docs[0].id, data: partnerPageData });
else await payload.create({ collection: "pages", data: partnerPageData });
console.log(`Seeded the bcc partners page: ${partnerLayout.map((block) => block.blockType).join(", ")}`);
// The Beyond Ready page: its sections in the order of src/v01/pages/BeyondReady, slug field-ready (the route is /field-ready).
// Page-specific copy stays in blocks. The Programs collection only feeds Home's cards and the menu.
const lineRows = (lines: string[]) => lines.map((line) => ({ line }));
const beyondLayout = [
  {
    blockType: "beyondHero" as const,
    breadcrumb: beyondPage.hero.breadcrumb.links.map((ref) => ({ link: link(ref) })),
    current: beyondPage.hero.breadcrumb.current,
    cover: { ...beyondPage.hero.cover, title: lineRows(beyondPage.hero.cover.title) },
    claim: beyondPage.hero.claim,
    lede: beyondPage.hero.lede,
    primary: link(beyondPage.hero.primary),
    secondary: link(beyondPage.hero.secondary),
    groups: link(beyondPage.hero.groups),
    ...(await img("image", beyondPage.hero.image)),
  },
  {
    blockType: "rolePicker" as const,
    anchor: "roles",
    ...beyondPage.roles,
    headline: lineRows(beyondPage.roles.headline),
  },
  {
    blockType: "beyondSkills" as const,
    anchor: "outcomes",
    ...beyondPage.skills,
    headline: lineRows(beyondPage.skills.headline),
  },
  {
    blockType: "beyondWeek" as const,
    anchor: "how",
    headline: lineRows(beyondPage.week.headline),
    intro: beyondPage.week.intro,
    days: beyondPage.week.days.map((day) => ({
      day: day.day,
      cardTitle: day.card?.title,
      cardNote: day.card?.note,
      tone: day.card?.tone,
      off: day.off,
    })),
    closing: beyondPage.week.closing,
  },
  { blockType: "beyondWhy" as const, anchor: "why", ...beyondPage.why },
  { blockType: "beyondFaq" as const, anchor: "faq", ...beyondPage.faq },
  {
    blockType: "beyondJoin" as const,
    anchor: "join",
    headline: beyondPage.join.headline,
    body: lineRows(beyondPage.join.body),
    aside: { lines: lineRows(beyondPage.join.aside.lines), cta: link(beyondPage.join.aside.cta) },
    bring: {
      headline: beyondPage.join.bring.headline,
      items: beyondPage.join.bring.items.map((item) => ({ title: item.title, body: item.body, link: link(item.link) })),
    },
  },
];
const beyondPageData = { title: "Beyond Ready", site: "bcc" as const, slug: "field-ready", layout: beyondLayout, _status: "published" as const };
const beyondWhere = { site: { equals: "bcc" }, slug: { equals: "field-ready" } };
const beyondExisting = await payload.find({ collection: "pages", where: beyondWhere, limit: 1 });
if (beyondExisting.docs[0]) await payload.update({ collection: "pages", id: beyondExisting.docs[0].id, data: beyondPageData });
else await payload.create({ collection: "pages", data: beyondPageData });
console.log(`Seeded the bcc field-ready page: ${beyondLayout.map((block) => block.blockType).join(", ")}`);
// The Beyond Centers page: its sections in the order of src/v01/pages/Centers. Page-specific copy stays in blocks.
const optionalLink = (ref?: LinkRef) => (ref ? link(ref) : undefined);
const centersLayout = [
  {
    blockType: "centersHero" as const,
    sticker: (await media({ src: centersPage.hero.sticker.src, alt: "" })) as number,
    breadcrumb: centersPage.hero.breadcrumb.map((item) => ({ label: item.label, href: item.href })),
    headline: centersPage.hero.headline.map((line) => ({ text: line.text, highlight: line.highlight })),
    lede: centersPage.hero.lede,
    primary: link(centersPage.hero.primary),
    secondary: link(centersPage.hero.secondary),
    host: optionalLink(centersPage.hero.host),
  },
  {
    blockType: "centersLocations" as const,
    headline: centersPage.locations.headline,
    cities: centersPage.locations.cities.map((city) => ({
      name: city.name,
      status: city.status,
      statusLabel: city.statusLabel,
      detail: city.detail,
      link: link(city.link),
    })),
    elsewhere: centersPage.locations.elsewhere.map((part) => (typeof part === "string" ? { text: part } : link(part))),
  },
  {
    blockType: "centersInside" as const,
    headline: lineRows(centersPage.inside.headline),
    promise: centersPage.inside.promise,
    stripsLabel: centersPage.inside.stripsLabel,
    strips: await Promise.all(
      centersPage.inside.strips.map(async (strip) => ({ title: strip.title, text: strip.text, zoom: strip.zoom, ...(await img("image", strip.image)) })),
    ),
  },
  { blockType: "centersStats" as const, stats: centersPage.stats.stats },
  {
    blockType: "centersQuote" as const,
    ...(await img("image", centersPage.quote.image)),
    text: centersPage.quote.text,
    attribution: centersPage.quote.attribution,
  },
  {
    blockType: "centersJoin" as const,
    anchor: centersPage.join.id,
    sticker: (await media({ src: centersPage.join.sticker.src, alt: "" })) as number,
    headline: lineRows(centersPage.join.headline),
    body: centersPage.join.body,
    email: centersPage.join.email,
    want: { label: centersPage.join.want.label, options: centersPage.join.want.options.map((option) => ({ option })) },
    zip: centersPage.join.zip,
    submit: centersPage.join.submit,
    messages: centersPage.join.messages,
  },
  { blockType: "centersBring" as const, headline: centersPage.bring.headline, cta: link(centersPage.bring.cta) },
];
const centersPageData = { title: "Beyond Centers", site: "bcc" as const, slug: "beyond-code-centers", layout: centersLayout, _status: "published" as const };
const centersWhere = { site: { equals: "bcc" }, slug: { equals: "beyond-code-centers" } };
const centersExisting = await payload.find({ collection: "pages", where: centersWhere, limit: 1 });
if (centersExisting.docs[0]) await payload.update({ collection: "pages", id: centersExisting.docs[0].id, data: centersPageData });
else await payload.create({ collection: "pages", data: centersPageData });
console.log(`Seeded the bcc beyond-code-centers page: ${centersLayout.map((block) => block.blockType).join(", ")}`);
// The Beyond the Game page: its sections in the order of src/v01/pages/BeyondTheGame, slug beyond-the-game.
// Page-specific copy stays in blocks. The Programs collection only feeds Home's cards and the menu.
const game = beyondTheGame;
const gameLayout = [
  {
    blockType: "gameHero" as const,
    breadcrumb: game.hero.breadcrumb.links.map((ref) => ({ link: link(ref) })),
    current: game.hero.breadcrumb.current,
    badge: game.hero.badge,
    headline: { lines: lineRows(game.hero.headline.lines), accent: game.hero.headline.accent },
    lede: game.hero.lede,
    primary: link(game.hero.primary),
    secondary: link(game.hero.secondary),
    then: { caption: game.hero.then.caption, ...(await img("image", game.hero.then.image)) },
    next: { caption: game.hero.next.caption, accent: game.hero.next.accent, ...(await img("image", game.hero.next.image)) },
  },
  {
    blockType: "gameGlance" as const,
    label: game.glance.label,
    items: game.glance.items.map((item) => ({
      label: item.label,
      value: item.value,
      note: item.note,
      ...(item.when ? timed(item.when) : {}),
    })),
  },
  {
    blockType: "gameStages" as const,
    anchor: "stage",
    ...game.stages,
    headline: lineRows(game.stages.headline),
    cta: link(game.stages.cta),
  },
  {
    blockType: "gamePath" as const,
    anchor: "path",
    ...game.path,
    headline: lineRows(game.path.headline),
    steps: game.path.steps.map((step) => ({ ...step, upcoming: Boolean(step.upcoming) })),
  },
  {
    blockType: "gameStory" as const,
    anchor: "proof",
    groupLabel: game.story.groupLabel,
    thenLabel: game.story.thenLabel,
    nowLabel: game.story.nowLabel,
    learners: await Promise.all(
      game.story.learners.map(async ({ image, link: more, ...learner }) => ({ ...learner, link: link(more), ...(await img("image", image)), imageAlt: image.alt })),
    ),
  },
  {
    blockType: "gameTeam" as const,
    anchor: "team",
    headline: lineRows(game.team.headline),
    intro: game.team.intro,
    people: await Promise.all(game.team.people.map(async ({ image, ...person }) => ({ ...person, ...(await img("image", image)), imageAlt: image.alt }))),
  },
  { blockType: "beyondFaq" as const, anchor: "faq", ...game.faq },
  {
    blockType: "gameApply" as const,
    anchor: "apply",
    headline: lineRows(game.apply.headline),
    body: game.apply.body,
    aside: { title: game.apply.aside.title, meta: game.apply.aside.meta, cta: { ...link(game.apply.aside.cta), external: Boolean(game.apply.aside.cta.external) } },
    sponsor: { strong: game.apply.sponsor.strong, rest: game.apply.sponsor.rest, link: link(game.apply.sponsor.link) },
  },
];
const gamePageData = { title: "Beyond the Game", site: "bcc" as const, slug: "beyond-the-game", layout: gameLayout, _status: "published" as const };
const gameWhere = { site: { equals: "bcc" }, slug: { equals: "beyond-the-game" } };
const gameExisting = await payload.find({ collection: "pages", where: gameWhere, limit: 1 });
if (gameExisting.docs[0]) await payload.update({ collection: "pages", id: gameExisting.docs[0].id, data: gamePageData });
else await payload.create({ collection: "pages", data: gamePageData });
console.log(`Seeded the bcc beyond-the-game page: ${gameLayout.map((block) => block.blockType).join(", ")}`);
process.exit(0);
