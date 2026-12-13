import { newsInline, newsParagraphs, type NewsPost } from "@/lib/news";
import type { ArticlePageContent } from "./article.types";
import type { NewsPageContent } from "./news.types";
import { postCard } from "./newsPosts";
import { stickers } from "./stickers";
import type { PageChrome } from "./types";

/** wearebgc.org serves its news at /news, with no language prefix. */
const BASE = "/news";
const SITE_URL = "https://www.wearebgc.org";
/** The newest posts the news page lists; older ones are on the archive page. */
export const BGC_NEWS_PAGE = 12;

export type BgcNewsList = PageChrome & Pick<NewsPageContent, "breadcrumb" | "featured" | "archive"> & { posts: NewsPageContent["posts"]; archiveLink?: { label: string; href: string } };

const trail = (...tail: { label: string; href?: string }[]) => ({ label: "Breadcrumb", items: [{ label: "Home", href: "/" }, ...tail] });

/** /news on wearebgc.org: the newest story large, then the next ones as a list. Older posts are on /news/archive. */
export function buildBgcNews(posts: NewsPost[], chrome: PageChrome): BgcNewsList {
  const shown = posts.slice(0, BGC_NEWS_PAGE);
  return {
    ...chrome,
    breadcrumb: trail({ label: "News" }),
    featured: { cta: "Read the story" },
    archive: { headline: "More stories.", filterLabel: "Filter by type", allLabel: "All", loadMore: "Load more", pageSize: 6 },
    posts: shown.map((post) => postCard(post, BASE)),
    archiveLink: posts.length > shown.length ? { label: "News archive", href: `${BASE}/archive` } : undefined,
  };
}

/** /news/archive: every post past the ones /news lists, newest first. */
export function buildBgcArchive(posts: NewsPost[], chrome: PageChrome): BgcNewsList {
  return {
    ...chrome,
    breadcrumb: trail({ label: "News", href: BASE }, { label: "Archive" }),
    featured: { cta: "Read the story" },
    archive: { headline: "News archive.", filterLabel: "Filter by type", allLabel: "All", loadMore: "Load more", pageSize: 12 },
    posts: posts.slice(BGC_NEWS_PAGE).map((post) => postCard(post, BASE)),
  };
}

/** One post on wearebgc.org: the v0.1 article with the bgc chrome, links and share, and no bcc sign-off card. */
export function buildBgcArticle(post: NewsPost, others: NewsPost[], chrome: PageChrome): ArticlePageContent {
  const minutes = Math.max(1, Math.round((post.body || "").split(/\s+/).filter(Boolean).length / 200));
  const url = `${SITE_URL}${BASE}/${post.slug}`;
  return {
    ...chrome,
    sticker: stickers.brackets,
    breadcrumb: trail({ label: "News", href: BASE }, ...(post.category === "News" ? [] : [{ label: post.category }])),
    post: {
      ...postCard(post, BASE),
      readTime: `${minutes} min read`,
      author: post.author,
      paragraphs: newsParagraphs(post.body).map(newsInline),
      links: (post.links ?? []).map((link) => ({ label: link.label, description: link.description, href: link.url, external: /^https?:/i.test(link.url) })),
    },
    share: {
      label: "Share",
      linkedin: { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
      instagram: { label: "Instagram", href: "https://www.instagram.com/blackgirlscode/" },
      copy: { label: "Copy link", copied: "Link copied", url },
    },
    more: { headline: "Keep reading.", posts: others.slice(0, 3).map((other) => postCard(other, BASE)) },
  };
}
