import LegacyPage from "./legacy-page";
import { BeyondReadyPage } from "@/v01/pages/BeyondReady";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { beyondReady } from "@/v01/content/beyondReady";
import { loadPage } from "@/v01/lib/cms";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: Field Ready is the CMS page with slug field-ready, in block order. It is served in Spanish
  // once its Spanish version is published. With no database or no page, English falls back to
  // src/v01/content/beyondReady.ts and Spanish keeps the current page in legacy-page.tsx.
  const page = await loadPage("field-ready", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <BeyondReadyPage content={beyondReady} />;

  return <LegacyPage />;
}
