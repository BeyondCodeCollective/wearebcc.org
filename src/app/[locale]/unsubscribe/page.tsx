import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/v01/ui/PageShell";
import { Section } from "@/v01/ui/Section";
import { siteFooter, siteHeader } from "@/v01/content/site";
import { forLang, langOf } from "@/v01/i18n/page";
import { verifyUnsubscribe } from "@/lib/unsubscribe";
import p from "@/v01/ui/primitives.module.css";
import { cx } from "@/v01/lib/cx";
import s from "./unsubscribe.module.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Unsubscribe | Beyond Code Collective",
  robots: { index: false, follow: false },
};

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ e?: string; t?: string; done?: string; failed?: string }>;
};

const INBOX = "info@wearebcc.org";

export default async function Page({ params, searchParams }: Props) {
  const lang = langOf((await params).locale);
  const q = await searchParams;
  const chrome = forLang({ header: siteHeader(), footer: siteFooter() }, lang, "/unsubscribe");
  const email = verifyUnsubscribe(q.e, q.t);

  let headline: string;
  let body: string;
  let form = false;
  if (q.done === "1") {
    headline = "You're unsubscribed.";
    body = "We won't email you about the waitlist again. If that was a mistake, you can join again any time from the sign-up page.";
  } else if (q.failed === "1") {
    headline = "That didn't go through.";
    body = `Something went wrong on our side. Try once more, or write to ${INBOX} and we will take you off by hand.`;
    form = !!email;
  } else if (email) {
    headline = "Unsubscribe from Beyond Code Collective?";
    body = `This stops waitlist and program emails to ${email}.`;
    form = true;
  } else {
    headline = "This link doesn't work.";
    body = `It may be incomplete or out of date. Write to ${INBOX} and we will take you off the list.`;
  }

  return (
    <PageShell header={chrome.header} footer={chrome.footer}>
      <Section pad="none">
        <div className={s.inner}>
          <p className={cx(p.mono, s.label)}>[ EMAIL PREFERENCES ]</p>
          <h1 className={cx(p.display, s.headline)}>{headline}</h1>
          <p className={s.body}>{body}</p>
          {form && (
            <form method="post" action={`/api/unsubscribe?e=${encodeURIComponent(q.e ?? "")}&t=${encodeURIComponent(q.t ?? "")}`}>
              <input type="hidden" name="confirm" value="1" />
              <button type="submit" className={cx(p.button, p.ink, p.lg)}>Yes, unsubscribe me</button>
            </form>
          )}
          {!form && <Link href="/en" className={cx(p.button, p.ghost, p.lg)}>Back to wearebcc.org</Link>}
        </div>
      </Section>
    </PageShell>
  );
}
