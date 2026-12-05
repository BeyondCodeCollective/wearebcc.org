import { getMessages } from "next-intl/server";
import { CatalystView } from "@/components/catalyst-view";
import { catalystPageFileContent } from "@/lib/legacy-content";
import { loadLegacyContent } from "@/v01/lib/cms";

/**
 * English is the CMS page with slug catalyst when there is one (its catalystPage block).
 * With no database, no such page, or in Spanish, the file copy (the catalyst messages) is served as before.
 */
export default async function CatalystPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "es") {
    const cms = await loadLegacyContent("catalyst", "catalystPage");
    if (cms) return <CatalystView content={cms} />;
  }
  return <CatalystView content={catalystPageFileContent(await getMessages())} />;
}
