import LegacyPage from "./legacy-page";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { loadPage } from "@/v01/lib/cms";
import { CentersPage } from "@/v01/pages/Centers";
import { centers } from "@/v01/content/centers";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: the CMS page with slug beyond-code-centers, in block order. With no database, English falls
  // back to src/v01/content/centers.ts. Spanish keeps the current page in legacy-page.tsx,
  // unchanged, until the new design has Spanish copy.
  const page = await loadPage("beyond-code-centers", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <CentersPage content={centers} />;

  return <LegacyPage />;
}
