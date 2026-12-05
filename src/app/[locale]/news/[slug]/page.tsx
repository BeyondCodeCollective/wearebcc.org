import { notFound } from "next/navigation";
import { ArticlePage } from "@/v01/pages/Article";
import { buildArticle } from "@/v01/content/article";
import { forLang, langOf } from "@/v01/i18n/page";
import { postsFor } from "@/v01/i18n/news";

type Props = { params: Promise<{ locale: string; slug: string }> };

export default async function Page({ params }: Props) {
  const { locale, slug } = await params;
  const lang = langOf(locale);

  // v0.1: the article in the new design in both languages. Drafts resolve on their own URL (the
  // layout decides what to serve), never in the lists. A post with no Spanish version shows in English
  // inside the Spanish page.
  const post = (await postsFor(lang, true)).find((item) => item.slug === slug);
  if (!post) notFound();
  const others = (await postsFor(lang)).filter((item) => item.slug !== slug);
  return <ArticlePage content={forLang(buildArticle(post, others), lang, `/news/${slug}`)} />;
}
