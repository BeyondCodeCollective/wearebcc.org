/**
 * Loads Home's hero and impact copy from src/v01/content/home.ts into Payload.
 * Run: npx payload run src/payload/seed.ts. Safe to re-run: it updates in place.
 */
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";
import { home } from "../v01/content/home";
import type { ImageRef } from "../v01/content/types";

const payload = await getPayload({ config });
const PUBLIC = path.resolve(process.cwd(), "public");

async function media(ref?: ImageRef) {
  if (!ref) return null;
  const filename = path.basename(ref.src);
  const found = await payload.find({ collection: "media", where: { filename: { equals: filename } }, limit: 1 });
  if (found.docs[0]) return found.docs[0].id;
  const created = await payload.create({
    collection: "media",
    data: { alt: ref.alt },
    filePath: path.join(PUBLIC, ref.src),
  });
  return created.id;
}

const { hero, impact } = home;
const layout = [
  {
    blockType: "hero" as const,
    headline: hero.headline.map((line) => ({ text: line.text, highlight: Boolean(line.highlight) })),
    lede: hero.lede,
    form: { label: hero.form.label, placeholder: hero.form.placeholder, submit: hero.form.submit, helper: hero.form.helper },
    cta: { label: hero.cta.label, href: hero.cta.href },
    image: await media(hero.image),
    imagePosition: hero.image?.position,
  },
  {
    blockType: "impactStats" as const,
    headline: impact.headline,
    stats: impact.stats,
    quote: {
      label: impact.quote.label,
      text: impact.quote.text,
      attribution: impact.quote.attribution,
      link: { label: impact.quote.link.label, href: impact.quote.link.href },
      image: await media(impact.quote.image),
      imagePosition: impact.quote.image?.position,
    },
  },
];

const existing = await payload.find({ collection: "pages", where: { slug: { equals: "home" } }, limit: 1 });
const data = { title: "Home", slug: "home", layout, _status: "published" as const };
if (existing.docs[0]) await payload.update({ collection: "pages", id: existing.docs[0].id, data });
else await payload.create({ collection: "pages", data });
console.log("Seeded Home: hero and impactStats");
process.exit(0);
