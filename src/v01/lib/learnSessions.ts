import { fetchLxpEvents } from "@/lib/lxp-events";
import { events } from "../content/events";
import type { SessionEvent } from "../content/events.types";
import { withFeedSessions } from "./feedSessions";
import { dayLabel, isUpcoming } from "./time";

/**
 * The next live sessions for the Learn menu and page: the Events page's own sessions with the LXP feed
 * laid over them, the same source the Events page reads, so the two never disagree. Anything that has
 * started, is hidden or has only a month ("Starts Jan") is left out: the menu shows dated sessions only.
 */
export async function upcomingSessions(limit = 2): Promise<SessionEvent[]> {
  const feed = await fetchLxpEvents({ brand: "bcc", when: "upcoming", limit: 50 });
  const now = Date.now();
  return withFeedSessions(events.sessions, feed.events)
    .filter((session) => !session.hidden && !session.timeTbd && !session.dateLabel && isUpcoming(session, now))
    .slice(0, limit);
}

export type LearnSession = {
  id: string;
  title: string;
  /** "Tue" and "Jan 12", already in the visitor's language. */
  day: { eyebrow: string; value: string };
  /** "Tue · 6:00 PM EST · Online". */
  when: string;
  blurb: string;
  href: string;
  cta: string;
  /** The session's cover photo from the feed, or a Beyond Code room when it has none. */
  image: string;
};

const FORMAT = { en: { virtual: "Online", person: "In person" }, es: { virtual: "En línea", person: "En persona" } } as const;

/** A session as the menu and the page show it, with the day and time written in `lang`. */
export function toLearnSession(session: SessionEvent, lang: "en" | "es"): LearnSession {
  const start = new Date(session.startsAt);
  const time = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: session.timeZone, timeZoneName: "short" }).format(start);
  const format = session.tags.includes("virtual") ? FORMAT[lang].virtual : session.tags.includes("in-person") ? FORMAT[lang].person : undefined;
  const day = dayLabel(session, lang);
  return {
    id: session.id,
    title: session.title,
    day,
    when: [day.eyebrow, time, format].filter(Boolean).join(" · "),
    blurb: session.description,
    href: session.signup.href,
    cta: session.signup.label,
    image: session.image?.src ?? "/images/community/community-02.jpg",
  };
}
