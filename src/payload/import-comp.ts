/**
 * Imports a GFX1000 home comp spec (bcc/web/specs/home/spec_A.json) into Payload as a DRAFT
 * of a Pages document, so the published version is untouched until someone publishes in the admin.
 * Every GFX block type has a Payload block (see MATCHED); an unknown type is skipped and listed, and so is any
 * field the Payload block has no place for. Photos and logos are uploaded once each to the Media collection
 * (Vercel Blob when PAYLOAD_READ_WRITE_TOKEN is set, local disk otherwise) and swapped for media IDs. A file
 * already in Media (matched by its source tag, then filename plus filesize) is reused. --dry-run uploads nothing. English only.
 * Run: npx payload run src/payload/import-comp.ts -- [spec.json] [--site bcc] [--slug home] [--dry-run]
 * Safe to re-run: it updates the draft in place.
 */
import { existsSync, readFileSync, statSync } from "fs";
import path from "path";

type Json = Record<string, any>;

const GFX_SPEC = "/Users/fonz.morris/dev/shared/GFX1000/bcc/web/specs/home/spec_A.json";

/** GFX block type to Payload block slug: PAYLOAD in GFX1000 pipeline/build_web.py, all 12 types. */
const MATCHED: Record<string, string> = {
  hero: "hero",
  statement: "statement",
  cards: "cardGrid",
  stats: "impactStats",
  split: "mediaSplit",
  columns: "audienceColumns",
  logos: "logoWall",
  glance: "glance",
  faq: "faq",
  cta: "closingCta",
  richtext: "richText",
  threadband: "threadBand",
};

/** GFX surface names that are also (or map to) a Payload surface option. */
const SURFACES: Record<string, string> = {
  cream: "paper",
  black: "ink",
  forest: "forest",
  crimson: "crimson",
  lemon: "lemon",
  cobalt: "cobalt",
  "dark-cobalt": "dark-cobalt",
  navy: "navy",
  peach: "peach",
};

/** Surfaces the hero offers: light grounds only, since its ink button and photo shade are drawn for them. */
const HERO_SURFACES = new Set(["paper", "paper-warm", "peach", "lemon"]);

/**
 * Sections that always render on one surface. A comp bg that matches is already honored;
 * any other is reported, since these sections were designed for their one ground.
 */
const FIXED_SURFACE: Record<string, string> = { statement: "ink", impactStats: "forest", mediaSplit: "ink", audienceColumns: "crimson" };
const checkFixedBg = (n: string, blockType: string, bg: string | undefined) => {
  if (!bg || SURFACES[bg] === FIXED_SURFACE[blockType]) return;
  skip(n, "bg", `"${bg}" asked, but ${blockType} always renders on ${FIXED_SURFACE[blockType]}`);
};

