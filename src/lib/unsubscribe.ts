import crypto from "node:crypto";

/**
 * One-click unsubscribe for the emails we send ourselves.
 *
 * The link carries the address and an HMAC of it, so nobody can unsubscribe
 * someone else by guessing a URL, and nothing needs storing to check it.
 * The key is UNSUBSCRIBE_SECRET. Rotating it kills every link already sent,
 * so treat it like a permanent secret.
 */

export const SITE = "https://wearebcc.org";

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64url");
const unb64 = (s: string) => Buffer.from(s, "base64url").toString("utf8");

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

function mac(secret: string, email: string): string {
  // A fixed prefix keeps this signature from being reusable for any other HMAC use of the same key.
  return crypto.createHmac("sha256", secret).update(`unsubscribe:v1:${normalizeEmail(email)}`).digest("base64url");
}

/** The signed pair for one address, or null when no secret is configured. */
export function signUnsubscribe(email: string, secret = process.env.UNSUBSCRIBE_SECRET): { e: string; t: string } | null {
  if (!secret) return null;
  return { e: b64(normalizeEmail(email)), t: mac(secret, email) };
}

/** The address a token vouches for, or null when it is missing, malformed or forged. */
export function verifyUnsubscribe(
  e: string | null | undefined,
  t: string | null | undefined,
  secret = process.env.UNSUBSCRIBE_SECRET,
): string | null {
  if (!secret || !e || !t || e.length > 500 || t.length > 100) return null;
  let email: string;
  try {
    email = unb64(e);
  } catch {
    return null;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  const want = Buffer.from(mac(secret, email));
  const got = Buffer.from(t);
  if (want.length !== got.length || !crypto.timingSafeEqual(want, got)) return null;
  return normalizeEmail(email);
}

/** The page a person lands on from the email. A GET there never unsubscribes. */
export function unsubscribePageUrl(email: string, secret?: string): string | null {
  const s = signUnsubscribe(email, secret);
  return s ? `${SITE}/en/unsubscribe?e=${s.e}&t=${s.t}` : null;
}

/** The URL mail clients POST to for one-click unsubscribe (RFC 8058). */
export function unsubscribePostUrl(email: string, secret?: string): string | null {
  const s = signUnsubscribe(email, secret);
  return s ? `${SITE}/api/unsubscribe?e=${s.e}&t=${s.t}` : null;
}

export type UnsubscribeDeps = {
  /** Sets the person to unsubscribed in the Mailchimp audience. A person Mailchimp has never heard of counts as done. */
  mailchimp: (email: string) => Promise<void>;
  /** Marks every row for the address in the subscribers table. */
  database: (email: string) => Promise<void>;
};

/** Both stores are attempted even if one fails, so a Mailchimp outage still records the choice. */
export async function performUnsubscribe(email: string, deps: UnsubscribeDeps = defaultDeps): Promise<{ ok: boolean }> {
  const results = await Promise.allSettled([deps.database(email), deps.mailchimp(email)]);
  for (const r of results) {
    if (r.status === "rejected") console.error("UNSUBSCRIBE_STEP_FAILED", r.reason);
  }
  return { ok: results.every((r) => r.status === "fulfilled") };
}

const defaultDeps: UnsubscribeDeps = {
  async database(email) {
    const { sql } = await import("@vercel/postgres");
    const { ensureTables } = await import("@/lib/db");
    await ensureTables();
    await sql`UPDATE subscribers SET unsubscribed_at = NOW() WHERE lower(email) = ${email} AND unsubscribed_at IS NULL`;
  },
  async mailchimp(email) {
    if (!process.env.MAILCHIMP_API_KEY || !process.env.MAILCHIMP_SERVER_PREFIX || !process.env.MAILCHIMP_AUDIENCE_ID) {
      throw new Error("Mailchimp is not configured");
    }
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const mailchimp = require("@mailchimp/mailchimp_marketing");
    mailchimp.setConfig({ apiKey: process.env.MAILCHIMP_API_KEY, server: process.env.MAILCHIMP_SERVER_PREFIX });
    const hash = crypto.createHash("md5").update(email).digest("hex");
    try {
      await mailchimp.lists.updateListMember(process.env.MAILCHIMP_AUDIENCE_ID, hash, { status: "unsubscribed" });
    } catch (err) {
      if ((err as { status?: number }).status === 404) return;
      throw err;
    }
  },
};
