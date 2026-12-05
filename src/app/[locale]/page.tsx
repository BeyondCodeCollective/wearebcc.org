import type { Metadata } from "next";
import { pageAlternates } from "@/lib/seo";
import { Home as HomeV01 } from "@/v01/pages/Home";
import { home as homeV01 } from "@/v01/content/home";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: pageAlternates(locale, "") };
}

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const lang = langOf((await params).locale);

  // v0.1: Home is the CMS page with slug home, in block order. Spanish is those blocks
  // translated (see cmsPage). With no database it is src/v01/content/home.ts.
  return (await cmsPage("home", lang)) ?? <HomeV01 content={forLang(homeV01, lang, "")} />;
}
