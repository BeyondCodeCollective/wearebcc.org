import type { Metadata } from "next";
import { learnPage } from "@/v01/content/learnPage";
import { forLang, langOf, metaFor } from "@/v01/i18n/page";
import { toLearnSession, upcomingSessions } from "@/v01/lib/learnSessions";
import { LearnPage } from "@/v01/pages/Learn";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(langOf(locale), "/learn", "Learn | Beyond Code Collective", "Live sessions with a teacher and free video series you can start tonight.");
}

/** Learn: live sessions (from the Events source) and the on-demand series, which link to the learn site's library. */
export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);
  const sessions = (await upcomingSessions(3)).map((session) => toLearnSession(session, lang));
  return <LearnPage content={forLang(learnPage, lang, "/learn")} sessions={sessions} />;
}
