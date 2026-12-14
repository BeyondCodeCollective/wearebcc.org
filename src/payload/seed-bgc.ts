/**
 * Local only: one bgc editor account, the bgc header and footer (from the live wearebgc.org) and the published bgc home, so http://bgc.localhost:3000 shows the bgc chrome.
 * The editor can sign in to /cms and sees bgc documents only.
 * Run: BGC_EDITOR_PASSWORD=... npx payload run src/payload/seed-bgc.ts
 * Without BGC_EDITOR_PASSWORD it makes up a password and prints it. Safe to re-run.
 * On an empty database it first creates a local admin (local-admin@example.com), because the CMS makes the
 * first account ever created an admin: without it the "editor" below would be an admin and see every site.
 * Refuses to run against anything but a localhost database.
 */
import { randomBytes } from "crypto";
import { mkdtemp, writeFile } from "fs/promises";
import os from "os";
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

/**
 * The bgc home, with the sections, copy and pictures of the live wearebgc.org (read 2026-12-10).
 * Pictures are fetched from the live site's own image host and uploaded as bgc media (needs network); a re-run finds them by source.
 */
async function bgcImage(url: string, alt: string) {
  const source = `bgc/${url.split("/").pop()}`;
  const found = await payload.find({ collection: "media", where: { source: { equals: source } }, limit: 1 });
  if (found.docs[0]) return found.docs[0].id;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const file = path.join(await mkdtemp(path.join(os.tmpdir(), "bgc-")), url.split("/").pop()!);
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  const created = await payload.create({ collection: "media", data: { alt, brand: "bgc", source, _status: "published" as const }, filePath: file });
  return created.id;
}
const SANITY = "https://cdn.sanity.io/images/dbbwy5n2/develop";

const heroPoster = await bgcImage(`${SANITY}/2b831bfbcd57eece6bc51aaaf845be027d313d2e-3182x1762.png`, "Girls building with Black Girls Code");
const workshops = await bgcImage(`${SANITY}/1f0eac58826777104cecbb5fd9445dd43d920cb3-5472x3648.jpg`, "A Black Girls Code workshop");
const volunteer = await bgcImage(`${SANITY}/5e9c3b75132a6d3285977db7688629bb8ae7bb03-1024x682.jpg`, "A Black Girls Code volunteer with a learner");
const codeAlong = await bgcImage(`${SANITY}/19b3560abc1c43d3f08d41a479b6f0f412e1204f-1920x1080.jpg`, "A Code Along lesson");
const whyImage = await bgcImage(`${SANITY}/9f138fd5c0956e53132b74930cfd95ef29d30f36-1092x944.png`, "Coding the Future of Tech, One Girl at a Time");
const supernova = await bgcImage("https://wearebgc.org/supernova/super-nova.webp", "Supernova, the Black Girls Code game on YouTube");
const halo = await bgcImage(`${SANITY}/e9ae691e6d6eaa8f418cded65aec2479e3c87957-1080x1080.jpg`, "Black Girls Code wins gold at the Halo Awards");
const community = await bgcImage(`${SANITY}/823781afac4c09dddee2e03bb09112bdca0e58a6-457x415.png`, "Join BGC's College & Careers Community");

/** One paragraph of Lexical rich text, as News stores a post body. */
const lexical = (text: string) =>
  ({
    root: {
      type: "root", version: 1, direction: "ltr", format: "", indent: 0,
      children: [{ type: "paragraph", version: 1, direction: "ltr", format: "", indent: 0, textFormat: 0, textStyle: "", children: [{ type: "text", text, format: 0, detail: 0, mode: "normal", style: "", version: 1 }] }],
    },
  }) as never;

