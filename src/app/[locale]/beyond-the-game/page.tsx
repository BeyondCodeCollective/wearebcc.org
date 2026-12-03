import LegacyPage from "./legacy-page";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { loadPage } from "@/v01/lib/cms";
import { BeyondTheGamePage } from "@/v01/pages/BeyondTheGame";
import { beyondTheGame } from "@/v01/content/beyondTheGame";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: the CMS page with slug beyond-the-game, in block order. With no database, English falls
  // back to src/v01/content/beyondTheGame.ts. Spanish keeps the current page in legacy-page.tsx,
  // unchanged, until the new design has Spanish copy.
  const page = await loadPage("beyond-the-game", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <BeyondTheGamePage content={beyondTheGame} />;

  return <LegacyPage />;
}
