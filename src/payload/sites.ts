/** The sites the CMS publishes to. The value is the brand key both sites' code reads. */
export const SITES = [
  { label: "Beyond Code Collective (wearebcc.org)", value: "bcc" },
  { label: "Black Girls Code (wearebgc.org)", value: "bgc" },
];

export type Site = "bcc" | "bgc";

/** The site this Next app serves. Its pages, events, programs and news are the ones it reads. */
export const THIS_SITE: Site = "bcc";

/** Where a new document goes when nobody picks: an editor's first site, else this app's site. */
export const defaultSite = (user?: { sites?: Site[] | null } | null): Site => user?.sites?.[0] ?? THIS_SITE;

/** The languages the CMS holds. English is the default and the fallback. */
export const LOCALES = ["en", "es"] as const;
export type Locale = (typeof LOCALES)[number];

/** Rebuild the given paths in both languages. Outside Next (the seed script) there is nothing to rebuild. */
export async function revalidate(paths: string[]) {
  try {
    const { revalidatePath } = await import("next/cache");
    for (const locale of LOCALES) for (const path of paths) revalidatePath(`/${locale}${path}`);
  } catch {}
}

/** Rebuild every page in both languages: for things that render on many pages, and for removals. */
export async function revalidateAll() {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/[locale]", "layout");
  } catch {}
}

type SiteDoc = { site?: string | null; _status?: string | null; slug?: string | null };

/** Live on this site: published, and on the site this app serves. */
const live = (doc?: SiteDoc | null): doc is SiteDoc => !!doc && doc.site === THIS_SITE && doc._status === "published";

/**
 * afterChange and afterDelete hooks that keep this site's cached pages in step with the CMS.
 * With `pathsOf`, a publish rebuilds those paths, plus the old ones when the slug changed.
 * Without it, a publish rebuilds every page (the document shows up on many of them).
 * Unpublishing, moving a document off this site, or deleting it rebuilds every page,
 * since lists anywhere may have shown it. A draft save after a publish looks the same as
 * an unpublish here, so it rebuilds too: harmless, the published content is unchanged.
 */
export const revalidateHooks = (pathsOf?: (doc: SiteDoc) => string[]) => ({
  afterChange: [
    async ({ doc, previousDoc }: { doc: SiteDoc; previousDoc?: SiteDoc | null }) => {
      if (live(doc)) {
        if (!pathsOf) return revalidateAll();
        const paths = pathsOf(doc);
        if (live(previousDoc) && previousDoc.slug !== doc.slug) paths.push(...pathsOf(previousDoc));
        return revalidate(paths);
      }
      if (live(previousDoc)) return revalidateAll();
    },
  ],
  afterDelete: [
    async ({ doc }: { doc?: SiteDoc | null }) => {
      if (doc?.site === THIS_SITE) await revalidateAll();
    },
  ],
});
