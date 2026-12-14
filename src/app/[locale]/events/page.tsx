import type { Metadata } from "next";
import { fetchLxpEvents } from "@/lib/lxp-events";
import { EventsPage } from "@/v01/pages/Events";
import { events } from "@/v01/content/events";
import { withFeedSessions } from "@/v01/lib/feedSessions";
import { loadPage } from "@/v01/lib/cms";
import { forLang, langOf, metaFor } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(langOf(locale), "/events", "Events | Beyond Code Collective");
}

/**
 * Events, on this site. The design's content is src/v01/content/events.ts; the LXP feed (bcc brand only)
 * decides which upcoming sessions are bookable and where each "Save my free seat" goes. The header and
 * footer are the site's own, from the CMS when it has them.
 */
export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);
  const [feed, own] = await Promise.all([fetchLxpEvents({ brand: "bcc", when: "upcoming", limit: 50 }), loadPage("events", lang)]);
  const content = forLang({ ...events, sessions: withFeedSessions(events.sessions, feed.events) }, lang, "/events");
  const chrome = typeof own === "object" ? { header: own.header, footer: own.footer } : {};
  return <EventsPage content={{ ...content, ...chrome }} />;
}
