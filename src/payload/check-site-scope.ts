/**
 * Checks that site scoping holds, through the Local API with access rules on.
 * Run src/payload/seed-bgc.ts first. Run: npx payload run src/payload/check-site-scope.ts
 * Writes only one throwaway bgc page, and deletes it. Exits 1 if any check fails.
 */
import { getPayload, type PayloadRequest } from "payload";
import config from "../payload.config";

const BGC_EDITOR_EMAIL = "bgc-editor@example.com"; // seed-bgc.ts makes this account
const payload = await getPayload({ config });
type User = NonNullable<PayloadRequest["user"]>;

const bgcUser = (await payload.find({ collection: "users", where: { email: { equals: BGC_EDITOR_EMAIL } }, limit: 1 })).docs[0];
if (!bgcUser) throw new Error("No bgc editor. Run src/payload/seed-bgc.ts first.");
// An editor that is really an admin (the first account on an empty database is made one) passes nothing here.
if (bgcUser.role !== "editor") throw new Error(`${BGC_EDITOR_EMAIL} is ${bgcUser.role}, not an editor: re-run seed-bgc.ts.`);
const bgc = { ...bgcUser, collection: "users" } as User;
const bcc = { id: -1, email: "bcc-check@example.com", role: "editor", sites: ["bcc"], collection: "users" } as unknown as User;
const admin = { id: -2, email: "admin-check@example.com", role: "admin", sites: [], collection: "users" } as unknown as User;

const as = (user: User | null) => ({ user: user ?? undefined, overrideAccess: false, depth: 0 });
const pages = (user: User | null, where = {}) => payload.find({ collection: "pages", where, limit: 500, draft: true, ...as(user) });
const throws = async (run: () => Promise<unknown>) => run().then(() => false, () => true);

const bccHome = (await payload.find({ collection: "pages", where: { site: { equals: "bcc" }, slug: { equals: "home" } }, limit: 1 })).docs[0];
const bgcHome = (await payload.find({ collection: "pages", where: { site: { equals: "bgc" }, slug: { equals: "home" } }, limit: 1, draft: true })).docs[0];
if (!bccHome || !bgcHome) throw new Error("Need both homes: run seed.ts and seed-bgc.ts.");

const results: Array<[string, boolean]> = [];
const check = (name: string, ok: boolean) => results.push([name, ok]);

const bgcSees = await pages(bgc);
check("bgc editor lists only bgc pages", bgcSees.docs.length > 0 && bgcSees.docs.every((p) => p.site === "bgc"));
check("bgc editor sees the bgc home draft", bgcSees.docs.some((p) => p.id === bgcHome.id));
check("bgc editor can't find bcc pages by filter", (await pages(bgc, { site: { equals: "bcc" } })).totalDocs === 0);
check("bgc editor can't read the bcc home by id", await throws(() => payload.findByID({ collection: "pages", id: bccHome.id, ...as(bgc) })));
check("bcc editor doesn't see the bgc home", !(await pages(bcc)).docs.some((p) => p.id === bgcHome.id));
check("the public can't read the bgc draft", !(await pages(null)).docs.some((p) => p.id === bgcHome.id));
check("admin sees both sites", new Set((await pages(admin)).docs.map((p) => p.site)).size === 2);

const versions = await payload.findVersions({ collection: "pages", limit: 500, ...as(bgc) });
check("bgc editor sees only bgc versions", versions.docs.every((v) => v.version.site === "bgc"));

check("bgc editor can't edit the bcc home", await throws(() => payload.update({ collection: "pages", id: bccHome.id, data: { title: "x" }, draft: true, ...as(bgc) })));
check("bgc editor can't move a bgc page to bcc", await throws(() => payload.update({ collection: "pages", id: bgcHome.id, data: { site: "bcc" }, draft: true, ...as(bgc) })));
check("bgc editor can't create a bcc page", await throws(() => payload.create({ collection: "pages", data: { title: "x", site: "bcc", slug: "scope-check-bcc" }, draft: true, ...as(bgc) })));
check("bgc editor can't delete the bcc home", await throws(() => payload.delete({ collection: "pages", id: bccHome.id, ...as(bgc) })));

const temp = await payload.create({ collection: "pages", data: { title: "Scope check", slug: "scope-check-tmp" }, draft: true, ...as(bgc) });
check("a bgc editor's new page lands on bgc", temp.site === "bgc");
check("bgc editor can delete their own page", !(await throws(() => payload.delete({ collection: "pages", id: temp.id, ...as(bgc) }))));

for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
const failed = results.filter(([, ok]) => !ok).length;
console.log(failed ? `${failed} failed` : "all passed");
process.exit(failed ? 1 : 0);
