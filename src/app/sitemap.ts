import type { MetadataRoute } from "next";
import landing from "@/messages/en/landing.json";
import { cookies, headers } from "next/headers";
import { SITE_COOKIE, siteFromHost } from "@/lib/site-host";
import { BGC_FALLBACK_PAGES, BGC_NOT_PAGES, BGC_URL } from "@/lib/bgc-seo";
import { newsPosts, publishedPageSlugs } from "@/v01/lib/cms";

const BASE = "https://www.wearebcc.org";
const LOCALES = ["en", "es"] as const;

// Indexable marketing surfaces only. Anything carrying robots noindex
// (platform, Spanish partners, rancho-cordova, theo-tech, links) stays
// out: listing a noindex URL in the sitemap just asks Google to crawl a page
// it is then told to drop. Gated pages and app surfaces stay out too.
const PAGES = [
  "",
  "/learn",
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

/** wearebgc.org's own sitemap: its published pages and news, and nothing of the bcc site. English only, no locale prefix. */
async function bgcSitemap(): Promise<MetadataRoute.Sitemap> {
  const [slugs, posts] = await Promise.all([publishedPageSlugs("bgc"), newsPosts("en", undefined, { site: "bgc" })]);
  const pages = (slugs ?? BGC_FALLBACK_PAGES).filter((slug) => !BGC_NOT_PAGES.has(slug));
  const paths = ["", ...[...new Set(pages)].sort().map((slug) => `/${slug}`), "/news", ...posts.map((post) => `/news/${post.slug}`)];
  return paths.map((path) => ({
    url: `${BGC_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: path.startsWith("/news") ? ("monthly" as const) : ("weekly" as const),
    priority: path === "" ? 1 : 0.7,
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("x-forwarded-host") ?? (await headers()).get("host");
  if (siteFromHost(host, (await cookies()).get(SITE_COOKIE)?.value) === "bgc") return bgcSitemap();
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