import assert from "node:assert/strict";
import { beforeEach, describe, it } from "node:test";
import { coverUrl, learnHref, rehostLearn, fetchLxpEvents, forgetLastGood, learnEventsUrl, learnHost, parsePayload, signInUrl, signUpUrl } from "./lxp-events.ts";

const item = (over: Record<string, unknown> = {}) => ({
  slug: "lab",
  title: "Beyond Lab",
  description: "A live workshop.",
  starts_at: "2026-12-20T17:00:00.000Z",
  timezone: "America/New_York",
  register_url: "https://learn.wearebcc.org/events/lab/register",
  ...over,
});

const json = (body: unknown, status = 200) => async () => new Response(JSON.stringify(body), { status });

describe("fetchLxpEvents", () => {
  beforeEach(forgetLastGood);

  it("returns parsed events and asks the feed for the brand", async () => {
    let asked = "";
    const result = await fetchLxpEvents({
      brand: "bgc",
      when: "upcoming",
      fetcher: (async (url: string) => {
        asked = url;
        return new Response(JSON.stringify({ events: [item()] }));
      }) as unknown as typeof fetch,
    });
    assert.equal(result.ok, true);
    assert.equal(result.events[0].slug, "lab");
    assert.match(asked, /\/api\/public\/events\?brand=bgc&when=upcoming&limit=50$/);
  });

  it("builds a learn-host register_url when the feed gives none or a non-https one", () => {
    const [none, apex] = parsePayload([item({ register_url: undefined }), item({ slug: "b", register_url: "http://bccacademy.io/x" })], "bgc")!;
    assert.equal(none.register_url, "https://bccacademy.io/events/lab/register");
    assert.equal(apex.register_url, "https://bccacademy.io/events/b/register");
  });

  it("falls back to an empty list on a timeout", async () => {
    const result = await fetchLxpEvents({
      brand: "bcc",
      when: "upcoming",
      fetcher: (async () => {
        throw new DOMException("The operation timed out.", "TimeoutError");
      }) as unknown as typeof fetch,
    });
    assert.deepEqual(result, { events: [], ok: false });
  });

  it("keeps the last good copy when the feed then fails", async () => {
    await fetchLxpEvents({ brand: "bcc", when: "upcoming", fetcher: json([item()]) as unknown as typeof fetch });
    const result = await fetchLxpEvents({ brand: "bcc", when: "upcoming", fetcher: json({}, 503) as unknown as typeof fetch });
    assert.equal(result.ok, false);
    assert.equal(result.events.length, 1);
  });

  it("treats a payload with no events list as a failure", async () => {
    const result = await fetchLxpEvents({ brand: "bcc", when: "past", fetcher: json({ error: "nope" }) as unknown as typeof fetch });
    assert.deepEqual(result, { events: [], ok: false });
  });

  it("drops items missing a title, slug or a real date and keeps the rest", () => {
    const events = parsePayload([item(), item({ title: "" }), item({ slug: null }), item({ starts_at: "soon" }), "junk", null], "bcc")!;
    assert.equal(events.length, 1);
  });
});

describe("coverUrl", () => {
  it("resolves a feed path against the feed host", () => {
    assert.equal(coverUrl("/images/events/labs.jpg", "https://bccacademy.io"), "https://bccacademy.io/images/events/labs.jpg");
  });
  it("keeps an https address and drops anything else", () => {
    assert.equal(coverUrl("https://cdn.example.com/a.jpg", "https://bccacademy.io"), "https://cdn.example.com/a.jpg");
    assert.equal(coverUrl("//evil.example/a.jpg", "https://bccacademy.io"), null);
    assert.equal(coverUrl(null, "https://bccacademy.io"), null);
  });
});

