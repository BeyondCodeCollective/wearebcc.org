import type { Metadata } from "next";

/** The public address of wearebgc.org. The live site lists www in its sitemap, so canonical and Open Graph use it too. */
export const BGC_URL = "https://www.wearebgc.org";

export const BGC_NAME = "Black Girls Code";

/**
 * The pages the live wearebgc.org sitemap lists that this site serves as pages, used when the CMS
 * cannot be reached. /ai-hive and /culture-coded are left out on purpose: they redirect to the home page
 * (see the bgc page route), and /merch is a hop to the shop (middleware). Home is "/" and news is listed apart.
 */
export const BGC_FALLBACK_PAGES = [
  "about-us",
  "about-us/faqs",
  "careers",
  "code-along",
  "code-clubs",
  "college-careers",
  "connect-with-us",
  "financials",
  "get-involved",
  "give",
  "map",
  "privacy-policy",
  "programs",
  "summer-camp",
  "team",
  "terms-of-use",
  "the-forge",
  "volunteer",
];

/** Slugs that are not served as a page of their own on the bgc host, whatever the CMS holds. */
export const BGC_NOT_PAGES = new Set(["home", "news", "ai-hive", "culture-coded", "merch"]);

/** Canonical and Open Graph for a bgc page. `path` has a leading slash, or is empty for the home page. */
export function bgcMeta(path: string, title: string, description?: string | null): Pick<Metadata, "alternates" | "openGraph"> {
  const url = `${BGC_URL}${path || "/"}`;
  return {
    alternates: { canonical: path ? `${BGC_URL}${path}` : BGC_URL },
    openGraph: { title, description: description ?? undefined, url, siteName: BGC_NAME, type: "website" },
  };
}
