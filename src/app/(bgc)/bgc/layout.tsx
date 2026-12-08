import { draftMode } from "next/headers";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { LivePreviewListener } from "@/components/live-preview-listener";
import "../../globals.css";

/**
 * The root layout of wearebgc.org: its own document, so nothing of the bcc site (its Google Tag
 * Manager container, organization data, announcement banner, Spanish) leaks onto the bgc host.
 * Chrome and theme come with #236 and #237.
 */
export default async function BgcLayout({ children }: { children: React.ReactNode }) {
  const previewing = (await draftMode()).isEnabled;
  return (
    <html lang="en">
      <body>
        {previewing && <LivePreviewListener />}
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
