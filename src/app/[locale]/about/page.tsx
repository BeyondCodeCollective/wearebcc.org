import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { AboutPage } from "@/v01/pages/About";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { about } from "@/v01/content/about";
import { loadPage } from "@/v01/lib/cms";

export const metadata: Metadata = {
  title: "About | Beyond Code Collective",
  // English only for now, so the canonical has no Spanish alternate.
  alternates: { canonical: `${SITE_URL}/en/about` },
};

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: About is the CMS page with slug about, in block order. It is served in Spanish
  // once its Spanish version is published. With no database, English falls back to
  // src/v01/content/about.ts and Spanish has no version.
  const page = await loadPage("about", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale !== "en") notFound();

  return <AboutPage content={about} />;
}
