import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

/** wearebgc.org has its own /programs and /the-forge pages, so the bcc redirects for those skip its host. */
/** The one Learn address for bcc. */
const LEARN_BCC = "https://learn.wearebcc.org";
const BGC_HOST = [{ type: "host" as const, value: "(www\\.)?wearebgc\\.org|bgc\\.localhost.*" }];

const nextConfig: NextConfig = {
  // The /sandbox index lists whatever sits in public/sandbox by reading the
  // filesystem at request time. On Vercel, public/ is served from the CDN but
  // is NOT in the serverless function's filesystem unless traced in — without
  // this the deployed index renders "Nothing here yet" while the files
  // themselves serve fine.
  outputFileTracingIncludes: {
    "/[locale]/sandbox": ["./public/sandbox/**/*"],
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      // Event cover images come from the LXP feed, which names them as paths on its own host.
      { protocol: "https", hostname: "bccacademy.io" },
      { protocol: "https", hostname: "learn.wearebcc.org" },
      { protocol: "https", hostname: "learn.wearebgc.org" },
    ],
  },
  async headers() {
    return [
      {
        source: "/decks/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0, must-revalidate",
          },
        ],
      },
      // headers() matches the INCOMING path, and /beyond-the-game-deck is a
      // middleware rewrite, so the rule above never covered it. Without this the
      // shared deck URL was served cacheable while the /decks/ path it rewrites
      // to was no-store, which is exactly the setup where someone reloads and
      // still sees yesterday's slide.
      {
        source: "/beyond-the-game-deck",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0, must-revalidate",
          },
        ],
      },
      // Sandbox files are working documents that get replaced under the same
      // filename, so the same no-store rule as /decks applies. X-Robots-Tag
      // is the static-file equivalent of the index page's noindex: unlisted,
      // not secret.
      {
        source: "/sandbox/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0, must-revalidate",
          },
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // One Learn address for BCC: learn.wearebcc.org. Events and Learn both land there. wearebgc.org has its own hop to its calendar in src/middleware.ts.
      {
        source: "/:locale(en|es)/events",
        destination: `${LEARN_BCC}/#live`,
        permanent: true,
        missing: BGC_HOST,
      },
      {
        source: "/events",
        destination: `${LEARN_BCC}/#live`,
        permanent: true,
        missing: BGC_HOST,
      },
      {
        source: "/:locale(en|es)/learn",
        destination: LEARN_BCC,
        permanent: true,
        missing: BGC_HOST,
      },
      {
        source: "/learn",
        destination: LEARN_BCC,
        permanent: true,
        missing: BGC_HOST,
      },
      // No standalone Programs page: the site's Programs links go to the Home
      // programs section (routes.homePrograms), so old and guessed URLs land there.
      {
        source: "/:locale(en|es)/programs",
        destination: "/:locale#programs",
        permanent: true,
      },
      {
        source: "/programs",
        destination: "/en#programs",
        permanent: true,
        missing: BGC_HOST,
      },
      // The old bcc Team page moved to About: that redirect lives in src/middleware.ts, because wearebgc.org has a real /team page.
      {
        source: "/:locale/news/the-forge-announcement",
        destination: "/:locale/news/beyond-centers-announcement",
        permanent: true,
      },
      {
        source: "/:locale/news/the-forge-atl-opening",
        destination: "/:locale/news/beyond-centers-atl-opening",
        permanent: true,
      },
      {
        source: "/:locale/the-forge",
        destination: "/:locale/beyond-code-centers",
        permanent: true,
      },
      {
        source: "/the-forge",
        destination: "/beyond-code-centers",
        permanent: true,
        missing: BGC_HOST,
      },
      // Impact and Volunteer redirect in their page files instead: both are hidden for now, not gone.
      // Contact is a page again (who to write to, plus the sign-up sentence as its form).
      {
        source: "/:locale/after-the-game",
        destination: "/:locale/beyond-the-game",
        permanent: true,
      },
      {
        source: "/after-the-game",
        destination: "/beyond-the-game",
        permanent: true,
      },
    ];
  },
};

export default withPayload(withNextIntl(nextConfig));
