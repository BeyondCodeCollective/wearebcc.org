import type { Metadata } from "next";
import { AboutPage } from "@/v01/pages/About";
import { about } from "@/v01/content/about";
import { cmsPage, forLang, langOf, metaFor } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(langOf(locale), "/about", "About | Beyond Code Collective");
}

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: About is the CMS page with slug about, in block order. English only in the CMS, Spanish
  // is those blocks translated (see cmsPage). With no database it is src/v01/content/about.ts.
  return (await cmsPage("about", lang)) ?? <AboutPage content={forLang(about, lang, "/about")} />;
}
