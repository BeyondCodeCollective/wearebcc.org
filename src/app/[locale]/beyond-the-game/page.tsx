import LegacyPage from "./legacy-page";
import { BeyondTheGamePage } from "@/v01/pages/BeyondTheGame";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { beyondTheGame } from "@/v01/content/beyondTheGame";
import { loadPage } from "@/v01/lib/cms";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: the CMS page with slug beyond-the-game, in block order, in the languages it is published in.
  // With no database, or no such page, English falls back to src/v01/content/beyondTheGame.ts.
  // Spanish keeps the current page in legacy-page.tsx, unchanged, until the CMS page has Spanish copy.
  const page = await loadPage("beyond-the-game", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <BeyondTheGamePage content={beyondTheGame} />;

  return <LegacyPage />;
}