/** Placeholder stubs with a "Source:" line on live: seeded as drafts (item 37) until BGC confirms rights. */
const NEWS = [
  { slug: "only-2-of-tech-jobs-are-held-by-black-women-cristina-mancini-knows-that-s-unacceptable", title: "Only 2% of tech jobs are held by Black women. Cristina Mancini knows that's unacceptable.", date: "2025-02-24", excerpt: "With Silicon Valley declaring war on DEI, Black Girls Code CEO Cristina Mancini discusses her fight for Black women and girls.", image: `${SANITY}/443c2b01b9b5da81661ee90c12f62d6b18266ed1-1248x702.webp` },
  { slug: "the-future-of-tech-depends-on-who-s-coding-it", title: "The Future Of Tech Depends On Who's Coding It", date: "2025-01-17", excerpt: "In this ESSENCE op-ed, the CEO of Black Girls Code explains why equitable tech innovation depends on who’s in the room.", image: `${SANITY}/5cfbc1eb17443125b5950f3aa19ba1f512963409-1200x900.png` },
  { slug: "black-girls-code-launches-a-free-coding-academy-for-black-girls-ages-7-10", title: "Black Girls Code Launches A Free Coding Academy For Black Girls Ages 7-10", date: "2024-05-01", excerpt: "Black Girls Code is back with another initiative to educate young Black girls about coding.", image: `${SANITY}/1d14e8265bd3fdde4c393ca35752a7e347d4334e-1600x900.jpg` },
];
for (const post of NEWS) {
  const data = { site: "bgc" as const, slug: post.slug, title: post.title, date: `${post.date}T12:00:00.000Z`, category: "News", excerpt: post.excerpt, image: await bgcImage(post.image, post.title), body: lexical(post.excerpt), _status: "draft" as const };
  const have = await payload.find({ collection: "news", where: { site: { equals: "bgc" }, slug: { equals: post.slug } }, limit: 1 });
  if (have.docs[0]) await payload.update({ collection: "news", id: have.docs[0].id, data });
  else await payload.create({ collection: "news", data });
}

