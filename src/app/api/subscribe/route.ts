import { NextRequest, NextResponse } from "next/server";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const mailchimp = require("@mailchimp/mailchimp_marketing");
import crypto from "crypto";
import { englishChoice } from "@/v01/i18n/segment";
import { sql } from "@vercel/postgres";
import { ensureTables } from "@/lib/db";
import { screen } from "@/lib/moderation";
import { notifyInquiry, shouldNotify } from "@/lib/notify";
import { sendWaitlistConfirmation, shouldSendWaitlist } from "@/lib/waitlist-email";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Strip non-digits and ensure E.164 format (+1 prefix for US numbers) */
function formatPhoneE164(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("1") && digits.length === 11) return `+${digits}`;
  if (digits.length === 10) return `+1${digits}`;
  // Already has country code or non-US — prefix with + if missing
  return digits.startsWith("+") ? digits : `+${digits}`;
}

function initMailchimp() {
  if (!process.env.MAILCHIMP_API_KEY || !process.env.MAILCHIMP_SERVER_PREFIX) {
    throw new Error("MAILCHIMP_API_KEY and MAILCHIMP_SERVER_PREFIX are required");
  }
  mailchimp.setConfig({
    apiKey: process.env.MAILCHIMP_API_KEY,
    server: process.env.MAILCHIMP_SERVER_PREFIX,
  });
}

function subscriberHash(email: string): string {
  return crypto.createHash("md5").update(email).digest("hex");
}

type Lead = {
  email: string;
  firstName: string;
  phone: string;
  company: string;
  segment: string;
  source: string;
  zip: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  /** True only when a phone was given and the visitor ticked the texting box. */
  smsConsent: boolean;
  /** Free text from the contact modal. Mailchimp has no merge field for it. */
  message: string;
  ipHash: string | null;
  flagged: boolean;
  flagReason: string | null;
};

/** Hash the caller's IP so abuse can be rate-limited without storing addresses. */
function hashIp(request: NextRequest): string | null {
  const raw =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip")?.trim();
  if (!raw) return null;
  const salt = process.env.IP_HASH_SALT || process.env.DASHBOARD_PASSWORD || "bcc";
  return crypto.createHash("sha256").update(`${salt}:${raw}`).digest("hex");
}

/** Submissions allowed from one address per hour before we stop storing them. */
const RATE_LIMIT_PER_HOUR = 6;

async function isRateLimited(ipHash: string | null): Promise<boolean> {
  if (!ipHash) return false;
  try {
    const { rows } = await sql`
      SELECT COUNT(*)::int AS n FROM subscribers
      WHERE ip_hash = ${ipHash} AND created_at > NOW() - INTERVAL '1 hour'
    `;
    return (rows[0]?.n ?? 0) >= RATE_LIMIT_PER_HOUR;
  } catch {
    // Never let the rate limiter be the reason a real lead is lost.
    return false;
  }
}

/**
 * Write the lead down before anything else can fail.
 *
 * This is the whole point of the file: Mailchimp used to be the only place a
 * submission ever existed, so when its API key was revoked in May 2026 every
 * form on the site failed silently for ~2 months and those people were gone.
 * Postgres is the system of record now; Mailchimp is a sync target.
 */
async function persistLead(lead: Lead): Promise<number | null> {
  try {
    await ensureTables();
    const { rows } = await sql`
      INSERT INTO subscribers (email, first_name, phone, company, segment, source,
                               message, ip_hash, flagged, flag_reason, zip,
                               utm_source, utm_medium, utm_campaign, sms_consent)
      VALUES (${lead.email}, ${lead.firstName || null}, ${lead.phone || null},
              ${lead.company || null}, ${lead.segment || null}, ${lead.source},
              ${lead.message || null}, ${lead.ipHash}, ${lead.flagged},
              ${lead.flagReason}, ${lead.zip || null},
              ${lead.utmSource || null}, ${lead.utmMedium || null},
              ${lead.utmCampaign || null}, ${lead.smsConsent})
      RETURNING id
    `;
    return rows[0].id as number;
  } catch (err) {
    // Both stores are now failing. Log the address itself so the lead is at
    // least recoverable from the log, which is the last line of defence.
    console.error(
      `LEAD_CAPTURE_FAILED source=${lead.source} email=${lead.email} ` +
        // A flagged submission can carry abuse in the name field too.
        `name=${lead.flagged ? "[flagged]" : lead.firstName}`,
      err,
    );
    return null;
  }
}

