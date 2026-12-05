import { DonatePage } from "@/v01/pages/Donate";
import { donate } from "@/v01/content/donate";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: the CMS page with slug donate, in block order. Spanish is those blocks translated
  // (see cmsPage). With no database it is src/v01/content/donate.ts.
  return (await cmsPage("donate", lang)) ?? <DonatePage content={forLang(donate, lang, "/donate")} />;
}
