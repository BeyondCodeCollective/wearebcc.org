import { NewsPage } from "@/v01/pages/News";
import { buildNews } from "@/v01/content/news";
import { forLang, langOf } from "@/v01/i18n/page";
import { postsFor } from "@/v01/i18n/news";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: the news list in the new design in both languages. Drafts stay out of the listing.
  // Spanish shows the Spanish posts first, then the English ones that have no Spanish version yet.
  return <NewsPage content={forLang(buildNews(await postsFor(lang)), lang, "/news")} />;
}
