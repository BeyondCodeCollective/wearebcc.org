import LegacyPage from "./legacy-page";
import { CodeAlongPage } from "@/v01/pages/CodeAlong";
import { BlocksPage } from "@/v01/pages/BlocksPage";
import { codeAlong } from "@/v01/content/codeAlong";
import { loadPage } from "@/v01/lib/cms";

type Props = { params: Promise<{ locale: string }> };

export default async function Page({ params }: Props) {
  const { locale } = await params;

  // v0.1: Code Along is the CMS page with slug code-along, in block order. It is served in
  // Spanish once its Spanish version is published. With no database, English falls back to
  // src/v01/content/codeAlong.ts and Spanish keeps the current page in legacy-page.tsx.
  const page = await loadPage("code-along", locale === "es" ? "es" : "en");
  if (typeof page === "object") return <BlocksPage content={page} />;
  if (locale === "en") return <CodeAlongPage content={codeAlong} />;

  return <LegacyPage />;
}
