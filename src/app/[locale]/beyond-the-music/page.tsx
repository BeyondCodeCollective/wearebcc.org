import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { SimplePage } from "@/v01/pages/Simple";
import { beyondTheMusic } from "@/v01/content/beyondTheMusic";
import { loadPage } from "@/v01/lib/cms";

export const metadata: Metadata = {
  title: "Beyond the Music | Beyond Code Collective",
  description: "AI education for artists, creatives and executives in entertainment, with Jerry Clark as Expert in Residence.",
  // English only for now, so the canonical has no Spanish alternate.
  alternates: { canonical: `${SITE_URL}/en/beyond-the-music` },
};

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: Beyond the Music is the CMS page with slug beyond-the-music, in block order. It is served
  // in Spanish once its Spanish version is published. With no database, English falls back to
  // src/v01/content/beyondTheMusic.ts and Spanish readers go to the closest Spanish page.
  const page = await loadPage("beyond-the-music", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale !== "en") redirect("/es/news");

  return <SimplePage content={beyondTheMusic} />;
}
