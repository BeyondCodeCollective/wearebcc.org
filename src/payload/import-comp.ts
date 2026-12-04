/**
 * Imports a GFX1000 home comp spec (bcc/web/specs/home/spec_A.json) into Payload as a DRAFT
 * of a Pages document, so the published version is untouched until someone publishes in the admin.
 * Every GFX block type has a Payload block (see MATCHED); an unknown type is skipped and listed. Photos and logos are not
 * uploaded yet: image fields are dropped and listed, and so is any field the Payload block has no
 * place for. English only.
 * Run: npx payload run src/payload/import-comp.ts -- [spec.json] [--site bcc] [--slug home] [--dry-run]
 * Safe to re-run: it updates the draft in place.
 */
import { readFileSync } from "fs";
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
const SURFACES: Record<string, string> = { cream: "paper", black: "ink", forest: "forest", crimson: "crimson", lemon: "lemon", cobalt: "cobalt", navy: "navy" };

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
const compact = (o: Json): Json => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined));

/** Each mapper takes one GFX block and returns the Payload block's fields. */
const MAPPERS: Record<string, (b: Json, n: string) => Json> = {
  hero: (b, n) => {
    skip(n, "eyebrow", "no field on hero");
    skip(n, "image/alt/bg", "image fields dropped; bg has no field");
    skip(n, "form.placeholder, form.helper, cta", "required in Payload, absent from the comp");
    return {
      headline: (b.lines ?? []).map((text: string, i: number) => ({ text, highlight: i === b.accent })),
      lede: b.text,
      form: b.form ? { label: b.form.label, submit: b.form.button } : undefined,
    };
  },
  statement: (b, n) => {
    skip(n, "bg", "no field on statement");
    skip(n, "link, image", "link absent from the comp; image dropped");
    return { headline: b.headline, headlineHighlight: b.emphasis, label: b.label, body: b.text };
  },
  cardGrid: (b, n) => {
    skip(n, "items[].image/alt", "image fields dropped");
    skip(n, "items[].label, items[].text", "no field on a card");
    skip(n, "items[].cta", "required in Payload, absent from the comp");
    const cards = (b.items ?? []).map((c: Json, i: number) => {
      const surface = c.bg ? SURFACES[c.bg] : undefined;
      if (c.bg && !surface) skip(n, `items[${i}].bg`, `"${c.bg}" is not a Payload surface`);
      return compact({ title: [{ line: c.title }], href: c.url, surface });
    });
    return { headline: b.headline, lede: b.text, cards };
  },
  impactStats: (b, n) => {
    skip(n, "bg", "no field on impactStats");
    skip(n, "quote.label", "required in Payload, absent from the comp");
    return {
      headline: b.headline,
      stats: (b.items ?? []).map((s: Json) => ({ value: s.big, text: s.text })),
      quote: b.quote ? { text: b.quote.text, attribution: b.quote.by } : undefined,
    };
  },
  mediaSplit: (b, n) => {
    skip(n, "image/alt/bg", "poster image dropped; bg has no field");
    return {
      headline: b.headline,
      body: b.text,
      label: b.label,
      play: b.button ? { label: b.button.text, href: b.button.url } : undefined,
    };
  },
  audienceColumns: (b, n) => {
    skip(n, "bg", "no field on audienceColumns");
    skip(n, "items[].image/alt", "image fields dropped");
    return {
      headline: b.headline,
      columns: (b.items ?? []).map((c: Json) => ({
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
    skip(n, "items[]", `${(b.items ?? []).length} logos dropped, the field is an upload`);
    skip(n, "ariaLabel", "required in Payload, absent from the comp");
    return { label: b.label, logos: [] };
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

if (dryRun) {
  console.log(JSON.stringify({ site, slug, title: spec.title, layout }, null, 2));
  console.log(`\nMapped ${layout.length} blocks: ${layout.map((b) => b.blockType).join(", ")}`);
  console.log(`GFX-only, skipped: ${gfxOnly.join(", ") || "none"}`);
  console.log(`Skipped fields (${skipped.length}):\n  ${skipped.join("\n  ")}`);
  process.exit(0);
}

const { getPayload } = await import("payload");
const { default: config } = await import("../payload.config");
const payload = await getPayload({ config });

const where = { site: { equals: site }, slug: { equals: slug } };
const existing = await payload.find({ collection: "pages", where, limit: 1, draft: true });
// A draft save skips required-field validation, so blocks the comp only half fills still land.
const data = { title: spec.title, site, slug, layout, _status: "draft" as const } as never;
if (existing.docs[0]) await payload.update({ collection: "pages", id: existing.docs[0].id, data, draft: true, locale: "en" });
else await payload.create({ collection: "pages", data, draft: true, locale: "en" });
console.log(`Saved ${site}/${slug} as a draft: ${layout.map((b) => b.blockType).join(", ")} (GFX-only skipped: ${gfxOnly.join(", ") || "none"}; ${skipped.length} fields skipped)`);
process.exit(0);
