import type { Metadata } from "next";
import { BgcNewsPage } from "@/v01/pages/BgcNews";
import { buildBgcArchive } from "@/v01/content/bgcNews";
import { loadSiteChrome, newsPosts } from "@/v01/lib/cms";

export const metadata: Metadata = {
  title: "News Archive | Black Girls Code",
  description: "Older news, announcements and press from Black Girls Code.",
  alternates: { canonical: "/news/archive" },
};

/** wearebgc.org/news/archive: the posts past the ones /news lists. */
export default async function BgcNewsArchiveRoute() {
  const [posts, chrome] = await Promise.all([newsPosts("en", undefined, { site: "bgc" }), loadSiteChrome("bgc", "/news/archive")]);
  return <BgcNewsPage archive content={buildBgcArchive(posts, chrome)} />;
}
