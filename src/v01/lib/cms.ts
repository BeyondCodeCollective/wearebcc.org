import config from "@payload-config";
import { getPayload } from "payload";
import type { HeroBlock, ImpactStatsBlock, Media } from "@/payload-types";
import type { HeroContent, HomeContent, ImageRef, ImpactContent } from "../content/types";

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

/**
 * Home with every block Payload holds swapped in. Sections Payload does not model yet,
 * and the whole page when the database is unset or down, come from src/v01/content/home.ts.
 */
export async function getHomeContent(fallback: HomeContent): Promise<HomeContent> {
  if (!process.env.DATABASE_URI && !process.env.PAYLOAD_DATABASE_URL) return fallback;
  try {
    const payload = await getPayload({ config });
    const { docs } = await payload.find({
      collection: "pages",
      where: { slug: { equals: "home" } },
      depth: 1,
      limit: 1,
    });
    let content = fallback;
    for (const block of docs[0]?.layout ?? []) {
      if (block.blockType === "hero") content = { ...content, hero: heroFromCms(block, fallback.hero) };
      if (block.blockType === "impactStats") content = { ...content, impact: impactFromCms(block) };
    }
    return content;
  } catch (error) {
    console.warn("Payload unavailable, Home falls back to src/v01/content/home.ts", error);
    return fallback;
  }
}
