/**
 * The LXP's public events feed, read on the server for both sites. The LXP owns programs, dates and
 * sign-up; this site only shows what it returns and sends people to each item's register_url.
 *
 *   GET {LXP_BASE}/api/public/events?brand=bcc|bgc&when=upcoming|past&limit=
 *
 * One helper for every surface (the events page, the homepage "What's upcoming", the Field Ready
 * waitlist links). It never throws: a slow or broken feed gives the last good answer for the same
 * request, or an empty list. Relative imports only, so the node test runner can load it.
 */

export type Brand = "bcc" | "bgc";

/** One event as the feed returns it. Optional fields can be null or missing. */
export type LxpEvent = {
  slug: string;
  title: string;
  description: string;
  starts_at: string;
  ends_at: string | null;
  timezone: string;
  location: string | null;
  format: string | null;
  categories: string[];
  age_min: number | null;
  age_max: number | null;
  cover_image_url: string | null;
  organizer_name: string | null;
  seats_left: number | null;
  /** Slug of the program the event belongs to. */
  program: string | null;
  /** Absolute address on the brand's learn host: where every sign-up button goes. */
  register_url: string;
  /** True when only the day (or a range of days) is set, so the page shows the date and no time. */
  date_only: boolean;
  /** A button of the event's own: label and address (https or mailto). Each is independent: a label can come without an address. */
  cta_label: string | null;
  cta_url: string | null;
};

export type EventsWhen = "upcoming" | "past";

export type LxpResult = { events: LxpEvent[]; ok: boolean };

/**
 * The host registration, sign-in and the events calendar live on, per brand. wearebcc.org links to
 * https://learn.wearebcc.org by default. Override with LEARN_HOST_BCC (an https origin). The other
 * brand keeps its own fallback until its learn host is live.
 */
const LEARN_FALLBACK = "https://bccacademy.io";
const LEARN_DEFAULT_BCC = "https://learn.wearebcc.org";

/** An env value as a bare https origin, or undefined when it is blank or not https. */
const origin = (value: string | undefined) => {
  const trimmed = (value ?? "").trim().replace(/\/+$/, "");
  return /^https:\/\/[^/\s]+$/.test(trimmed) ? trimmed : undefined;
};

/** Read per call, not at import, so a changed env value is picked up without a code change. */
export const learnHost = (brand: Brand): string =>
  origin(brand === "bgc" ? process.env.LEARN_HOST_BGC : process.env.LEARN_HOST_BCC) ?? (brand === "bgc" ? LEARN_FALLBACK : LEARN_DEFAULT_BCC);

export const signInUrl = (brand: Brand) => `${learnHost(brand)}/login`;

/** The LXP's own sign-up page, landing the new member in the library. The header Sign up button on the bcc site goes here. */
export const signUpUrl = (brand: Brand) => `${learnHost(brand)}/signup?next=/library`;

/** The LXP's own events page. Every "Events" and "See the full calendar" link on the sites goes here. */
export const learnEventsUrl = (brand: Brand) => `${learnHost(brand)}/events`;

/** True for this site's own events page, with or without a locale: /events, /en/events, /es/events. */
export const isSiteEventsPath = (href: string) => /^\/(?:(?:en|es)\/)?events\/?$/.test(href);

