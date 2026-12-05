import { BeyondReadyPage } from "@/v01/pages/BeyondReady";
import { beyondReady } from "@/v01/content/beyondReady";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: the CMS page with slug field-ready, in block order. Spanish is those blocks translated
  // (see cmsPage). With no database it is src/v01/content/beyondReady.ts.
  return (await cmsPage("field-ready", lang)) ?? <BeyondReadyPage content={forLang(beyondReady, lang, "/field-ready")} />;
}
