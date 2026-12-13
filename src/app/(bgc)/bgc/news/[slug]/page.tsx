import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticlePage } from "@/v01/pages/Article";
import { buildBgcArticle } from "@/v01/content/bgcNews";
import { BGC_URL } from "@/lib/bgc-seo";
import { loadSiteChrome, newsPosts } from "@/v01/lib/cms";

type Props = { params: Promise<{ slug: string }> };

const SITE_URL = BGC_URL;

/** A bgc post by its slug, the same address the live site uses. A draft is a 404 here unless the CMS preview is open. */
async function load(params: Props["params"]) {
  const { slug } = await params;
  const posts = await newsPosts("en", undefined, { site: "bgc" });
  const post = posts.find((item) => item.slug === slug);
  return { post, others: posts.filter((item) => item.slug !== slug) };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = await load(params);
  if (!post) return {};
  const image = post.image ? (post.image.startsWith("http") ? post.image : `${SITE_URL}${post.image}`) : undefined;
  return {
    title: `${post.title} | Black Girls Code`,
    description: post.excerpt,
    alternates: { canonical: `${SITE_URL}/news/${post.slug}` },
    openGraph: { title: post.title, description: post.excerpt, url: `${SITE_URL}/news/${post.slug}`, siteName: "Black Girls Code", type: "article", publishedTime: post.date, ...(image ? { images: [{ url: image, alt: post.imageAlt }] } : {}) },
  };
}

export default async function BgcArticleRoute({ params }: Props) {
  const { post, others } = await load(params);
  if (!post) notFound();
  const chrome = await loadSiteChrome("bgc", `/news/${post.slug}`);
  return <ArticlePage content={buildBgcArticle(post, others, chrome)} />;
}
