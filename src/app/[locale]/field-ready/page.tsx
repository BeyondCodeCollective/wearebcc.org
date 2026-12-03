import LegacyPage from "./legacy-page";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { loadPage } from "@/v01/lib/cms";
import { BeyondReadyPage } from "@/v01/pages/BeyondReady";
import { beyondReady } from "@/v01/content/beyondReady";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: the CMS page with slug field-ready, in block order. With no database, English falls
  // back to src/v01/content/beyondReady.ts. Spanish keeps the current page in legacy-page.tsx,
  // unchanged, until the new design has Spanish copy.
  const page = await loadPage("field-ready", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <BeyondReadyPage content={beyondReady} />;

  return <LegacyPage />;
}
