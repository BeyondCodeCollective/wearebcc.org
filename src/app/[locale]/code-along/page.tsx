import { CodeAlongPage } from "@/v01/pages/CodeAlong";
import { codeAlong } from "@/v01/content/codeAlong";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: the CMS page with slug code-along, in block order. Spanish is those blocks translated
  // (see cmsPage). With no database it is src/v01/content/codeAlong.ts.
  return (await cmsPage("code-along", lang)) ?? <CodeAlongPage content={forLang(codeAlong, lang, "/code-along")} />;
}
