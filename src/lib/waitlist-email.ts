import { Resend } from "resend";
import { sql } from "@vercel/postgres";
import { unsubscribePageUrl, unsubscribePostUrl } from "./unsubscribe.ts";

/**
 * The confirmation a person gets right after joining a program waitlist.
 *
 * Copy for Field Ready is the version approved in
 * docs/waitlist-confirmation-email-draft.md. Other programs reuse the same
 * structure with facts taken from their own content files.
 *
 * Like notifyInquiry, this never throws: the signup is already stored, so a
 * mail failure must not change what the visitor sees.
 */

type Program = {
  name: string;
  /** Subject is "You're on the {name} list". */
  intro: string;
  about: string;
  next: string;
  pageUrl: string;
};

const SITE = "https://wearebcc.org";

const PROGRAMS: Record<string, Program> = {
  "signup-v01-beyond-ready": {
    name: "Field Ready",
    intro: "You're on the list for the January cohort.",
    about:
      "Field Ready is eight free weeks. You bring a real task from your work, and you leave having built one thing that makes it better and knowing how to judge what AI hands you.",
    next:
      "We'll email you when enrollment opens, with the dates and how to claim your seat. Until then there's nothing you need to do. If you want to look around, the program page has the weekly plan and the questions people ask most.",
    pageUrl: `${SITE}/en/field-ready`,
  },
  "signup-v01-beyond-the-game": {
    name: "Beyond the Game",
    intro: "You're on the list for the next cohort.",
    about:
      "Beyond the Game is for athletes thinking about what is next, in the off-season or a new career. It is free to learners, with certifications, career coaching, and people who have made the same move.",
    next:
      "We'll email you when the next cohort opens, with the dates and how to claim your seat. We're aiming for the first quarter of 2027, and we'll share exact dates once they're confirmed. Until then there's nothing you need to do. If you want to look around, the program page has how it works and the questions people ask most.",
    pageUrl: `${SITE}/en/beyond-the-game`,
  },
  "signup-v01-beyond-the-music": {
    name: "Beyond the Music",
    intro: "You're on the list for the next cohort.",
    about:
      "Beyond the Music is AI education for the people who power entertainment, so they can grow their careers and help shape the technology instead of being shaped by it. It is free to learners.",
    next:
      "We'll email you when the next cohort opens. The dates aren't set yet, and we'll share them as soon as they are. Until then there's nothing you need to do. If you want to look around, the program page has more about the program.",
    pageUrl: `${SITE}/en/beyond-the-music`,
  },
};

