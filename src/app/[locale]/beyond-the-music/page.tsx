import type { Metadata } from "next";
import { SimplePage } from "@/v01/pages/Simple";
import { beyondTheMusic } from "@/v01/content/beyondTheMusic";
import { cmsPage, forLang, langOf, metaFor } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(
    langOf(locale),
    "/beyond-the-music",
    "Beyond the Music | Beyond Code Collective",
    "AI education for artists, creatives and executives in entertainment, with Jerry Clark as Expert in Residence.",
  );
}

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: Beyond the Music is the CMS page with slug beyond-the-music, in block order. Spanish is
  // those blocks translated. With no database it is src/v01/content/beyondTheMusic.ts.
  return (await cmsPage("beyond-the-music", lang)) ?? <SimplePage content={forLang(beyondTheMusic, lang, "/beyond-the-music")} />;
}
