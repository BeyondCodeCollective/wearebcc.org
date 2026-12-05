import type { Metadata } from "next";
import { EventsPage } from "@/v01/pages/Events";
import { events } from "@/v01/content/events";
import { cmsPage, forLang, langOf, metaFor } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(langOf(locale), "/events", "Events | Beyond Code Collective");
}

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: Events is the CMS page with slug events, in block order. Spanish is its blocks
  // translated (see cmsPage). With no database it is src/v01/content/events.ts.
  return (await cmsPage("events", lang)) ?? <EventsPage content={forLang(events, lang, "/events")} />;
}
