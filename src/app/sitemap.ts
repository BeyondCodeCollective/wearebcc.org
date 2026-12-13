import type { MetadataRoute } from "next";
import landing from "@/messages/en/landing.json";
import { newsPosts } from "@/v01/lib/cms";

const BASE = "https://www.wearebcc.org";
const LOCALES = ["en", "es"] as const;

// Indexable marketing surfaces only. Anything carrying robots noindex
// (platform, Spanish partners, rancho-cordova, theo-tech, links) stays
// out: listing a noindex URL in the sitemap just asks Google to crawl a page
// it is then told to drop. Gated pages and app surfaces stay out too.
const PAGES = [
  "",
  "/catalyst",
  "/donate",
  "/news",
  "/quiz",
  "/beyond-code-centers",
  "/beyond-the-game",
  "/code-along",
  "/privacy",
  "/terms",
];

// English /team redirects to /en/about#team (next.config.ts), so only the Spanish page is listed.
const SPANISH_ONLY_PAGES = ["/team"];

// v0.1 pages that exist, or are indexable, in English only. Spanish has no
// version of the first four, and Spanish /partners is still the gated preview.
const ENGLISH_ONLY_PAGES = ["/events", "/about", "/sign-up", "/partners", "/contact", "/beyond-the-music"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // The CMS's published posts, or the messages' when it has none. Drafts stay out.
  const posts = await newsPosts("en", landing.news?.items);
  const paths = [...PAGES, ...posts.map((p) => `/news/${p.slug}`)];

  const englishOnly = ENGLISH_ONLY_PAGES.map((path) => ({
    url: `${BASE}/en${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const spanishOnly = SPANISH_ONLY_PAGES.map((path) => ({
    url: `${BASE}/es${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const bothLocales = paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path.startsWith("/news") ? ("monthly" as const) : ("weekly" as const),
      priority: path === "" ? 1 : path === "/platform" ? 0.9 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          LOCALES.map((l) => [l, `${BASE}/${l}${path}`]),
        ),
      },
    })),
  );

  return [...bothLocales, ...spanishOnly, ...englishOnly];
}