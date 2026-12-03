import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { ImpactReportPage } from "@/v01/pages/ImpactReport";
import { impactReport } from "@/v01/content/impactReport";
import { loadPage } from "@/v01/lib/cms";

export const metadata: Metadata = {
  title: "Six Month Impact Report: Beyond Code Collective",
  description: "Six months in, the model holds: 485 learners across six generations and 16 U.S. states and territories.",
  // Shared without a locale prefix: the middleware rewrites /impact-report to this page.
  alternates: { canonical: `${SITE_URL}/impact-report` },
};

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // The CMS page with slug impact-report, in block order. With no database, or no version in
  // this language, the page is src/v01/content/impactReport.ts, as it is for both languages today.
  const page = await loadPage("impact-report", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;

  return <ImpactReportPage content={impactReport} />;
}
