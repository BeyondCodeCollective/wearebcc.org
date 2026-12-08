/**
 * Which site a request is for, decided from the host. Edge-safe (no Payload, no Node APIs),
 * because the middleware calls it on every request.
 *
 * - wearebgc.org and www.wearebgc.org serve bgc; wearebcc.org and www.wearebcc.org serve bcc,
 *   always: neither can be overridden, so a production visitor never sees the other site.
 * - bgc.<anything> (bgc.localhost:3000 locally, bgc.<preview>.example) serves bgc.
 * - Any other host (localhost, a Vercel preview) serves bcc, unless the visitor opts in with
 *   ?site=bgc, which sets the bcc-site cookie. ?site=bcc clears it.
 */
export type SiteKey = "bcc" | "bgc";

export const SITE_COOKIE = "bcc-site";

const BCC_HOSTS = new Set(["wearebcc.org", "www.wearebcc.org"]);
const BGC_HOSTS = new Set(["wearebgc.org", "www.wearebgc.org"]);

const bareHost = (host: string) => host.toLowerCase().replace(/:\d+$/, "");

/** True for the two production hosts of either site: the override never applies to them. */
export const isProductionHost = (host: string) => BCC_HOSTS.has(bareHost(host)) || BGC_HOSTS.has(bareHost(host));

export function siteFromHost(host: string | null | undefined, override?: string | null): SiteKey {
  const name = bareHost(host ?? "");
  if (BGC_HOSTS.has(name)) return "bgc";
  if (BCC_HOSTS.has(name)) return "bcc";
  if (name.startsWith("bgc.")) return "bgc";
  return override === "bgc" ? "bgc" : "bcc";
}
