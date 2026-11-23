import { newsParagraphs, type NewsPost } from "@/lib/news";
import type { ArticleLink, ArticlePageContent } from "./article.types";
import { postCard } from "./newsPosts";
import { routes, siteFooter, siteHeader } from "./site";

const SITE_URL = "https://www.wearebcc.org";

/**
 * Videos that close a post, by slug. They live here and not on the post, so
 * editing the post in the admin cannot drop the video.
 * NOT IN DESIGN: the player and its caption.
 */
const VIDEOS: Record<string, NonNullable<ArticlePageContent["post"]["video"]>> = {
  "beyond-the-music": {
    src: "/videos/beyond-the-music-jerry-clark.mp4",
    poster: "/images/news/beyond-the-music-jerry-clark.jpg",
    caption: "Jerry Clark, Expert in Residence",
  },
};

/**
 * Article, v0.1. One template, filled from a real post. Every fixed word and
 * link lives here. Copy is taken exactly from docs/design/v0-1/S-Article-lnqw.dc.html.
 *
 * Hidden from the design: the pull quote (a placeholder, and posts have no
 * quote field), the "[Sport · years played]" line, the "Video PLAYER" card of
 * the second variant. NOT IN DESIGN: "Link copied", the post's own link list.
 * The closing card's photo and the corner stamp are /_blob files that could not
 * be retrieved, so the card has no photo yet.
 */
export function buildArticle(post: NewsPost, others: NewsPost[]): ArticlePageContent {
  const words = (post.body || "").split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.round(words / 200));
  const url = `${SITE_URL}/en/news/${post.slug}`;

  const links: ArticleLink[] = (post.links ?? []).map((link) => ({
    label: link.label,
    description: link.description,
    href: link.url,
    external: true,
  }));
  if (post.linkUrl) {
    links.push({
      label: post.linkLabel || post.linkUrl,
      href: post.linkUrl,
      external: /^https?:/i.test(post.linkUrl),
    });
  }

  return {
    header: siteHeader({ spanishHref: `/es/news/${post.slug}` }),
    footer: siteFooter(),
    breadcrumb: {
      label: "Breadcrumb",
      items: [
        { label: "Home", href: routes.home },
        { label: "News", href: routes.news },
        { label: post.category },
      ],
    },
    post: {
      ...postCard(post),
      readTime: `${minutes} min read`,
      author: post.author,
      paragraphs: newsParagraphs(post.body),
      video: VIDEOS[post.slug],
      links,
    },
    share: {
      label: "Share",
      linkedin: {
        label: "LinkedIn",
        href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      },
      // Instagram has no share URL: it points at the organization's profile.
      instagram: { label: "Instagram", href: "https://www.instagram.com/beyondcodecollective" },
      copy: { label: "Copy link", copied: "Link copied", url },
    },
    closing: {
      headline: ["Your next chapter", "starts here."],
      body: "Join a free live Beyond Lab or a Beyond Code Dialogues conversation, and see what you can build next.",
      cta: { label: "See upcoming events", href: routes.events },
      // MISSING FILE: /_blob photo (the Future Cod3rs camp image), 360px tall.
      image: undefined,
    },
    more: { headline: "Keep reading.", posts: others.slice(0, 3).map(postCard) },
  };
}
