/**
 * Local only: checks that reads and cache rebuilds are per site (#234).
 * Run after `sh scripts/reset-local-cms.sh` and `npx payload run src/payload/seed-bgc.ts`:
 *   DATABASE_URI=postgres://localhost:5432/<db> npx payload run src/payload/check-site-reads.ts
 * Exits 1 on a failure. Refuses to run against anything but a localhost database.
 */
import { getPayload } from "payload";
import config from "../payload.config";
import { loadPage } from "../v01/lib/cms";
import { rebuildsFor } from "./sites";

const dbUrl = process.env.DATABASE_URI || process.env.PAYLOAD_DATABASE_URL || "";
if (!/^postgres(ql)?:\/\/([^@]*@)?(localhost|127\.0\.0\.1)[:/]/.test(dbUrl)) {
  console.error("check-site-reads only runs against a localhost database.");
  process.exit(1);
}

let failed = 0;
const check = (name: string, ok: boolean) => {
  console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
  if (!ok) failed++;
};
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

// Rebuild rules: pure, no database needed.
const pub = (site: string, slug = "x") => ({ site, slug, _status: "published" });
const pages = (d: { slug?: string | null }) => [`/${d.slug}`];
check("bgc publish rebuilds bgc only", same(rebuildsFor(pub("bgc"), null, pages), [{ site: "bgc", paths: ["/x"] }]));
check("bcc publish rebuilds bcc only", same(rebuildsFor(pub("bcc"), null, pages), [{ site: "bcc", paths: ["/x"] }]));
check("bgc publish without paths rebuilds all of bgc", same(rebuildsFor(pub("bgc"), null), [{ site: "bgc" }]));
check("bgc unpublish rebuilds all of bgc", same(rebuildsFor({ site: "bgc", _status: "draft" }, pub("bgc")), [{ site: "bgc" }]));
check("slug change rebuilds old and new on its own site", same(rebuildsFor(pub("bgc", "b"), pub("bgc", "a"), pages), [{ site: "bgc", paths: ["/b", "/a"] }]));
check("moving bcc to bgc rebuilds both sites", same(rebuildsFor(pub("bgc"), pub("bcc"), pages), [{ site: "bcc" }, { site: "bgc", paths: ["/x"] }]));
check("an unknown site rebuilds nothing", rebuildsFor(pub("other"), null, pages).length === 0);

// Reads: the same slug on two sites resolves to its own site's page.
const payload = await getPayload({ config });
// A throwaway published page on bgc, removed again at the end so the other local checks still find their seed.
const probe = await payload.create({ collection: "pages", data: { title: "BGC probe", site: "bgc", slug: "probe-234", _status: "published" } });
const bgc = await loadPage("probe-234", "en", "bgc");
const onBcc = await loadPage("probe-234", "en");
check("loadPage(bgc) returns the bgc page", typeof bgc === "object" && bgc.title === "BGC probe");
check("the same slug on the default site is missing", onBcc === "missing");
check("the bcc home still loads on the default site", typeof (await loadPage("home", "en")) === "object");
await payload.delete({ collection: "pages", id: probe.id });

console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
