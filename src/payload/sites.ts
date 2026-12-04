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
