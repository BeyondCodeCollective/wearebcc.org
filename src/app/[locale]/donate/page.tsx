import LegacyPage from "./legacy-page";
import { DonatePage } from "@/v01/pages/Donate";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { donate } from "@/v01/content/donate";
import { loadPage } from "@/v01/lib/cms";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: Donate is the CMS page with slug donate, in block order. It is served in Spanish once
  // its Spanish version is published. With no database or no such page, English gets the page
  // built from src/v01 and Spanish keeps the current page in legacy-page.tsx, unchanged.
  const page = await loadPage("donate", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <DonatePage content={donate} />;

  return <LegacyPage />;
}