const args = process.argv.slice(2);
const flag = (name: string) => args.includes(`--${name}`);
const option = (name: string, fallback: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const valueArgs = new Set([option("site", ""), option("slug", "")]);
const specPath = path.resolve(args.find((a) => !a.startsWith("--") && !valueArgs.has(a)) ?? GFX_SPEC);
const site = option("site", "bcc");
const slug = option("slug", "home");
const dryRun = flag("dry-run");

const spec: Json = JSON.parse(readFileSync(specPath, "utf8"));
const skipped: string[] = [];
const skip = (block: string, field: string, why: string) => skipped.push(`${block}.${field}: ${why}`);

/** Image paths resolve against the spec's folder, then web/comps (photos/, logos/), as build_web.py does. */
const specDir = path.dirname(specPath);
const compsDir = specPath.includes(`${path.sep}web${path.sep}`)
  ? path.join(specPath.slice(0, specPath.lastIndexOf(`${path.sep}web${path.sep}`)), "web", "comps")
  : specDir;
const MEDIA_TOKEN = "\u0000media:";
/** Spec image path to its resolved file and the first alt text seen for it. */
const images = new Map<string, { file: string; alt: string; altIsFallback: boolean }>();

/**
 * Registers an image and returns a placeholder swapped for the media ID after upload. A remote URL or a
 * missing file is warned about and returns undefined, so that field is left empty and the run goes on.
 */
const image = (block: string, field: string, src: string | undefined, alt: string | undefined, fallbackAlt: string | undefined): string | undefined => {
  if (!src) return undefined;
  if (/^(https?:|data:)/.test(src)) {
    skip(block, field, `remote image ${src} not uploaded`);
    return undefined;
  }
  const file = [specDir, compsDir].map((root) => path.join(root, src)).find((f) => existsSync(f));
  if (!file) {
    skip(block, field, `file not found, field left empty: ${src}`);
    return undefined;
  }
  const known = images.get(src);
  if (!known || (known.altIsFallback && alt)) {
    const text = alt || fallbackAlt || path.basename(src, path.extname(src)).replace(/[-_]+/g, " ");
    images.set(src, { file, alt: text, altIsFallback: !alt });
    if (!alt) skip(block, field, `no alt in the spec for ${src}, used "${text}"`);
  }
  return MEDIA_TOKEN + src;
};
const compact = (o: Json): Json => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Each mapper takes one GFX block and returns the Payload block's fields. */
const MAPPERS: Record<string, (b: Json, n: string) => Json> = {
  hero: (b, n) => {
    const surface = SURFACES[b.bg ?? "cream"];
    if (b.bg && !HERO_SURFACES.has(surface)) skip(n, "bg", `"${b.bg}" is not a hero surface (paper, paper-warm, peach, lemon)`);
    skip(n, "form.placeholder, form.helper, cta", "required in Payload, absent from the comp");
    return {
      eyebrow: b.eyebrow,
      surface: HERO_SURFACES.has(surface) ? surface : "paper",
      headline: (b.lines ?? []).map((text: string, i: number) => ({ text, highlight: i === b.accent })),
      lede: b.text,
      image: image(n, "image", b.image, b.alt, (b.lines ?? []).join(" ")),
      form: b.form ? { label: b.form.label, submit: b.form.button } : undefined,
    };
  },
  statement: (b, n) => {
    checkFixedBg(n, "statement", b.bg);
    skip(n, "link", "absent from the comp");
    return { headline: b.headline, headlineHighlight: b.emphasis, label: b.label, body: b.text, image: image(n, "image", b.image, b.alt, b.headline) };
  },
  cardGrid: (b, n) => {
    skip(n, "items[].cta", "required in Payload, absent from the comp");
    const cards = (b.items ?? []).map((c: Json, i: number) => {
      // A card with no bg is cobalt, as build_web.py draws it.
      const surface = SURFACES[c.bg ?? "cobalt"];
      if (c.bg && !surface) skip(n, `items[${i}].bg`, `"${c.bg}" is not a Payload surface`);
      return compact({ label: c.label, title: [{ line: c.title }], text: c.text, href: c.url, surface, image: image(n, `items[${i}].image`, c.image, c.alt, c.title) });
    });
    return { headline: b.headline, lede: b.text, cards };
  },
  impactStats: (b, n) => {
    checkFixedBg(n, "impactStats", b.bg);
    skip(n, "quote.label", "required in Payload, absent from the comp");
    return {
      headline: b.headline,
      stats: (b.items ?? []).map((s: Json) => ({ value: s.big, text: s.text })),
      quote: b.quote ? { text: b.quote.text, attribution: b.quote.by } : undefined,
    };
  },
  mediaSplit: (b, n) => {
    checkFixedBg(n, "mediaSplit", b.bg);
    return {
      headline: b.headline,
      body: b.text,
      label: b.label,
      poster: image(n, "poster", b.image, b.alt, b.headline),
      play: b.button ? { label: b.button.text, href: b.button.url } : undefined,
    };
  },
  audienceColumns: (b, n) => {
    checkFixedBg(n, "audienceColumns", b.bg);
    return {
      headline: b.headline,
      columns: (b.items ?? []).map((c: Json, i: number) => ({
        image: image(n, `items[${i}].image`, c.image, c.alt, c.title),
        label: c.label,
        title: c.title,
        body: c.text,
        cta: c.button ? { label: c.button.text, href: c.button.url } : undefined,
      })),
    };
  },
  glance: (b, n) => {
    if (b.bg && b.bg !== "lemon") skip(n, "bg", "glance is always lemon on the site");
    return { label: "At a glance", items: (b.items ?? []).map((i: Json) => ({ label: i.k, value: i.v })) };
  },
  faq: (b) => ({
    headline: b.headline ?? "Questions.",
    items: (b.items ?? []).map((i: Json) => compact({ question: i.q, answer: i.a })),
  }),
  closingCta: (b, n) => {
    const surface = SURFACES[b.bg ?? "lemon"];
    if (b.bg && !surface) skip(n, "bg", `"${b.bg}" is not a Payload surface`);
    return {
      headline: b.headline,
      body: b.text,
      cta: b.button ? { label: b.button.text, href: b.button.url } : undefined,
      surface: surface ?? "lemon",
    };
  },
  richText: (b, n) => {
    const surface = SURFACES[b.bg ?? "cream"];
    if (b.bg && !surface) skip(n, "bg", `"${b.bg}" is not a Payload surface`);
    return {
      label: b.label,
      headline: b.headline,
      paragraphs: (b.paras ?? []).map((text: string) => ({ text })),
      surface: surface ?? "paper",
    };
  },
  threadBand: (b) => ({ colors: (b.colors ?? ["#FF9200", "#FFEF00"]).map((color: string) => ({ color })) }),
  logoWall: (b, n) => {
    skip(n, "ariaLabel", "required in Payload, absent from the comp");
    const logos = (b.items ?? []).flatMap((l: Json, i: number) => {
      const logo = image(n, `items[${i}].logo`, l.src, l.alt, undefined);
      return logo ? [{ logo }] : [];
    });
    return { label: b.label, logos };
  },
};

const layout: Json[] = [];
const gfxOnly: string[] = [];
for (const block of spec.blocks ?? []) {
  const blockType = MATCHED[block.type];
  if (!blockType) {
    gfxOnly.push(block.type);
    continue;
  }
  const n = `${blockType}#${layout.length}`;
  layout.push({ blockType, ...compact(MAPPERS[blockType](block, n)) });
}

/** Replaces every media placeholder in the layout with its ID (deep, in place). */
const swapMedia = (node: any, ids: Map<string, number | string>): void => {
  for (const [k, v] of Object.entries(node ?? {})) {
    if (typeof v === "string" && v.startsWith(MEDIA_TOKEN)) node[k] = ids.get(v.slice(MEDIA_TOKEN.length));
    else if (v && typeof v === "object") swapMedia(v, ids);
  }
};

const { getPayload } = await import("payload");
const { default: config } = await import("../payload.config");
let payload: Awaited<ReturnType<typeof getPayload>> | undefined;
try {
  payload = await getPayload({ config });
} catch (err) {
  if (!dryRun) throw err;
  console.warn(`Dry run could not reach the database, so reuse is not checked: ${(err as Error).message}`);
}

/** Media doc for a file already uploaded: the source tag first, then the same filename and filesize on the same brand. */
const findMedia = async (src: string, file: string) => {
  if (!payload) return undefined;
  const bySource = await payload.find({ collection: "media", where: { source: { equals: `gfx:${src}` } }, limit: 1, depth: 0 });
  if (bySource.docs[0]) return bySource.docs[0];
  const byName = await payload.find({
    collection: "media",
    where: {
      and: [
        { filename: { equals: path.basename(file) } },
        { filesize: { equals: statSync(file).size } },
        { brand: { equals: site } },
      ],
    },
    limit: 1,
    depth: 0,
  });
  return byName.docs[0];
};

const ids = new Map<string, number | string>();
const uploads: string[] = [];
const reused: string[] = [];
for (const [src, { file, alt }] of images) {
  const found = await findMedia(src, file);
  if (found) {
    ids.set(src, found.id);
    reused.push(src);
  } else {
    uploads.push(src);
    if (!dryRun && payload) {
      const doc = await payload.create({ collection: "media", data: { brand: site, source: `gfx:${src}`, alt, _status: "published" } as never, filePath: file });
      ids.set(src, doc.id);
    }
  }
}
const mediaReport = `Media: ${uploads.length} ${dryRun ? "would upload" : "uploaded"}, ${reused.length} reused (${images.size} unique files)` +
  `${uploads.length ? `\n  ${dryRun ? "would upload" : "uploaded"}: ${uploads.join(", ")}` : ""}${reused.length ? `\n  reused: ${reused.join(", ")}` : ""}`;

if (dryRun) {
  swapMedia(layout, ids);
  console.log(JSON.stringify({ site, slug, title: spec.title, layout }, null, 2));
  console.log(`\n${mediaReport}`);
  console.log(`Mapped ${layout.length} blocks: ${layout.map((b) => b.blockType).join(", ")}`);
  console.log(`GFX-only, skipped: ${gfxOnly.join(", ") || "none"}`);
  console.log(`Skipped fields (${skipped.length}):\n  ${skipped.join("\n  ")}`);
  process.exit(0);
}

swapMedia(layout, ids);
console.log(mediaReport);
const where = { site: { equals: site }, slug: { equals: slug } };
const existing = await payload!.find({ collection: "pages", where, limit: 1, draft: true });
// A draft save skips required-field validation, so blocks the comp only half fills still land.
const data = { title: spec.title, site, slug, layout, _status: "draft" as const } as never;
if (existing.docs[0]) await payload!.update({ collection: "pages", id: existing.docs[0].id, data, draft: true, locale: "en" });
else await payload!.create({ collection: "pages", data, draft: true, locale: "en" });
console.log(`Saved ${site}/${slug} as a draft: ${layout.map((b) => b.blockType).join(", ")} (GFX-only skipped: ${gfxOnly.join(", ") || "none"}; ${skipped.length} fields skipped)`);
process.exit(0);
