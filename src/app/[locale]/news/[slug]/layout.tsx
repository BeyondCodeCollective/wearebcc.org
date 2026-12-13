import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import { normalizeNews, type NewsPost } from "@/lib/news";
import { newsPosts } from "@/v01/lib/cms";

/** English reads the CMS (falling back to the messages), as the v0.1 page does; Spanish keeps the messages, with English posts added where it has none. */
async function postsFor(locale: string, raw: unknown): Promise<NewsPost[]> {
  if (locale === "en") return newsPosts("en", raw, { includeDrafts: true });
  // A post with no Spanish version is served in English inside the Spanish page (see v01/i18n/news.ts),
  // so its title and description come from the English post rather than the generic site title.
  const spanish = normalizeNews(raw, { includeDrafts: true });
  const english = (await getMessages({ locale: "en" })) as { news?: { items?: unknown } };
  const have = new Set(spanish.map((post) => post.slug));
  const fallback = await newsPosts("en", english.news?.items, { includeDrafts: true });
  return [...spanish, ...fallback.filter((post) => !have.has(post.slug))];
}

const SITE_URL = "https://www.wearebcc.org";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const messages = (await getMessages({ locale })) as {
    news?: { items?: unknown };
  };
  const posts = await postsFor(locale, messages.news?.items);
  const post = posts.find((p) => p.slug === slug);
  // Drafts answer 404, so they get no title, description or OG tags
  // either, otherwise the not-found page still advertises the piece.
  if (!post || post.draft) return {};

  const image = post.image.startsWith("http")
    ? post.image
    : `${SITE_URL}${post.image}`;

  return {
    // A draft is shareable by link but must never enter the index.
    ...(post.draft ? { robots: { index: false, follow: false } } : {}),
    alternates: {
      canonical: `${SITE_URL}/${locale}/news/${slug}`,
      languages: {
        en: `${SITE_URL}/en/news/${slug}`,
        es: `${SITE_URL}/es/news/${slug}`,
      },
    },
    title: `${post.title} | Beyond Code Collective`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${SITE_URL}/${locale}/news/${slug}`,
      siteName: "Beyond Code Collective",
      type: "article",
      publishedTime: post.date,
      images: [{ url: image, alt: post.imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: [image],
    },
  };
}

/**
 * Article schema. Gives Google the headline, date, image and — for bylined
 * posts: the author as a Person, which is what connects a writer's name to
 * the piece in search results.
 */
export default async function NewsArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const messages = (await getMessages({ locale })) as {
    news?: { items?: unknown };
  };
  const post = (await postsFor(locale, messages.news?.items)).find((p) => p.slug === slug);

  // A draft is not a page yet: return a real 404 rather than serving the
  // piece to anyone holding the link.
  if (post?.draft) notFound();

  const publisher = {
    "@type": "Organization",
    name: "Beyond Code Collective",
    alternateName: "BCC",
    url: SITE_URL,
    logo: `${SITE_URL}/images/bcc-logo-stacked-black.png`,
  };

  const jsonLd = post && {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.excerpt,
    image: post.image.startsWith("http")
      ? post.image
      : `${SITE_URL}${post.image}`,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: locale,
    mainEntityOfPage: `${SITE_URL}/${locale}/news/${slug}`,
    author: post.author
      ? { "@type": "Person", name: post.author }
      : publisher,
    publisher,
  };

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      {children}
    </>
  );
}
