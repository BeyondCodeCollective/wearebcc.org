import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { ImpactReportPage } from "@/v01/pages/ImpactReport";
import { impactReport } from "@/v01/content/impactReport";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";
import { translate } from "@/v01/i18n/localize";

// Shared without a locale prefix: the middleware rewrites /impact-report to the English page.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langOf((await params).locale);
  const title = "Six Month Impact Report: Beyond Code Collective";
  const description = "Six months in, the model holds: 485 learners across six generations and 16 U.S. states and territories.";
  return {
    title: lang === "es" ? translate(title) : title,
    description: lang === "es" ? translate(description) : description,
    alternates: {
      canonical: lang === "es" ? `${SITE_URL}/es/impact-report` : `${SITE_URL}/impact-report`,
      languages: { en: `${SITE_URL}/en/impact-report`, es: `${SITE_URL}/es/impact-report` },
    },
  };
}

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // The CMS page with slug impact-report, in block order; Spanish is those blocks translated.
  // With no database it is src/v01/content/impactReport.ts.
  return (await cmsPage("impact-report", lang)) ?? <ImpactReportPage content={forLang(impactReport, lang, "/impact-report")} />;
}
