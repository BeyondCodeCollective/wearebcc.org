import { CentersPage } from "@/v01/pages/Centers";
import { centers } from "@/v01/content/centers";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: the CMS page with slug beyond-code-centers, in block order. Spanish is those blocks translated
  // (see cmsPage). With no database it is src/v01/content/centers.ts.
  return (await cmsPage("beyond-code-centers", lang)) ?? <CentersPage content={forLang(centers, lang, "/beyond-code-centers")} />;
}
