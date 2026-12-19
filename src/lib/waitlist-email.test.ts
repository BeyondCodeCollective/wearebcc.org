import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { renderWaitlistEmail, sendWaitlistConfirmation, shouldSendWaitlist, waitlistProgram } from "./waitlist-email.ts";

describe("waitlist confirmation email", () => {
  it("applies only to program waitlist tags", () => {
    assert.ok(waitlistProgram("signup-v01-beyond-ready"));
    assert.ok(waitlistProgram("signup-v01-beyond-the-game"));
    assert.equal(waitlistProgram("signup-v01"), undefined);
    assert.equal(waitlistProgram("contact-modal"), undefined);
  });

  it("uses the approved Field Ready copy", () => {
    const e = renderWaitlistEmail(waitlistProgram("signup-v01-beyond-ready")!, "Sam", "info@wearebcc.org");
    assert.equal(e.subject, "You're on the Field Ready list");
    assert.match(e.text, /^Hi Sam,/);
    assert.match(e.text, /Thanks for signing up for Field Ready\. You're on the list for the January cohort\./);
    assert.match(e.text, /Field Ready is eight free weeks\./);
    assert.match(e.text, /Beyond Code Collective/);
    assert.match(e.html, /unsubscribe/);
  });

  it("falls back to 'there', escapes the name and has no em dashes", () => {
    for (const tag of ["signup-v01-beyond-ready", "signup-v01-beyond-the-game", "signup-v01-beyond-the-music"]) {
      const e = renderWaitlistEmail(waitlistProgram(tag)!, "", "x@y.z");
      assert.match(e.text, /^Hi there,/);
      assert.ok(!(e.html + e.text).includes("—"));
      assert.ok(!/forte/i.test(e.html + e.text));
    }
    const x = renderWaitlistEmail(waitlistProgram("signup-v01-beyond-ready")!, "<b>", "x@y.z");
    assert.ok(!x.html.includes("<b>"));
  });
});

describe("sendWaitlistConfirmation", () => {
  const env = () => {
    process.env.CONTACT_NOTIFY_FROM = "BCC Website <noreply@mail.example.io>";
    process.env.RESEND_API_KEY = "re_test";
    delete process.env.WAITLIST_REPLY_TO;
  };
  const lead = { email: "a@b.co", firstName: "Sam", source: "signup-v01-beyond-ready" };

  it("sends from the people-facing name with a reply-to", async () => {
    env();
    const sent: Record<string, unknown>[] = [];
    await sendWaitlistConfirmation(lead, { emails: { send: async (m) => (sent.push(m), { error: null }) } });
    assert.equal(sent.length, 1);
    assert.equal(sent[0].from, "Beyond Code Collective <noreply@mail.example.io>");
    assert.equal(sent[0].to, "a@b.co");
    assert.equal(sent[0].replyTo, "info@wearebcc.org");
    assert.ok(sent[0].html && sent[0].text);
  });

  it("does not send for other sources", async () => {
    env();
    let n = 0;
    await sendWaitlistConfirmation({ ...lead, source: "contact-modal" }, { emails: { send: async () => (n++, { error: null }) } });
    assert.equal(n, 0);
  });

  it("never throws when Resend errors or rejects", async () => {
    env();
    const quiet = console.error;
    console.error = () => {};
    try {
      await sendWaitlistConfirmation(lead, { emails: { send: async () => ({ error: { message: "bad" } }) } });
      await sendWaitlistConfirmation(lead, { emails: { send: async () => { throw new Error("down"); } } });
    } finally {
      console.error = quiet;
    }
  });
});

describe("shouldSendWaitlist", () => {
  const lead = { email: "a@b.co", source: "signup-v01-beyond-ready" };
  const none = async () => false;
  const seen = async () => true;

  it("sends the first time", async () => {
    assert.equal(await shouldSendWaitlist(lead, { hasPrior: none }), true);
  });
  it("skips a details_update post", async () => {
    assert.equal(await shouldSendWaitlist(lead, { detailsUpdate: true, hasPrior: none }), false);
  });
  it("skips when the same email already signed up with the same source", async () => {
    assert.equal(await shouldSendWaitlist(lead, { hasPrior: seen }), false);
  });
  it("checks the pair: a different source still sends", async () => {
    const hasPrior = async (_e: string, s: string) => s === "signup-v01-beyond-ready";
    assert.equal(await shouldSendWaitlist({ ...lead, source: "signup-v01-beyond-the-game" }, { hasPrior }), true);
  });
  it("skips when the lookup fails", async () => {
    const quiet = console.error;
    console.error = () => {};
    try {
      assert.equal(await shouldSendWaitlist(lead, { hasPrior: async () => { throw new Error("db"); } }), false);
    } finally {
      console.error = quiet;
    }
  });
  it("ignores other sources", async () => {
    assert.equal(await shouldSendWaitlist({ ...lead, source: "contact-modal" }, { hasPrior: none }), false);
  });
});
