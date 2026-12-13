import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LivePreviewListener } from "@/components/live-preview-listener";
import { BGC_URL } from "@/lib/bgc-seo";
import "../../globals.css";
import "@/v01/theme-bgc.css";

/** Relative metadata URLs (icons, images) resolve against the bgc host, never the bcc one. */
export const metadata: Metadata = { metadataBase: new URL(BGC_URL) };

/**
 * The root layout of wearebgc.org: its own document, so nothing of the bcc site (its Google Tag
 * Manager container, organization data, announcement banner, Spanish) leaks onto the bgc host.
 * Its theme is src/v01/theme-bgc.css, applied by the site-bgc class on <body className="site-bgc">. Chrome came with #236.
 */
export default async function BgcLayout({ children }: { children: React.ReactNode }) {
  const previewing = (await draftMode()).isEnabled;
  return (
    <html lang="en">
      <body className="site-bgc">
        {previewing && <LivePreviewListener />}
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
