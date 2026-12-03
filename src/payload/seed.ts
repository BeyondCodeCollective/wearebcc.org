/**
 * Loads every Home section from src/v01/content/home.ts into Payload as the bcc site's home.
 * Run: npx payload run src/payload/seed.ts. Safe to re-run: it updates in place.
 */
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";
import { home } from "../v01/content/home";
import type { ImageRef, LinkRef } from "../v01/content/types";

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
    events: await Promise.all(
      events.events.map(async (event) => ({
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
      })),
    ),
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

const where = { site: { equals: "bcc" }, slug: { equals: "home" } };
const existing = await payload.find({ collection: "pages", where, limit: 1 });
const data = { title: "Home", site: "bcc" as const, slug: "home", layout, _status: "published" as const };
if (existing.docs[0]) await payload.update({ collection: "pages", id: existing.docs[0].id, data });
else await payload.create({ collection: "pages", data });
console.log(`Seeded the bcc home: ${layout.map((block) => block.blockType).join(", ")}`);
process.exit(0);
