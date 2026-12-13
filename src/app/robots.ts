import type { MetadataRoute } from "next";
import { cookies, headers } from "next/headers";
import { SITE_COOKIE, siteFromHost } from "@/lib/site-host";
import { BGC_URL } from "@/lib/bgc-seo";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const host = (await headers()).get("x-forwarded-host") ?? (await headers()).get("host");
  // wearebgc.org: everything public, pointing at its own sitemap. None of the bcc paths below exist there.
  if (siteFromHost(host, (await cookies()).get(SITE_COOKIE)?.value) === "bgc") {
    return { rules: { userAgent: "*", allow: "/" }, host: BGC_URL, sitemap: `${BGC_URL}/sitemap.xml` };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Only non-public surfaces. Unlisted marketing pages are deliberately
      // left out: robots.txt is public, so a Disallow entry would advertise
      // them, and blocking the crawler stops it from ever reading their
      // noindex tag.
      disallow: ["/api/", "/admin", "/dashboard"],
    },
    host: "https://www.wearebcc.org",
    sitemap: "https://www.wearebcc.org/sitemap.xml",
  };
}
