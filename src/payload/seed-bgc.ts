/**
 * Local only: one bgc editor account and one bgc Page draft, to try the per-site scoping.
 * The editor can sign in to /cms and sees bgc documents only.
 * Run: BGC_EDITOR_PASSWORD=... npx payload run src/payload/seed-bgc.ts
 * Without BGC_EDITOR_PASSWORD it makes up a password and prints it. Safe to re-run.
 * On an empty database it first creates a local admin (local-admin@example.com), because the CMS makes the
 * first account ever created an admin: without it the "editor" below would be an admin and see every site.
 * Refuses to run against anything but a localhost database.
 */
import { randomBytes } from "crypto";
import { getPayload } from "payload";
import config from "../payload.config";

const BGC_EDITOR_EMAIL = "bgc-editor@example.com";

const dbUrl = process.env.DATABASE_URI || process.env.PAYLOAD_DATABASE_URL || "";
if (!/^postgres(ql)?:\/\/([^@]*@)?(localhost|127\.0\.0\.1)[:/]/.test(dbUrl)) {
  console.error("seed-bgc only runs against a localhost database.");
  process.exit(1);
}

const payload = await getPayload({ config });

const anyone = await payload.count({ collection: "users" });
if (anyone.totalDocs === 0) {
  const adminPassword = randomBytes(9).toString("base64url");
  await payload.create({ collection: "users", data: { email: "local-admin@example.com", password: adminPassword, role: "admin" } });
  console.log(`local admin: local-admin@example.com / ${adminPassword}`);
}

const password = process.env.BGC_EDITOR_PASSWORD || randomBytes(9).toString("base64url");
const existing = await payload.find({ collection: "users", where: { email: { equals: BGC_EDITOR_EMAIL } }, limit: 1 });
const user = { email: BGC_EDITOR_EMAIL, password, role: "editor" as const, sites: ["bgc" as const] };
if (existing.docs[0]) await payload.update({ collection: "users", id: existing.docs[0].id, data: user });
else await payload.create({ collection: "users", data: user });
const seeded = existing.docs[0] ? await payload.findByID({ collection: "users", id: existing.docs[0].id }) : (await payload.find({ collection: "users", where: { email: { equals: BGC_EDITOR_EMAIL } }, limit: 1 })).docs[0];
if (seeded?.role !== "editor") throw new Error(`${BGC_EDITOR_EMAIL} is ${seeded?.role}, not an editor.`);
console.log(`bgc editor: ${BGC_EDITOR_EMAIL} / ${password}`);

const page = { title: "Black Girls Code", site: "bgc" as const, slug: "home", description: "The wearebgc.org home, a placeholder until its content moves in.", _status: "draft" as const };
const found = await payload.find({ collection: "pages", where: { site: { equals: "bgc" }, slug: { equals: "home" } }, limit: 1, draft: true });
const saved = found.docs[0]
  ? await payload.update({ collection: "pages", id: found.docs[0].id, data: page, draft: true })
  : await payload.create({ collection: "pages", data: page, draft: true });
console.log(`bgc page: ${saved.title} (id ${saved.id}, site ${saved.site}, slug ${saved.slug}, draft)`);
process.exit(0);
