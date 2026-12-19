import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { BlocksPage } from "../pages/BlocksPage";
import { loadPage } from "../lib/cms";
import { withProgramWaitlist } from "../lib/waitlist";
import { forLang, localize, translate, withLanguages, type Lang } from "./localize";

/** The language of a [locale] route: anything that is not Spanish is English. */
export const langOf = (locale: string): Lang => (locale === "es" ? "es" : "en");

/**
 * The CMS page with this slug in the visitor's language, as the page to render.
 * A page with Spanish copy in the CMS is served as it is. One that is English only is served
 * as its English blocks with the fixed copy translated (src/v01/i18n/es.json), so Spanish gets
 * the same sections as English until the CMS holds Spanish. Undefined when there is no database
 * or no such page: the route then falls back to its file content.
 */
export async function cmsPage(slug: string, lang: Lang) {
  const path = slug === "home" ? "" : `/${slug}`;
  const own = await loadPage(slug, lang);
  if (typeof own === "object") return <BlocksPage content={withLanguages(withProgramWaitlist(own, slug, lang), lang, path)} />;
  if (lang === "es") {
    const english = await loadPage(slug, "en");
    if (typeof english === "object") return <BlocksPage content={forLang(withProgramWaitlist(english, slug, "en"), "es", path)} />;
  }
  return undefined;
}

/** Title, description and the canonical with both language alternates, for a page that exists in both. */
export function metaFor(lang: Lang, path: string, title: string, description?: string): Metadata {
  return {
    title: lang === "es" ? translate(title) : title,
    ...(description ? { description: lang === "es" ? translate(description) : description } : {}),
    alternates: pageAlternates(lang, path),
  };
}

export { forLang, localize };
