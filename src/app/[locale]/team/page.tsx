import { getMessages } from "next-intl/server";
import { TeamView } from "@/components/team-view";
import { teamPageFileContent } from "@/lib/legacy-content";
import { loadLegacyContent } from "@/v01/lib/cms";

/**
 * English is the CMS page with slug team when there is one (its teamPage block).
 * With no database, no such page, or in Spanish, the file copy (src/messages plus src/lib/constants.ts) is served as before.
 */
export default async function Team({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "es") {
    const cms = await loadLegacyContent("team", "teamPage");
    if (cms) return <TeamView content={cms} />;
  }
  return <TeamView content={teamPageFileContent(await getMessages())} />;
}
