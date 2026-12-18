import es from "./es.json";
import { dayLabel } from "../lib/time";

/**
 * Spanish for the v0.1 pages. The English copy (from the CMS or from src/v01/content) is the
 * source: every fixed string is looked up here by its exact English text, so Spanish pages
 * render through the same components, sections and CMS blocks as English and cannot drift in
 * layout. A string with no entry stays English.
 *
 * Facts (dates, prices, names, legal lines, links to other sites) are never in the dictionary
 * unless they are words that need translating, and no value is invented here.
 */

export type Lang = "en" | "es";

const dictionary = es as Record<string, string>;

const MONTHS: Record<string, string> = { Jan: "ene", Feb: "feb", Mar: "mar", Apr: "abr", May: "may", Jun: "jun", Jul: "jul", Aug: "ago", Sep: "sep", Oct: "oct", Nov: "nov", Dec: "dic" };
const WEEKDAYS: Record<string, string> = { Mon: "lun", Tue: "mar", Wed: "mié", Thu: "jue", Fri: "vie", Sat: "sáb", Sun: "dom" };

/** Strings built at runtime from a name or a number, so a fixed entry cannot hold them. */
const patterns: [RegExp, (match: RegExpMatchArray) => string][] = [
  [/^(.+) on LinkedIn$/, (m) => `${m[1]} en LinkedIn`],
  [/^Contact (.+)$/, (m) => `Contactar a ${m[1]}`],
  [/^(\d+) min read$/, (m) => `${m[1]} min de lectura`],
  [/^Play video · (.+)$/, (m) => `Reproducir video · ${m[1]}`],
  [/^Play video: (.+)$/, (m) => `Reproducir video: ${m[1]}`],
  [/^Episode (\d+) still$/, (m) => `Imagen del episodio ${m[1]}`],
  [/^(.+) \| Beyond Code Collective$/, (m) => `${translate(m[1])} | Beyond Code Collective`],
  [/^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([A-Z][a-z]{2}) (\d{1,2})$/, (m) => `${WEEKDAYS[m[1]]}, ${m[3]} ${MONTHS[m[2]]}`],
  [/^([A-Z][a-z]{2}) (\d{1,2}), (\d{4})$/, (m) => `${m[2]} ${MONTHS[m[1]]} ${m[3]}`],
  [/^attend the (.+) on ([A-Z][a-z]{2}) (\d{1,2})$/, (m) => `asistir a ${translate(m[1])} el ${m[3]} ${MONTHS[m[2]]}`],
  [/^Read (.+)’s story$/, (m) => `Lee la historia de ${m[1]}`],
  [/^Watch (.+)’s story$/, (m) => `Mira la historia de ${m[1]}`],
];

/** One string in Spanish, keeping the spaces around it, or as it came when there is no entry. */
export function translate(text: string): string {
  const core = text.trim();
  if (!core) return text;
  const hit = dictionary[core] ?? dictionary[core.replace(/'/g, "’")] ?? patterns.reduce<string | undefined>((found, [pattern, build]) => {
    if (found !== undefined) return found;
    const match = core.match(pattern);
    return match ? build(match) : undefined;
  }, undefined);
  if (hit === undefined) return text;
  const start = text.length - text.trimStart().length;
  const end = text.length - text.trimEnd().length;
  return text.slice(0, start) + hit + (end ? text.slice(text.length - end) : "");
}

const EN_PATH = /^\/en(?=$|[/#?])/;

/** A site link in the Spanish site. Other sites, anchors and files are left alone. */
export function hrefFor(href: string, lang: Lang): string {
  return lang === "es" ? href.replace(EN_PATH, "/es") : href;
}

/** Weekday and date for a session row in Spanish: { eyebrow: "mié", value: "2 dic" }. */
function spanishDay(item: { startsAt: string; timeZone: string }) {
  return dayLabel(item as Parameters<typeof dayLabel>[0], "es");
}

function walk(value: unknown): unknown {
  if (typeof value === "string") return EN_PATH.test(value) ? hrefFor(value, "es") : translate(value);
  if (Array.isArray(value)) return value.map(walk);
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    const source = value as Record<string, unknown>;
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(source)) out[key] = walk(item);
    // A session carries its start and zone: its day label is computed here, in Spanish, so the
    // sections (which format an English one when none is given) show it as it is.
    if (typeof source.startsAt === "string" && typeof source.timeZone === "string" && source.dateLabel === undefined) {
      out.dateLabel = spanishDay({ startsAt: source.startsAt, timeZone: source.timeZone });
    }
    return out;
  }
  return value;
}

/** The content of a page with its fixed copy and site links in the given language. English is returned as it is. */
export function localize<T>(content: T, lang: Lang): T {
  return lang === "es" ? (walk(content) as T) : content;
}

type HeaderLike = { header?: { languages?: { code: string; lang: string; href: string; current?: boolean }[] } };

/**
 * The language switch of a page: each language links to this same page, so the switcher always
 * lands on the equivalent. `path` is what follows the locale: "" for Home, "/about" for About.
 */
export function withLanguages<T extends HeaderLike>(content: T, lang: Lang, path: string): T {
  if (!content.header) return content;
  const languages = (["en", "es"] as const).map((code) =>
    code === lang
      ? { code: code.toUpperCase(), lang: code, href: "#top", current: true }
      : { code: code.toUpperCase(), lang: code, href: `/${code}${path}` },
  );
  return { ...content, header: { ...content.header, languages } };
}

/** A page's content as the visitor's language needs it: translated for Spanish, and with a switch that lands on this page. */
export function forLang<T extends HeaderLike>(content: T, lang: Lang, path: string): T {
  return withLanguages(localize(content, lang), lang, path);
}
