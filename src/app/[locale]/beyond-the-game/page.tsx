import { BeyondTheGamePage } from "@/v01/pages/BeyondTheGame";
import { beyondTheGame } from "@/v01/content/beyondTheGame";
import { cmsPage, forLang, langOf } from "@/v01/i18n/page";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);

  // v0.1: the CMS page with slug beyond-the-game, in block order. Spanish is those blocks translated
  // (see cmsPage). With no database it is src/v01/content/beyondTheGame.ts.
  return (await cmsPage("beyond-the-game", lang)) ?? <BeyondTheGamePage content={forLang(beyondTheGame, lang, "/beyond-the-game")} />;
}
