import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageAlternates } from "@/lib/seo";
import { LOCALES, type Locale } from "@/payload/sites";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { loadPage } from "@/v01/lib/cms";
import { forLang, translate, withLanguages } from "@/v01/i18n/localize";

type Props = { params: Promise<{ locale: string; slug: string[] }> };

/**
 * Any page made in the CMS, by this site and its slug: /en/<slug> and, once the page
 * has Spanish, /es/<slug>. Routes with their own folder under [locale] take precedence.
 */
async function load(params: Props["params"]) {
  const { locale, slug } = await params;
  const path = slug.join("/");
  // Home is served at /en and /es by the page beside this folder.
  if (path === "home" || !LOCALES.includes(locale as Locale)) return undefined;
  const own = await loadPage(path, locale as Locale);
  if (typeof own === "object") return { page: withLanguages(own, locale as Locale, `/${path}`), locale, path, translated: false };
  // A page with no Spanish copy yet is served in Spanish from its English blocks, translated.
  if (locale === "es") {
    const english = await loadPage(path, "en");
    if (typeof english === "object") return { page: forLang(english, "es", `/${path}`), locale, path, translated: true };
  }
  return undefined;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const loaded = await load(params);
  if (!loaded) return {};
  const { page, locale, path, translated } = loaded;
  const alternates = pageAlternates(locale, `/${path}`);
  return {
    title: `${translated ? translate(page.title) : page.title} | Beyond Code Collective`,
    description: translated && page.description ? translate(page.description) : page.description,
    alternates: page.locales.length > 1 || translated ? alternates : { canonical: alternates.canonical },
  };
}

export default async function Page({ params }: Props) {
  const loaded = await load(params);
  if (!loaded) notFound();
  return <BlocksPage content={loaded.page} />;
}