/** The program for a source tag, or undefined when no confirmation applies. */
export function waitlistProgram(source: string): Program | undefined {
  return PROGRAMS[source];
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export type WaitlistEmail = { subject: string; html: string; text: string };

export function renderWaitlistEmail(
  program: Program,
  firstName: string,
  replyTo: string,
  /** The signed one-click link. Without it (no secret configured) the footer falls back to asking for a reply. */
  unsubscribeUrl?: string | null,
): WaitlistEmail {
  const hi = `Hi ${firstName.trim() || "there"},`;
  const lead = `Thanks for signing up for ${program.name}. ${program.intro}`;
  const why = `You got this because you signed up for the ${program.name} list at wearebcc.org.`;
  const unsub = unsubscribeUrl
    ? `Don't want these emails?`
    : `To unsubscribe, reply to this email with the word unsubscribe and we will take you off.`;

  const text = [
    hi,
    lead,
    program.about,
    program.next,
    `Program page: ${program.pageUrl}`,
    "Beyond Code Collective",
    "--",
    unsubscribeUrl ? `${why} ${unsub} Unsubscribe in one click: ${unsubscribeUrl}` : `${why} ${unsub}`,
  ].join("\n\n");

  const p = `margin:0 0 18px;font-size:17px;line-height:1.6;color:#1a1a1a;`;
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>You're on the ${esc(program.name)} list</title></head>
<body style="margin:0;padding:0;background:#f4f1ea;-webkit-text-size-adjust:100%;">
<div style="max-width:560px;margin:0 auto;padding:32px 20px;font-family:Georgia,'Times New Roman',serif;">
<p style="${p}">${esc(hi)}</p>
<p style="${p}">${esc(lead)}</p>
<p style="${p}">${esc(program.about)}</p>
<p style="${p}">${esc(program.next)}</p>
<p style="${p}"><a href="${esc(program.pageUrl)}" style="color:#1a1a1a;font-weight:bold;">See the ${esc(program.name)} page</a></p>
<p style="${p}margin-top:28px;">Beyond Code Collective</p>
<hr style="border:0;border-top:1px solid #d6d0c2;margin:28px 0 16px;">
<p style="margin:0;font-size:13px;line-height:1.5;color:#5c574c;">${esc(why)} ${unsubscribeUrl ? `${esc(unsub)} <a href="${esc(unsubscribeUrl)}" style="color:#5c574c;text-decoration:underline;">Unsubscribe in one click</a>.` : esc(unsub)}</p>
</div></body></html>`;

  return { subject: `You're on the ${program.name} list`, html, text };
}

/** "Name <a@b.c>" or "a@b.c" to the bare address. */
function addressOf(from: string): string {
  const m = from.match(/<([^>]+)>/);
  return (m ? m[1] : from).trim();
}

type Sender = { emails: { send: (msg: Record<string, unknown>) => Promise<{ error: unknown }> } };

export async function sendWaitlistConfirmation(
  lead: { email: string; firstName: string; source: string },
  /** Tests pass a fake Resend client. */
  client?: Sender,
) {
  const program = waitlistProgram(lead.source);
  if (!program) return;

  const base = process.env.CONTACT_NOTIFY_FROM;
  const apiKey = process.env.CONTACT_NOTIFY_RESEND_KEY || process.env.RESEND_API_KEY;
  if (!base || !apiKey) {
    console.warn(
      `WAITLIST_EMAIL_SKIPPED source=${lead.source} reason=${!base ? "CONTACT_NOTIFY_FROM unset" : "no Resend key"}`,
    );
    return;
  }
  // Same verified domain as the staff notices, with a name people recognise.
  const from = `Beyond Code Collective <${addressOf(base)}>`;
  // The inbox the contact page already publishes, unless a team inbox is set.
  const replyTo = process.env.WAITLIST_REPLY_TO || "info@wearebcc.org";
  const { subject, html, text } = renderWaitlistEmail(program, lead.firstName, replyTo, unsubscribePageUrl(lead.email));
  // Gmail's own unsubscribe button posts to the one-click URL. The mailto stays as the fallback.
  const postUrl = unsubscribePostUrl(lead.email);
  const headers: Record<string, string> = postUrl
    ? {
        "List-Unsubscribe": `<${postUrl}>, <mailto:${replyTo}?subject=unsubscribe>`,
        "List-Unsubscribe-Post": "List-Unsubscribe=One-Click",
      }
    : { "List-Unsubscribe": `<mailto:${replyTo}?subject=unsubscribe>` };

  try {
    const resend: Sender = client ?? (new Resend(apiKey) as unknown as Sender);
    const { error } = await resend.emails.send({
      from,
      to: lead.email,
      replyTo,
      subject,
      html,
      text,
      headers,
    });
    if (error) {
      console.error(`WAITLIST_EMAIL_FAILED source=${lead.source}`, error);
      return;
    }
    console.log(`WAITLIST_EMAIL_SENT source=${lead.source}`);
  } catch (err) {
    console.error(`WAITLIST_EMAIL_FAILED source=${lead.source}`, err);
  }
}

/** True when this email already has a row for this source tag. */
async function defaultHasPrior(email: string, source: string): Promise<boolean> {
  // Loaded here so the pure parts of this file stay importable in plain node tests.
  const { ensureTables } = await import("@/lib/db");
  await ensureTables();
  const { rows } = await sql`SELECT 1 FROM subscribers WHERE email = ${email} AND source = ${source} LIMIT 1`;
  return rows.length > 0;
}

/**
 * Once per email and program. Call BEFORE the new row is inserted, so any
 * existing row means they signed up earlier. A details-only follow-up post
 * (details_update) never sends. If the lookup fails we skip: a missed
 * confirmation is better than a duplicate one.
 */
export async function shouldSendWaitlist(
  lead: { email: string; source: string },
  opts: { detailsUpdate?: boolean; hasPrior?: (email: string, source: string) => Promise<boolean> } = {},
): Promise<boolean> {
  if (!waitlistProgram(lead.source) || opts.detailsUpdate) return false;
  try {
    return !(await (opts.hasPrior ?? defaultHasPrior)(lead.email, lead.source));
  } catch (err) {
    console.error(`WAITLIST_EMAIL_DEDUPE_FAILED source=${lead.source}`, err);
    return false;
  }
}
