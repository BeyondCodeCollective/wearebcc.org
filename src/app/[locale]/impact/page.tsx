import { redirect } from "next/navigation";
import { impact } from "@/v01/content/impact";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";
import { ImpactPage } from "@/v01/pages/Impact";

/**
 * Impact is hidden for now (Mica, 2026-11-23): this address and the links that
 * pointed at it go to the impact report. Set this to false to show the page.
 */
const IMPACT_HIDDEN = true;

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const lang = langOf((await params).locale);
  if (IMPACT_HIDDEN) redirect(`/${lang}/impact-report`);

  // The CMS page with slug impact, in block order; Spanish is those blocks translated.
  // With no database it is src/v01/content/impact.ts.
  return (await cmsPage("impact", lang)) ?? <ImpactPage content={forLang(impact, lang, "/impact")} />;
}
