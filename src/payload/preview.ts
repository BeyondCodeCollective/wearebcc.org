/**
 * Where the admin's live preview and Preview button point: the preview route, which turns on
 * Next's draft mode for the signed-in editor and sends them to the page. Pages and posts only;
 * the route refuses any other path.
 */
export function previewUrl(collection: "pages" | "news", data: { slug?: string | null } | undefined, locale?: string): string {
  const lang = locale === "es" ? "es" : "en";
  const slug = data?.slug;
  if (!slug) return `/api/preview?path=${encodeURIComponent(`/${lang}`)}`;
  const path = collection === "news" ? `/${lang}/news/${slug}` : slug === "home" ? `/${lang}` : `/${lang}/${slug}`;
  return `/api/preview?path=${encodeURIComponent(path)}`;
}
