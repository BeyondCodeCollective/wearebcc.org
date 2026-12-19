import type { LxpEvent } from "../../lib/lxp-events";
import type { FlyerTone, SessionEvent } from "../content/events.types";
import type { EventTag } from "../content/types";
import { dayLabel } from "./time";

/**
 * The Events page's sessions with the LXP feed laid over them. The LXP owns what is bookable and where
 * each "Save my free seat" goes, so a feed event that matches a session of the file content (same title
 * and same day) keeps the file's words, photo and flyer and takes the feed's start time and register_url.
 * A feed event with no match becomes a new session. Sessions the feed does not mention stay as they are
 * (the waitlist, LinkedIn streams). With no feed answer the file content stands alone.
 */

const TONES: FlyerTone[] = ["green", "cobalt", "lemon", "crimson", "peach"];
const TILTS = [1.5, -1.5, 2, -1.5, 1.5];

/** Event copy from the feed ends with "When: ... Where: ... Free. Save your seat ..." boilerplate: keep the sentence before it. */
export function feedBlurb(description: string): string {
  const cut = description.search(/\s(?:When|Where|Agenda):/);
  return (cut > 0 ? description.slice(0, cut) : description).trim();
}

const dayKey = (iso: string, zone: string) => new Intl.DateTimeFormat("en-CA", { timeZone: zone }).format(new Date(iso));
const norm = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** "12:00 PM ET" or "6:00-7:30 PM ET", in the event's own time zone. */
function timeTag(event: LxpEvent): string {
  const fmt = (iso: string, withMeridiem: boolean) =>
    new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: event.timezone })
      .format(new Date(iso))
      .replace(/\s?(AM|PM)$/, withMeridiem ? " $1" : "");
  const zone = new Intl.DateTimeFormat("en-US", { timeZoneName: "short", timeZone: event.timezone })
    .formatToParts(new Date(event.starts_at))
    .find((part) => part.type === "timeZoneName")?.value;
  const range = event.ends_at ? `${fmt(event.starts_at, false)}-${fmt(event.ends_at, true)}` : fmt(event.starts_at, true);
  return `${range}${zone ? ` ${zone.replace(/^(E|C|M|P)[SD]T$/, "$1T")}` : ""}`;
}

function newSession(event: LxpEvent, index: number): SessionEvent {
  const format = (event.format ?? "").toLowerCase();
  const tags: EventTag[] = format.includes("person") ? ["in-person"] : format ? ["virtual"] : [];
  const blurb = feedBlurb(event.description);
  return {
    id: `lxp-${event.slug}`,
    title: event.title,
    description: blurb,
    startsAt: event.starts_at,
    timeZone: event.timezone,
    tags,
    meta: [...tags.map((tag) => (tag === "virtual" ? "[Virtual]" : "[In person]")), `[${timeTag(event)}]`],
    image: event.cover_image_url ? { src: event.cover_image_url, alt: "", position: "center 25%" } : undefined,
    signup: { label: "Save my free seat", href: event.register_url },
    flyer: { tone: TONES[index % TONES.length], tilt: TILTS[index % TILTS.length], text: blurb },
  };
}

export function withFeedSessions(sessions: SessionEvent[], feed: LxpEvent[]): SessionEvent[] {
  if (feed.length === 0) return sessions;
  const taken = new Set<string>();
  const merged = sessions.map((session) => {
    const hit = feed.find(
      (event) =>
        !taken.has(event.slug) &&
        norm(event.title) === norm(session.title) &&
        dayKey(event.starts_at, event.timezone) === dayKey(session.startsAt, session.timeZone),
    );
    if (!hit) return session;
    taken.add(hit.slug);
    return { ...session, startsAt: hit.starts_at, timeTbd: false, hideAfter: undefined, signup: { ...session.signup, href: hit.register_url } };
  });
  const extra = feed.filter((event) => !taken.has(event.slug)).map((event, index) => newSession(event, merged.length + index));
  // Real start order. A month-only session ("Starts Jan") carries the first of its month as startsAt, so it
  // sorts at the start of that month and ahead of Jan 12. dateLabel only changes how the date is shown.
  const rank = (session: SessionEvent) => Date.parse(session.startsAt);
  return [...merged, ...extra].sort((a, b) => rank(a) - rank(b));
}