async function markSynced(id: number | null, error?: string) {
  if (id === null) return;
  try {
    if (error) {
      await sql`UPDATE subscribers SET sync_error = ${error.slice(0, 2000)} WHERE id = ${id}`;
    } else {
      await sql`
        UPDATE subscribers
        SET synced_to_mailchimp = TRUE, synced_at = NOW(), sync_error = NULL
        WHERE id = ${id}
      `;
    }
  } catch (err) {
    console.error("subscribers sync-state update failed", err);
  }
}

/**
 * Tell a broken integration apart from a user's typo.
 *
 * These used to be indistinguishable: every failure returned the same generic
 * message, so a total outage looked exactly like someone mistyping an email
 * and nothing ever surfaced it.
 */
function classify(error: unknown): "auth" | "config" | "member_exists" | "other" {
  const e = error as {
    status?: number;
    message?: string;
    response?: { body?: { detail?: string; title?: string } };
  };
  if (e?.message?.includes("MAILCHIMP_API_KEY")) return "config";
  const detail = (e?.response?.body?.detail || "").toLowerCase();
  if (e?.status === 400 && detail.includes("member exists")) return "member_exists";
  if (e?.status === 401 || e?.status === 403) return "auth";
  return "other";
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { firstName, email, phone, segment, source, company, message, website, zip, city, language, industry } =
    body as Record<string, string | undefined>;
  const { utmSource, utmMedium, utmCampaign, smsConsent } = body as Record<string, unknown>;
  const utm = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 100) : "");

  // Honeypot: a field hidden from people and irresistible to bots. Answer 200
  // so the bot records a success and does not come back to probe why it failed.
  if (typeof website === "string" && website.trim() !== "") {
    return NextResponse.json({ success: true }, { status: 200 });
  }

  const hasEmail = !!email && typeof email === "string" && EMAIL_REGEX.test(email.trim());
  const hasPhone = !!phone && typeof phone === "string" && phone.trim().length >= 10;

  if (!hasEmail && !hasPhone) {
    return NextResponse.json({ error: "Email or phone is required" }, { status: 400 });
  }
  if (!source || typeof source !== "string") {
    return NextResponse.json({ error: "Source is required" }, { status: 400 });
  }

  // Mailchimp requires an email — use a placeholder for phone-only leads
  const cleanEmail = hasEmail
    ? email!.trim().toLowerCase()
    : `phone-${phone!.trim().replace(/\D/g, "")}@placeholder.wearebcc.org`;

  const ipHash = hashIp(request);

  // One address flooding the form. Drop silently: a flooder must not be able
  // to fill the table, and must not learn that they were stopped.
  if (await isRateLimited(ipHash)) {
    console.warn(`SUBSCRIBE_RATE_LIMITED source=${source}`);
    return NextResponse.json({ success: true }, { status: 200 });
  }

  // City, preferred language and industry have no column or Mailchimp field of their
  // own. They ride in the free-text message column, after anything the
  // visitor wrote, so nothing needs a migration. They are not a message, so
  // they must not page a human: see ownMessage below.
  const ownMessage = typeof message === "string" ? message.trim() : "";
  const short = (v: unknown) => (typeof v === "string" ? v.trim().slice(0, 80) : "");
  const details = [
    short(city) && `City: ${short(city)}`,
    short(englishChoice(language)) && `Language: ${short(englishChoice(language))}`,
    short(industry) && `Industry: ${short(industry)}`,
  ]
    .filter(Boolean)
    .join(". ");
  const storedMessage = [ownMessage, details].filter(Boolean).join("\n\n");

  const screening = screen({
    message: storedMessage,
    firstName: typeof firstName === "string" ? firstName : "",
    company: typeof company === "string" ? company : "",
    segment: typeof segment === "string" ? englishChoice(segment) : "",
  });

  const lead: Lead = {
    email: cleanEmail,
    firstName: typeof firstName === "string" ? firstName.trim() : "",
    phone: typeof phone === "string" && phone.trim() ? formatPhoneE164(phone.trim()) : "",
    company: typeof company === "string" ? company.trim() : "",
    segment: typeof segment === "string" ? englishChoice(segment) : "",
    source,
    // Digits only, capped at 10 so ZIP+4 fits and nothing else does.
    zip: typeof zip === "string" ? zip.replace(/\D/g, "").slice(0, 10) : "",
    utmSource: utm(utmSource),
    utmMedium: utm(utmMedium),
    utmCampaign: utm(utmCampaign),
    smsConsent: hasPhone && smsConsent === true,
    message: storedMessage,
    ipHash,
    flagged: screening.blocked,
    flagReason: screening.blocked ? screening.reasons.join(", ") : null,
  };

  // Decide about the confirmation before the new row exists, so any earlier
  // row for this email and source means they were already confirmed.
  const sendConfirmation =
    hasEmail &&
    !screening.blocked &&
    (await shouldSendWaitlist(lead, {
      detailsUpdate: (body as Record<string, unknown>).details_update === true,
    }));

  // 1. Capture first. Never depends on a third party being up.
  const leadId = await persistLead(lead);

  if (screening.blocked) {
    // Reasons only. The text itself is deliberately never logged: the point of
    // screening it is that nobody here has to read it.
    console.warn(
      `SUBSCRIBE_FLAGGED source=${lead.source} reasons=[${screening.reasons.join(", ")}] ` +
        `stored=${leadId !== null ? `subscribers#${leadId}` : "DROPPED"}`,
    );
    // Same response an accepted submission gets. Never confirm to an abuser
    // that they were filtered.
    return NextResponse.json({ success: true }, { status: 200 });
  }

  // Somebody is expecting a reply, so tell a human. Only reached for
  // submissions that cleared screening, so flagged abuse never lands in
  // anyone's inbox. Awaited but never throws: the lead is already stored.
  if (shouldNotify({ ...lead, message: ownMessage })) {
    await notifyInquiry(lead, leadId);
  }

  // Program waitlist signups get a confirmation. Only after the database write
  // succeeded and only to a real address (phone-only leads use a placeholder).
  // Never throws, so it cannot change the response below.
  if (leadId !== null && sendConfirmation) {
    await sendWaitlistConfirmation(lead);
  }

  // Kept as a backstop for when notification is unconfigured or its send fails.
  if (ownMessage) {
    console.log(
      `CONTACT_MESSAGE source=${lead.source} from=${lead.firstName} <${lead.email}> ` +
        `stored=${leadId !== null ? `subscribers#${leadId}` : "LOG ONLY"}\n${lead.message}`,
    );
  }

  // 2. Then sync to Mailchimp. A failure here is ours to retry, not the
  //    visitor's to re-submit — they already gave us their address.
  try {
    initMailchimp();
    await mailchimp.lists.setListMember(
      process.env.MAILCHIMP_AUDIENCE_ID!,
      subscriberHash(cleanEmail),
      {
        email_address: cleanEmail,
        status: "subscribed",
        merge_fields: {
          FNAME: lead.firstName,
          PHONE: lead.phone,
          SOURCE: lead.source,
          SEGMENT: lead.segment,
          ...(lead.zip ? { ZIP: lead.zip } : {}),
          ...(lead.company ? { COMPANY: lead.company } : {}),
        },
      },
    );
    await markSynced(leadId);
    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error: unknown) {
    const kind = classify(error);

    if (kind === "member_exists") {
      await markSynced(leadId);
      return NextResponse.json({ success: true }, { status: 200 });
    }

    if (kind === "auth" || kind === "config") {
      // Loud and specific: this is a broken deployment, not a bad input, and
      // it will keep failing for every visitor until someone rotates the key.
      console.error(
        `MAILCHIMP_CREDENTIALS_INVALID kind=${kind}, every subscribe request is failing. ` +
          `Rotate MAILCHIMP_API_KEY and confirm MAILCHIMP_SERVER_PREFIX matches its suffix. ` +
          `Leads are still being captured in the subscribers table.`,
        error,
      );
    } else {
      console.error(`MAILCHIMP_SYNC_FAILED source=${lead.source}`, error);
    }

    await markSynced(leadId, `${kind}: ${(error as Error)?.message ?? "unknown"}`);

    // We have the person. Only tell them something broke if we truly lost them.
    if (leadId !== null) {
      return NextResponse.json({ success: true, pendingSync: true }, { status: 200 });
    }
    return NextResponse.json(
      { error: "Failed to process subscription. Please try again." },
      { status: 500 },
    );
  }
}
