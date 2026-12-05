import { getMessages } from "next-intl/server";
import type { NewsPost } from "@/lib/news";
import { newsPosts } from "../lib/cms";
import type { Lang } from "./localize";

type Raw = { news?: { items?: unknown } };

/**
 * The posts of the news list and article pages. Spanish is the CMS's Spanish posts (or the Spanish
 * messages'), and every English post that has no Spanish version yet is added after them with its
 * own words, so a Spanish visitor reaches the same stories. Only the page around an article is
 * translated here: no article text is written for the team.
 */
export async function postsFor(lang: Lang, includeDrafts = false): Promise<NewsPost[]> {
  const raw = async (locale: Lang) => ((await getMessages({ locale })) as Raw).news?.items;
  const english = await newsPosts("en", await raw("en"), { includeDrafts });
  if (lang === "en") return english;
  const spanish = await newsPosts("es", await raw("es"), { includeDrafts });
  const have = new Set(spanish.map((post) => post.slug));
  return [...spanish, ...english.filter((post) => !have.has(post.slug))];
}
