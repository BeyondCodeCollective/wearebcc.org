import LegacyPage from "./legacy-page";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { CentersPage } from "@/v01/pages/Centers";
import { centers } from "@/v01/content/centers";
import { loadPage } from "@/v01/lib/cms";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: Centers is the CMS page with slug beyond-code-centers, in block order. It is served in
  // Spanish once its Spanish version is published. With no database, or no such page, English falls
  // back to src/v01/content/centers.ts and Spanish keeps the current page in legacy-page.tsx.
  const page = await loadPage("beyond-code-centers", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <CentersPage content={centers} />;

  return <LegacyPage />;
}
