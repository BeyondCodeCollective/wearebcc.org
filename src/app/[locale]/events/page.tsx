import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SITE_URL } from "@/lib/seo";
import { EventsPage } from "@/v01/pages/Events";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { events } from "@/v01/content/events";
import { loadPage } from "@/v01/lib/cms";

export const metadata: Metadata = {
  title: "Events | Beyond Code Collective",
  // English only for now, so the canonical has no Spanish alternate.
  alternates: { canonical: `${SITE_URL}/en/events` },
};

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: Events is the CMS page with slug events, in block order. It is served in Spanish
  // once its Spanish version is published. With no database, English falls back to
  // src/v01/content/events.ts and Spanish has no version.
  const page = await loadPage("events", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale !== "en") notFound();

  return <EventsPage content={events} />;
}
