import type { Metadata } from "next";
import { learnPage } from "@/v01/content/learnPage";
import { forLang, langOf, metaFor } from "@/v01/i18n/page";
import { toLearnSession, upcomingFeedEvents } from "@/v01/lib/learnSessions";
import { toLearnFooter, toLearnHeader } from "@/v01/lib/cms";
import { THIS_SITE } from "@/payload/sites";
import { LearnPage } from "@/v01/pages/Learn";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return metaFor(langOf(locale), "/learn", "Learn | Beyond Code Collective", "Live sessions with a teacher and free video series you can start tonight.");
}

/** Learn: live sessions (every upcoming event in the LXP feed) and the on-demand series, which link to the learn site's library. */
export default async function Page({ params }: Props) {
  const lang = langOf((await params).locale);
  const sessions = (await upcomingFeedEvents()).map((event) => toLearnSession(event, lang));
  const content = forLang(learnPage, lang, "/learn");
  // The same header and footer every CMS page gets: Sign in, the LXP Sign up and the footer's Events link.
  const chrome = { header: toLearnHeader(content.header, THIS_SITE), footer: toLearnFooter(content.footer, THIS_SITE) };
  return <LearnPage content={{ ...content, ...chrome }} sessions={sessions} />;
}