it("learnHost falls back to bccacademy.io and honours the per-brand env", () => {
  const prev = { bcc: process.env.LEARN_HOST_BCC, bgc: process.env.LEARN_HOST_BGC };
  delete process.env.LEARN_HOST_BCC;
  delete process.env.LEARN_HOST_BGC;
  assert.equal(learnHost("bcc"), "https://learn.wearebcc.org");
  assert.equal(learnHost("bgc"), "https://bccacademy.io");
  process.env.LEARN_HOST_BGC = "https://learn.wearebgc.org/";
  process.env.LEARN_HOST_BCC = "http://not-https.example";
  assert.equal(learnHost("bgc"), "https://learn.wearebgc.org");
  assert.equal(learnHost("bcc"), "https://learn.wearebcc.org");
  assert.equal(signInUrl("bgc"), "https://learn.wearebgc.org/login");
  assert.equal(signUpUrl("bcc"), "https://learn.wearebcc.org/signup?next=/library");
  assert.equal(learnEventsUrl("bgc"), "https://learn.wearebgc.org/events");
  process.env.LEARN_HOST_BCC = prev.bcc ?? "";
  process.env.LEARN_HOST_BGC = prev.bgc ?? "";
});

describe("learn host rewrite", () => {
  it("moves feed and CMS learn.* links to learnHost, keeping path and query", () => {
    delete process.env.LEARN_HOST_BCC;
    delete process.env.LEARN_HOST_BGC;
    const [event] = parsePayload([item()], "bcc")!;
    assert.equal(event.register_url, "https://learn.wearebcc.org/events/lab/register");
    assert.equal(learnHref("https://bccacademy.io/events/x/register?a=1#b", "bcc"), "https://learn.wearebcc.org/events/x/register?a=1#b");
    assert.equal(rehostLearn("https://learn.wearebcc.org", "bgc"), "https://bccacademy.io");
    assert.equal(rehostLearn("https://learn.wearebcc.org.evil.com/x", "bcc"), "https://learn.wearebcc.org.evil.com/x");
    assert.equal(rehostLearn("https://example.com/x", "bcc"), "https://example.com/x");
  });

  it("sends the events path to the LXP for bgc only", () => {
    assert.equal(learnHref("/en/events", "bgc"), learnEventsUrl("bgc"));
    assert.equal(learnHref("/en/events", "bcc"), "/en/events");
    assert.equal(learnHref("/es/events", "bcc"), "/es/events");
  });

  it("follows the env switch once the learn hosts are live", () => {
    process.env.LEARN_HOST_BCC = "https://learn.wearebcc.org";
    try {
      assert.equal(rehostLearn("https://learn.wearebcc.org/events/x/register", "bcc"), "https://learn.wearebcc.org/events/x/register");
    } finally {
      delete process.env.LEARN_HOST_BCC;
    }
  });
});

describe("test records", () => {
  it("drops zz-sample events by slug or title", () => {
    const events = parsePayload(
      { events: [item(), item({ slug: "zz-sample-x" }), item({ slug: "other", title: "ZZ Sample: Y" })] },
      "bcc",
    );
    assert.deepEqual(events?.map((e) => e.slug), ["lab"]);
  });
});

describe("event button", () => {
  it("keeps cta_label when cta_url is null", () => {
    const [e] = parsePayload([item({ cta_label: "Join the waitlist", cta_url: null })], "bcc")!;
    assert.equal(e.cta_label, "Join the waitlist");
    assert.equal(e.cta_url, null);
  });
  it("keeps an https cta_url and drops an unsafe one", () => {
    const [ok, bad] = parsePayload([item({ cta_label: "Go", cta_url: "https://x.org/a" }), item({ slug: "b", cta_label: "Go", cta_url: "javascript:1" })], "bcc")!;
    assert.equal(ok.cta_url, "https://x.org/a");
    assert.equal(bad.cta_url, null);
    assert.equal(bad.cta_label, "Go");
  });
  it("is null for both when the feed sends neither", () => {
    const [e] = parsePayload([item({ cta_label: null, cta_url: null })], "bcc")!;
    assert.equal(e.cta_label, null);
    assert.equal(e.cta_url, null);
  });
});
