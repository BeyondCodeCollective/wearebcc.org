import type { Metadata } from "next";
import { BgcNewsPage } from "@/v01/pages/BgcNews";
import { bgcMeta } from "@/lib/bgc-seo";
import { buildBgcNews } from "@/v01/content/bgcNews";
import { loadSiteChrome, newsPosts } from "@/v01/lib/cms";

export const metadata: Metadata = {
  title: "News | Black Girls Code",
  description: "News, announcements and press from Black Girls Code.",
  ...bgcMeta("/news", "News | Black Girls Code", "News, announcements and press from Black Girls Code."),
};

/** wearebgc.org/news: the published bgc posts, newest first. Drafts stay out. */
export default async function BgcNewsRoute() {
  const [posts, chrome] = await Promise.all([newsPosts("en", undefined, { site: "bgc" }), loadSiteChrome("bgc")]);
  return <BgcNewsPage content={buildBgcNews(posts, chrome)} />;
}
