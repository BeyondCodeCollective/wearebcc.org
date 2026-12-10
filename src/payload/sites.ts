/** The sites the CMS publishes to. The value is the brand key both sites' code reads. */
export const SITES = [
  { label: "Beyond Code Collective (wearebcc.org)", value: "bcc" },
  { label: "Black Girls Code (wearebgc.org)", value: "bgc" },
];

export type Site = "bcc" | "bgc";

/** The site a request is for when nothing says otherwise: wearebcc.org. Loaders and hooks take a site argument that defaults to this. */
export const THIS_SITE: Site = "bcc";

/** True for a value that names a site this CMS publishes to. */
export const isSite = (value: unknown): value is Site => SITES.some((site) => site.value === value);

/** Where a new document goes when nobody picks: an editor's first site, else this app's site. */
export const defaultSite = (user?: { sites?: Site[] | null } | null): Site => user?.sites?.[0] ?? THIS_SITE;

/** The languages the CMS holds. English is the default and the fallback. */
export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

/**
 * Where a page of a site lives in the Next route tree. wearebcc.org serves /<locale>/<path>.
 * The bgc tree arrives with host routing (#235), which owns this mapping: until then the
 * bgc branch is a placeholder, and revalidating a path that does not exist is harmless.
 */
const sitePath = (site: Site, locale: Locale, path: string) => (site === "bgc" ? `/bgc/${locale}${path}` : `/${locale}${path}`);

/** Rebuild the given paths of a site in both languages. Outside Next (the seed script) there is nothing to rebuild. */
export async function revalidate(paths: string[], site: Site = THIS_SITE) {
  try {
    const { revalidatePath } = await import("next/cache");
    for (const locale of LOCALES) for (const path of paths) revalidatePath(sitePath(site, locale, path));
  } catch {}
}

/** Rebuild every page of a site in both languages: for things that render on many pages, and for removals. Never touches another site's pages. */
export async function revalidateAll(site: Site = THIS_SITE) {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath(site === "bgc" ? "/bgc/[locale]" : "/[locale]", "layout");
  } catch {}
}

type SiteDoc = { site?: string | null; _status?: string | null; slug?: string | null };

/** Live on its site: published, and on a site this CMS knows. */
const live = (doc?: SiteDoc | null): doc is SiteDoc & { site: Site } => !!doc && isSite(doc.site) && doc._status === "published";

export type Rebuild = { site: Site; paths?: string[] };

/** What a change must rebuild: a list of `{ site, paths }` (no paths means every page of the site). Pure, so it can be checked without Next. */
export function rebuildsFor(doc: SiteDoc, previousDoc: SiteDoc | null | undefined, pathsOf?: (doc: SiteDoc) => string[]): Rebuild[] {
  const out: Rebuild[] = [];
  // The site it left, when a live document moved: its lists lose the document.
  if (live(previousDoc) && previousDoc.site !== doc.site) out.push({ site: previousDoc.site });
  if (live(doc)) {
    if (!pathsOf) return [...out, { site: doc.site }];
    const paths = pathsOf(doc);
    if (live(previousDoc) && previousDoc.site === doc.site && previousDoc.slug !== doc.slug) paths.push(...pathsOf(previousDoc));
    return [...out, { site: doc.site, paths }];
  }
  if (live(previousDoc) && previousDoc.site === doc.site) out.push({ site: previousDoc.site });
  return out;
}

const run = (rebuilds: Rebuild[]) => Promise.all(rebuilds.map((r) => (r.paths ? revalidate(r.paths, r.site) : revalidateAll(r.site))));

/**
 * afterChange and afterDelete hooks that keep a site's cached pages in step with the CMS.
 * Each document rebuilds its own site only: a bgc publish never touches bcc pages, and the reverse.
 * With `pathsOf`, a publish rebuilds those paths, plus the old ones when the slug changed.
 * Without it, a publish rebuilds every page of that site (the document shows up on many of them).
 * Unpublishing, moving a document to another site, or deleting it rebuilds every page of the
 * site it was on, since lists anywhere may have shown it. A draft save after a publish looks the
 * same as an unpublish here, so it rebuilds too: harmless, the published content is unchanged.
 */
export const revalidateHooks = (pathsOf?: (doc: SiteDoc) => string[]) => ({
  afterChange: [
    async ({ doc, previousDoc }: { doc: SiteDoc; previousDoc?: SiteDoc | null }) => {
      await run(rebuildsFor(doc, previousDoc, pathsOf));
    },
  ],
  afterDelete: [
    async ({ doc }: { doc?: SiteDoc | null }) => {
      if (doc && isSite(doc.site)) await revalidateAll(doc.site);
    },
  ],
});
