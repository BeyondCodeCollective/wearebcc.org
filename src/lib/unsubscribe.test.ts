import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { performUnsubscribe, signUnsubscribe, unsubscribePageUrl, unsubscribePostUrl, verifyUnsubscribe } from "./unsubscribe.ts";
import { renderWaitlistEmail, sendWaitlistConfirmation, waitlistProgram } from "./waitlist-email.ts";

const SECRET = "test-secret-value";

describe("signed unsubscribe token", () => {
  it("round trips and normalizes case", () => {
    const s = signUnsubscribe("Sam@Example.com", SECRET)!;
    assert.equal(verifyUnsubscribe(s.e, s.t, SECRET), "sam@example.com");
  });
  it("rejects a tampered address, tampered signature, wrong key and missing parts", () => {
    const s = signUnsubscribe("sam@example.com", SECRET)!;
    const other = signUnsubscribe("eve@example.com", SECRET)!;
    assert.equal(verifyUnsubscribe(other.e, s.t, SECRET), null);
    assert.equal(verifyUnsubscribe(s.e, s.t.slice(0, -2) + "xx", SECRET), null);
    assert.equal(verifyUnsubscribe(s.e, s.t, "another-secret"), null);
    assert.equal(verifyUnsubscribe(s.e, "", SECRET), null);
    assert.equal(verifyUnsubscribe(null, s.t, SECRET), null);
    assert.equal(verifyUnsubscribe("!!!", "x", SECRET), null);
  });
  it("issues nothing without a secret", () => {
    assert.equal(signUnsubscribe("a@b.co", ""), null);
    assert.equal(unsubscribePageUrl("a@b.co", ""), null);
    assert.equal(verifyUnsubscribe("a", "b", ""), null);
  });
  it("builds production URLs", () => {
    assert.match(unsubscribePageUrl("a@b.co", SECRET)!, /^https:\/\/wearebcc\.org\/en\/unsubscribe\?e=[\w-]+&t=[\w-]+$/);
    assert.match(unsubscribePostUrl("a@b.co", SECRET)!, /^https:\/\/wearebcc\.org\/api\/unsubscribe\?e=/);
  });
});

describe("performUnsubscribe", () => {
  it("updates Mailchimp and the database", async () => {
    const calls: string[] = [];
    const r = await performUnsubscribe("a@b.co", {
      mailchimp: async (e) => void calls.push(`mc:${e}`),
      database: async (e) => void calls.push(`db:${e}`),
    });
    assert.deepEqual(r, { ok: true });
    assert.deepEqual(calls.sort(), ["db:a@b.co", "mc:a@b.co"]);
  });
  it("still records in the database when Mailchimp fails, and reports failure", async () => {
    let db = 0;
    const quiet = console.error;
    console.error = () => {};
    try {
      const r = await performUnsubscribe("a@b.co", {
        mailchimp: async () => { throw new Error("down"); },
        database: async () => void db++,
      });
      assert.deepEqual(r, { ok: false });
      assert.equal(db, 1);
    } finally {
      console.error = quiet;
    }
  });
});

describe("confirmation email unsubscribe", () => {
  const lead = { email: "a@b.co", firstName: "Sam", source: "signup-v01-beyond-ready" };
  const env = () => {
    process.env.CONTACT_NOTIFY_FROM = "BCC Website <noreply@mail.example.io>";
    process.env.RESEND_API_KEY = "re_test";
    delete process.env.WAITLIST_REPLY_TO;
  };

  it("sends one-click headers and a link when the secret is set", async () => {
    env();
    process.env.UNSUBSCRIBE_SECRET = SECRET;
    const sent: Record<string, unknown>[] = [];
    await sendWaitlistConfirmation(lead, { emails: { send: async (m) => (sent.push(m), { error: null }) } });
    const h = sent[0].headers as Record<string, string>;
    assert.match(h["List-Unsubscribe"], /^<https:\/\/wearebcc\.org\/api\/unsubscribe\?e=[\w-]+&t=[\w-]+>, <mailto:info@wearebcc\.org\?subject=unsubscribe>$/);
    assert.equal(h["List-Unsubscribe-Post"], "List-Unsubscribe=One-Click");
    assert.match(sent[0].html as string, /href="https:\/\/wearebcc\.org\/en\/unsubscribe\?e=/);
    assert.match(sent[0].text as string, /https:\/\/wearebcc\.org\/en\/unsubscribe\?e=/);
    assert.ok(!/reply to this email/i.test((sent[0].html as string) + (sent[0].text as string)));
    delete process.env.UNSUBSCRIBE_SECRET;
  });

  it("falls back to the reply line and mailto header without a secret", async () => {
    env();
    delete process.env.UNSUBSCRIBE_SECRET;
    const sent: Record<string, unknown>[] = [];
    await sendWaitlistConfirmation(lead, { emails: { send: async (m) => (sent.push(m), { error: null }) } });
    const h = sent[0].headers as Record<string, string>;
    assert.equal(h["List-Unsubscribe"], "<mailto:info@wearebcc.org?subject=unsubscribe>");
    assert.equal(h["List-Unsubscribe-Post"], undefined);
  });

  it("has no em dashes or Forte in the footer", () => {
    const e = renderWaitlistEmail(waitlistProgram("signup-v01-beyond-ready")!, "Sam", "x@y.z", "https://wearebcc.org/en/unsubscribe?e=a&t=b");
    assert.ok(!(e.html + e.text).includes("—"));
    assert.ok(!/forte/i.test(e.html + e.text));
  });
});