const layout = [
  {
    blockType: "videoHero" as const,
    headline: "16 Years of Girls Who Build",
    body: "Black Girls Code turns 16 in 2027. Give $16 a month and build the next year with her.",
    cta: { label: "Give $16 monthly", href: DONATE },
    videoUrl: "https://cdn.sanity.io/files/dbbwy5n2/develop/e268640b2874532f4eed56f01299404cd856f79b.mp4",
    poster: heroPoster,
    surface: "ink" as const,
  },
  {
    blockType: "cardGrid" as const,
    headline: "Your Path Starts Here",
    lede: "Workshops, volunteering and free lessons: pick the way in that fits you.",
    cards: [
      { title: [{ line: "Workshops" }], text: "From robots to art to AI, our programs for participants aged 7–18 make tech fun, hands-on, and confidence-building, so they leave ready to build what's next.", cta: "Find a Workshop", href: "https://community.wearebgc.org/events", surface: "lemon" as const, image: workshops },
      { title: [{ line: "Volunteer" }], text: "Whether you code, mentor, or help behind the scenes, BGC volunteers can make a real impact and find their place in our community.", cta: "Find Your Role", href: "/volunteer", surface: "peach" as const, image: volunteer },
      { title: [{ line: "Code Along" }], text: "Free coding lessons on YouTube. Grab a screen and a question and build right alongside us.", cta: "Watch Now", href: "https://youtube.com/playlist?list=PLl1ZwRWbrzdTbgRQTKlinYV88jI2rJDZ_&si=jP18w1CNtRy2APzW", surface: "cobalt" as const, image: codeAlong },
    ],
  },
  {
    blockType: "statement" as const,
    headline: "Coding the Future of Tech,",
    headlineHighlight: "One Girl at a Time",
    label: "Why BGC",
    body: "By 2030, up to 375 million workers worldwide will need to transition into new careers. BGC isn't just closing the gap—we're building the next generation of technologists, engineers, and ethical AI leaders who will drive the new economy.\n\nWhen you support BGC, you're not just investing in education—you're investing in the future of innovation. Together, we are shaping a more inclusive and powerful tech landscape. Join us in rewriting the code for the future.",
    link: { label: "Fund a Future", href: "https://donorbox.org/culturecoded?utm_source=website" },
    image: whyImage,
  },
  {
    blockType: "statsBand" as const,
    headline: "We're closing the opportunity gap for the next generation of innovators– from elementary school to early career.",
    stats: [
      { value: "53,000+", text: "Learners reached through live and virtual workshops since 2011." },
      { value: "6,757", text: "Learners participated in our programs in 2025, driving a 30% year-over-year growth and expanding access to tech across communities." },
      { value: "11.5M+", text: "Global learners viewed our digital content, with 182K+ YouTube subscribers and 576,000 total followers across all our platforms." },
    ],
  },
  { blockType: "threadBand" as const, colors: [{ color: "#FF9200" }, { color: "#FFEF00" }] },
  {
    blockType: "mediaSplit" as const,
    label: "Her band canceled. The block party is tonight.",
    headline: "Meet Supernova.",
    body: "Her band canceled, and the Black Girls Code Block Party is tonight. Our game lives inside YouTube: audition musicians on keys, guitar and 808, and build her a new band before showtime. Free, no download.",
    play: { label: "Play on YouTube", href: "https://www.youtube.com/playables/UgkxshdYxwEgrbzYxFbYOMIa9uzU3qpzcBKm?utm_source=site&utm_medium=homepage&utm_campaign=super-nova" },
    poster: supernova,
  },
  {
    blockType: "statement" as const,
    headline: "Black Girls Code Wins",
    headlineHighlight: "Gold at the Halo Awards",
    label: "Halo Awards",
    body: "Black Girls Code Reimagined, our brand and identity refresh built in partnership with Pastilla Agency, has been honored as Best DEIB Initiative at the Halo Awards presented by Engage for Good. The recognition celebrates this community's creativity, power, and joy, and the work we do every day to make sure every Black girl feels safe, seen, celebrated, and inspired.",
    link: { label: "Fuel What's Next", href: DONATE },
    image: halo,
  },
  {
    blockType: "statement" as const,
    headline: "Join BGC's",
    headlineHighlight: "College & Careers Community",
    label: "Our Community",
    body: "The College & Careers' Member Portal is designed to serve our vibrant, diverse community of STEMinists, ages 18+. Whether you're starting your journey in tech, exploring career opportunities, or looking to upskill and connect, this platform is your launchpad to success. It's a space to belong, learn, and thrive in an industry where your voice and talent are essential.",
    link: { label: "Find Your People", href: "https://community.wearebgc.org/" },
    image: community,
  },
  {
    blockType: "statement" as const,
    headline: "Our",
    headlineHighlight: "Partners",
    body: "Transforming the future of tech takes collaboration, creativity, and a shared commitment to what's possible. Our partners play a crucial role in supporting real-world, industry-relevant learning that fuels a generation of learners ready to lead, innovate, and reimagine the world through tech.",
    link: { label: "Want to partner with BGC? For more information, CLICK HERE.", href: "https://www.tfaforms.com/5181011" },
  },
  { blockType: "newsTeaser" as const, headline: "Latest News", readLabel: "Read more", viewAll: { label: "View All News", href: "/news" }, count: 3 },
  {
    blockType: "closingCta" as const,
    headline: "The Movement Behind the Mission",
    body: "Every number tells a story—and every story starts with our mission. Learn how Black Girls Code is creating a future of belonging, innovation, and opportunity.",
    cta: { label: "Learn More About Our Mission.", href: "/about-us" },
    surface: "lemon" as const,
  },
];

const page = { title: "Black Girls Code", site: "bgc" as const, slug: "home", description: "Black Girls Code builds the next generation of technologists: workshops, volunteering and free coding lessons.", layout, _status: "published" as const };
const found = await payload.find({ collection: "pages", where: { site: { equals: "bgc" }, slug: { equals: "home" } }, limit: 1 });
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const saved = found.docs[0] ? await payload.update({ collection: "pages", id: found.docs[0].id, data: page as any }) : await payload.create({ collection: "pages", data: page as any });
console.log(`bgc page: ${saved.title} (id ${saved.id}, site ${saved.site}, slug ${saved.slug}, ${saved.layout?.length ?? 0} blocks, published)`);
process.exit(0);
