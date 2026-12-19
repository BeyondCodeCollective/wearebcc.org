import { fetchLxpEvents, learnHost, type LxpEvent } from "@/lib/lxp-events";
import { feedBlurb } from "./feedSessions";

/**
 * Everything upcoming in the LXP feed, in the feed's order. The feed is the only source for Live: the
 * file content of the old Events page plays no part, so nothing is listed twice.
 */
export async function upcomingFeedEvents(): Promise<LxpEvent[]> {
  const feed = await fetchLxpEvents({ brand: "bcc", when: "upcoming", limit: 50 });
  const now = Date.now();
  return feed.events.filter((event) => Date.parse(event.ends_at ?? event.starts_at) > now);
}

export type LearnSession = {
  id: string;
  title: string;
  /** True when the feed gives dates only: the card shows the range and no time. */
  dateOnly: boolean;
  /** "Tue" and "Jan 12", already in the visitor's language. */
  day: { eyebrow: string; value: string };
  /** "Tue · 6:00 PM EST · Online". */
  when: string;
  blurb: string;
  /** The title's link: the event's details page on the learn site. */
  detailHref: string;
  /** The button: the event's own cta_url and cta_label when it has them, else sign-up. */
  href: string;
  cta: string;
  /** The session's cover photo from the feed, or a Beyond Code room when it has none. */
  image: string;
};

const FORMAT = { en: { virtual: "Online", person: "In person" }, es: { virtual: "En línea", person: "En persona" } } as const;
const SEE_LOCALE = { en: "en-US", es: "es-419" } as const;
/** The feed writes button labels in English only. */
const CTA_ES: Record<string, string> = { "Join the waitlist": "Unirme a la lista de espera", "Express interest": "Mostrar interés" };
const DAY_MS = 24 * 60 * 60 * 1000;

/** The day an instant falls on in `zone`, as a UTC-midnight stamp for counting days. */
const dayStamp = (iso: string, zone: string) => {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(new Date(iso)).split("-").map(Number);
  return Date.UTC(y, m - 1, d);
};

const spanDays = (event: LxpEvent) => (event.ends_at ? (dayStamp(event.ends_at, event.timezone) - dayStamp(event.starts_at, event.timezone)) / DAY_MS : 0);

/** "Week of Jan 18" for a span of up to a week, "Jan 1 to Feb 1" for a longer one, "Jan 18" for a single day. */
function rangeLabel(event: LxpEvent, lang: "en" | "es"): string {
  const fmt = (iso: string) => new Intl.DateTimeFormat(SEE_LOCALE[lang], { month: "short", day: "numeric", timeZone: event.timezone }).format(new Date(iso)).replace(/\./g, "");
  const first = fmt(event.starts_at);
  if (!event.ends_at) return first;
  const days = spanDays(event);
  if (days <= 1) return first;
  if (days <= 7) return lang === "es" ? `Semana del ${first}` : `Week of ${first}`;
  return lang === "es" ? `${first} al ${fmt(event.ends_at)}` : `${first} to ${fmt(event.ends_at)}`;
}

/** A feed event as the page shows it, with the day and time written in `lang`. */
export function toLearnSession(event: LxpEvent, lang: "en" | "es"): LearnSession {
  const start = new Date(event.starts_at);
  const locale = SEE_LOCALE[lang];
  const eyebrow = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: event.timezone }).format(start).replace(/\.$/, "");
  const value = new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: event.timezone }).format(start);
  // Dates only: a week reads "Week of", a longer run reads "From", and no weekday or time is shown.
  const days = event.date_only ? spanDays(event) : 0;
  const lead = days > 7 ? (lang === "es" ? "Desde" : "From") : days > 1 ? (lang === "es" ? "Semana del" : "Week of") : eyebrow;
  const day = { eyebrow: lead, value };
  const format = (event.format ?? "").toLowerCase();
  const place = format.includes("person") ? FORMAT[lang].person : format ? FORMAT[lang].virtual : undefined;
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: event.timezone, timeZoneName: "short" }).format(start);
  const when = event.date_only ? [rangeLabel(event, lang), place] : [eyebrow, time, place];
  const own = event.cta_url && event.cta_label;
  return {
    id: event.slug,
    title: event.title,
    day,
    dateOnly: event.date_only,
    when: when.filter(Boolean).join(" · "),
    blurb: feedBlurb(event.description),
    detailHref: `${learnHost("bcc")}/events/${encodeURIComponent(event.slug)}`,
    href: own ? event.cta_url! : event.register_url,
    cta: own ? (lang === "es" ? CTA_ES[event.cta_label!] ?? event.cta_label! : event.cta_label!) : lang === "es" ? "Reservar mi lugar gratis" : "Save my free seat",
    image: event.cover_image_url ?? "/images/community/community-02.jpg",
  };
}