/** The intended learn hosts. The feed and stored CMS links may still carry them before their DNS is live. */
const LEARN_HOST_RE = /^https:\/\/(?:learn\.weareb(?:cc|gc)\.org|bccacademy\.io)(?=[/?#]|$)/i;

/** An https link on a learn.* host or the bccacademy.io apex moved to learnHost(brand), path and query kept. Anything else is returned as is. */
export const rehostLearn = (href: string, brand: Brand) => href.replace(LEARN_HOST_RE, learnHost(brand));

/**
 * An href with the site's events page swapped for the LXP's, so the click lands there in one step. Only the bgc
 * site does this: bcc has its own events page, so its /events links stay. Stale learn.* hosts follow learnHost.
 */
export const learnHref = (href: string, brand: Brand) => (brand === "bgc" && isSiteEventsPath(href) ? learnEventsUrl(brand) : rehostLearn(href, brand));

const DEFAULT_BASE = "https://bccacademy.io";
const TIMEOUT_MS = 4000;
const REVALIDATE_SECONDS = 60;

/** Where the feed is read from. Until a brand's learn host is live this stays the apex. */
export const lxpBase = () => (process.env.LXP_BASE || DEFAULT_BASE).replace(/\/+$/, "");

/** The feed sends cover images as paths on its own host. Resolve them there, never against this site. */
export function coverUrl(value: string | null, base: string = lxpBase()): string | null {
  if (!value) return null;
  if (/^https:\/\//.test(value)) return value;
  if (value.startsWith("/") && !value.startsWith("//")) return `${base}${value}`;
  return null;
}

const text = (value: unknown): string | null => (typeof value === "string" && value.trim() ? value : null);
const num = (value: unknown): number | null => (typeof value === "number" && Number.isFinite(value) ? value : null);

/** An item with the fields the page cannot do without, or undefined. A register_url the feed left out is built from the slug. */
export function parseEvent(raw: unknown, brand: Brand): LxpEvent | undefined {
  if (!raw || typeof raw !== "object") return undefined;
  const item = raw as Record<string, unknown>;
  const slug = text(item.slug);
  const title = text(item.title);
  const startsAt = text(item.starts_at);
  if (!slug || !title || !startsAt || Number.isNaN(Date.parse(startsAt))) return undefined;
  return {
    slug,
    title,
    description: text(item.description) ?? "",
    starts_at: startsAt,
    ends_at: text(item.ends_at),
    timezone: text(item.timezone) ?? "America/New_York",
    location: text(item.location),
    format: text(item.format),
    categories: Array.isArray(item.categories) ? item.categories.filter((c): c is string => typeof c === "string") : [],
    age_min: num(item.age_min),
    age_max: num(item.age_max),
    cover_image_url: coverUrl(text(item.cover_image_url)),
    organizer_name: text(item.organizer_name),
    seats_left: num(item.seats_left),
    program: text(item.program),
    register_url: registerUrl(text(item.register_url), slug, brand),
    date_only: item.date_only === true,
    ...cta(item),
  };
}

/** The event's own button: the label and the address (https or mailto) each stand alone. */
function cta(item: Record<string, unknown>): { cta_label: string | null; cta_url: string | null } {
  const label = text(item.cta_label)?.trim() || null;
  const url = text(item.cta_url)?.trim() ?? null;
  return { cta_label: label, cta_url: url && /^(https:\/\/|mailto:)/i.test(url) ? url : null };
}

/** The feed's register_url when it is an https address, else the brand's learn host (see learnHost). */
function registerUrl(given: string | null, slug: string, brand: Brand): string {
  if (given && /^https:\/\//.test(given)) return rehostLearn(given, brand);
  return `${learnHost(brand)}/events/${encodeURIComponent(slug)}/register`;
}

/** Test records in the LXP ("zz-sample-..." slug or a "ZZ Sample" title) never show on the site. */
export const isTestEvent = (event: Pick<LxpEvent, "slug" | "title">) =>
  /^zz-sample/i.test(event.slug) || /^zz sample/i.test(event.title.trim());

/** Items of the response, tolerating a bare array or { events } / { items }. Undefined when it is neither. */
export function parsePayload(body: unknown, brand: Brand): LxpEvent[] | undefined {
  const list = Array.isArray(body)
    ? body
    : body && typeof body === "object"
      ? ((body as Record<string, unknown>).events ?? (body as Record<string, unknown>).items)
      : undefined;
  if (!Array.isArray(list)) return undefined;
  return list
    .map((item) => parseEvent(item, brand))
    .filter((event): event is LxpEvent => Boolean(event) && !isTestEvent(event as LxpEvent));
}

/** The last good answer per request, so a feed outage keeps the page as it was. */
const lastGood = new Map<string, LxpEvent[]>();

export type FetchOptions = { brand: Brand; when: EventsWhen; limit?: number; fetcher?: typeof fetch };

export async function fetchLxpEvents({ brand, when, limit = 50, fetcher = fetch }: FetchOptions): Promise<LxpResult> {
  const url = `${lxpBase()}/api/public/events?brand=${brand}&when=${when}&limit=${limit}`;
  try {
    const response = await fetcher(url, {
      headers: { accept: "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!response.ok) throw new Error(`LXP events feed answered ${response.status}`);
    const events = parsePayload(await response.json(), brand);
    if (!events) throw new Error("LXP events feed sent a payload with no events list");
    lastGood.set(url, events);
    return { events, ok: true };
  } catch (error) {
    console.warn(`LXP events feed unavailable (${url}); showing ${lastGood.has(url) ? "the last good copy" : "an empty list"}`, error);
    return { events: lastGood.get(url) ?? [], ok: false };
  }
}

/** Test hook: forget remembered answers. */
export const forgetLastGood = () => lastGood.clear();
