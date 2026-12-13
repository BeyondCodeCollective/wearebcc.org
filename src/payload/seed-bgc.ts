/**
 * Local only: one bgc editor account, the bgc header and footer (from the live wearebgc.org) and an empty published bgc home, so http://bgc.localhost:3000 shows the bgc chrome.
 * The editor can sign in to /cms and sees bgc documents only.
 * Run: BGC_EDITOR_PASSWORD=... npx payload run src/payload/seed-bgc.ts
 * Without BGC_EDITOR_PASSWORD it makes up a password and prints it. Safe to re-run.
 * On an empty database it first creates a local admin (local-admin@example.com), because the CMS makes the
 * first account ever created an admin: without it the "editor" below would be an admin and see every site.
 * Refuses to run against anything but a localhost database.
 */
import { randomBytes } from "crypto";
import path from "path";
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

/**
 * The bgc header and footer, with the nav, links and copy of the live wearebgc.org (read 2026-12-10).
 * One of each per site: found by site and updated, so a re-run changes nothing but what drifted.
 */
const PUBLIC_ASSETS = path.resolve(process.cwd(), "src/payload/seed-assets/bgc");
async function bgcLogo(file: string, alt: string) {
  const found = await payload.find({ collection: "media", where: { source: { equals: `bgc/${file}` } }, limit: 1 });
  if (found.docs[0]) return found.docs[0].id;
  const created = await payload.create({
    collection: "media",
    data: { alt, brand: "bgc", source: `bgc/${file}`, _status: "published" as const },
    filePath: path.join(PUBLIC_ASSETS, file),
  });
  return created.id;
}
async function upsertBgcChrome(collection: "headers" | "footers", data: Record<string, unknown>) {
  const existing = await payload.find({ collection, where: { site: { equals: "bgc" } }, limit: 1, depth: 0 });
  const withSite = { ...data, site: "bgc" as const, _status: "published" as const };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (existing.docs[0]) await payload.update({ collection, id: existing.docs[0].id, data: withSite as any });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  else await payload.create({ collection, data: withSite as any });
}

const DONATE = "https://donorbox.org/blackgirlscode";
await upsertBgcChrome("headers", {
  strip: [],
  logo: await bgcLogo("logo-stack-orange.svg", "Black Girls Code"),
  homeLabel: "Black Girls Code home",
  navLabel: "Main",
  menuLabel: "Menu",
  nav: [
    { label: "Our Programs", href: "https://community.wearebgc.org/events", children: [] },
    { label: "Take Action", href: "/", children: [] },
    { label: "News", href: "/news", children: [] },
    { label: "About Us", href: "/about-us", children: [] },
  ],
  cta: { label: "Give $16 monthly", href: DONATE },
  donate: { label: "Donate", href: DONATE },
  campaign: "16 Years of Girls Who Build",
  languagesLabel: "Language",
  quickLinks: [],
});
await upsertBgcChrome("footers", {
  logo: await bgcLogo("logo-stack-orange.svg", "Black Girls Code"),
  tagline: "Join us in rewriting the code for the future.",
  navLabel: "Footer",
  columns: [
    {
      title: "Menu",
      links: [
        { label: "Home", href: "/" },
        { label: "About Us", href: "/about-us" },
        { label: "Our Team", href: "/team" },
        { label: "Programs", href: "https://www.eventbrite.com/o/black-girls-code-2943822513", external: true },
        { label: "News", href: "/news" },
        { label: "Shop", href: "https://shop.wearebgc.org/", external: true },
        { label: "Code Along", href: "/code-along" },
        { label: "College & Careers Community", href: "https://community.wearebgc.org/", external: true },
        { label: "Connect With Us", href: "/connect-with-us" },
      ],
    },
    {
      title: "Support",
      links: [
        { label: "Careers", href: "/careers" },
        { label: "Terms of Use", href: "/terms-of-use" },
        { label: "Privacy Policy", href: "/privacy-policy" },
      ],
    },
    {
      title: "Follow",
      links: [
        { label: "Facebook", href: "https://www.facebook.com/BlackGirlsCodeOrg/", external: true },
        { label: "Instagram", href: "https://www.instagram.com/blackgirlscode/", external: true },
        { label: "LinkedIn", href: "https://www.linkedin.com/company/black-girls-code/", external: true },
        { label: "TikTok", href: "https://www.tiktok.com/@blackgirlscode", external: true },
        { label: "X", href: "https://x.com/BlackGirlsCode", external: true },
        { label: "YouTube", href: "https://www.youtube.com/user/BlackGirlsCode", external: true },
      ],
    },
  ],
  // The live footer has no phone, email or address, only its donate block; the CMS requires the group, so it carries that block.
  contact: {
    title: "Make a donation",
    phone: { label: "Donate", href: DONATE },
    email: { label: "Connect With Us", href: "/connect-with-us" },
    address: [],
  },
  legal: [{ line: "© 2026 Black Girls Code. All Rights Reserved" }],
});
console.log("bgc header and footer: published");

const page = { title: "Black Girls Code", site: "bgc" as const, slug: "home", description: "The wearebgc.org home, a placeholder until its content moves in.", _status: "published" as const };
const found = await payload.find({ collection: "pages", where: { site: { equals: "bgc" }, slug: { equals: "home" } }, limit: 1 });
const saved = found.docs[0]
  ? await payload.update({ collection: "pages", id: found.docs[0].id, data: page })
  : await payload.create({ collection: "pages", data: page });
console.log(`bgc page: ${saved.title} (id ${saved.id}, site ${saved.site}, slug ${saved.slug}, published)`);
process.exit(0);
