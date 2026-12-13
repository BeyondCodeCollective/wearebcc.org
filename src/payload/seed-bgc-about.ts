/**
 * Local only: the bgc about pages, team, careers, financials and legal pages (issue #241), with the copy,
 * team and pictures of the live wearebgc.org (read 2026-12-13). Separate from seed-bgc.ts on purpose, so the
 * two can change without touching each other. Safe to re-run: pages are found by site and slug, pictures by source.
 * Run: npx payload run src/payload/seed-bgc-about.ts   (localhost database only; needs network for the pictures)
 *
 * Legal text (privacy-policy, terms-of-use) is copied word for word from the live site's own CMS, with no edits by us.
 * It stays flagged "needs legal confirmation" (see seed-assets/bgc/legal-*.json) until BGC's counsel signs it off.
 */
import { mkdtemp, readFile, writeFile } from "fs/promises";
import os from "os";
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";

const dbUrl = process.env.DATABASE_URI || process.env.PAYLOAD_DATABASE_URL || "";
if (!/^postgres(ql)?:\/\/([^@]*@)?(localhost|127\.0\.0\.1)[:/]/.test(dbUrl)) {
  console.error("seed-bgc-about only runs against a localhost database.");
  process.exit(1);
}
const payload = await getPayload({ config });
const ASSETS = path.resolve(process.cwd(), "src/payload/seed-assets/bgc");
const readJson = async (file: string) => JSON.parse(await readFile(path.join(ASSETS, file), "utf8"));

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
async function savePage(slug: string, title: string, description: string, layout: unknown[]) {
  const data = { title, site: "bgc" as const, slug, description, layout, _status: "published" as const };
  const found = await payload.find({ collection: "pages", where: { site: { equals: "bgc" }, slug: { equals: slug } }, limit: 1 });
  try {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const saved = found.docs[0] ? await payload.update({ collection: "pages", id: found.docs[0].id, data: data as any }) : await payload.create({ collection: "pages", data: data as any });
  console.log(`bgc page /${saved.slug}: ${saved.layout?.length ?? 0} blocks`);
  } catch (e) { console.error(slug, JSON.stringify((e as { data?: { errors?: unknown } }).data?.errors ?? e)); throw e; }
}

const SANITY = "https://cdn.sanity.io/images/dbbwy5n2/develop";
const DONATE = "https://donorbox.org/blackgirlscode";
const lines = (...l: string[]) => l.map((line) => ({ line }));

const heroPhoto = await bgcImage(`${SANITY}/7924f8d78c966718205908d7214ee1492978f164-2000x1087.jpg`, "A Black Girls Code learner at a computer in a workshop");
const classroom = await bgcImage(`${SANITY}/7ca4dd53963078a9d0b65141a3fb8fde88e30183-874x598.png`, "Black Girls Code learners seated together at a workshop, smiling");
const workshopPair = await bgcImage(`${SANITY}/c0c5626f6d1cdf85957793187d23fb269ceb1555-606x450.png`, "Black Girls Code learners at a workshop");
const laptopPair = await bgcImage(`${SANITY}/94faecd5ba80890231b0fae0ecbf94ec4a31653e-830x718.png`, "Two Black Girls Code learners working together on a laptop");
const photos = [{ image: heroPhoto }, { image: classroom }, { image: workshopPair }, { image: laptopPair }];

/* ---------- about-us ---------- */
await savePage("about-us", "About Us", "We're on a mission to reshape the next generation of tech leaders.", [
  {
    blockType: "aboutHero",
    breadcrumb: { homeLabel: "Home", homeHref: "/", current: "About Us" },
    headline: lines("We’re on a mission to reshape the next generation of tech leaders."),
    lede: "We exist to make sure today’s learners can become tomorrow’s leaders in tech, regardless of their background, zip code, or identity.",
    mission: { label: "Our Mission", body: "Who’s Coding Our Future? That’s the question BGC was built to solve." },
    link: { label: "Donate to BGC", href: DONATE },
    photos,
  },
  {
    blockType: "richText",
    label: "Our Mission",
    headline: "Who’s Coding Our Future?",
    paragraphs: [
      { text: "Our work starts early and goes deep. We spark interest in elementary school, build technical and leadership skills in middle and high school, and create pathways into college, careers, and entrepreneurship. Along the way, we foster community, confidence, and creativity. Because we believe that success in tech takes more than just code." },
      { text: "We’re here to reimagine what’s possible and who gets to build it." },
    ],
  },
  {
    blockType: "richText",
    label: "Why It Matters",
    headline: "Why It Matters",
    paragraphs: [
      { text: "Only 19% of computer science degrees are earned by women and less than 2% of tech roles are held by Black women. The biggest drop-off in tech engagement happens between ages 13 and 17, right when confidence is tested and futures are shaped." },
      { text: "Without early access, mentorship, and a support system that says you belong here, those numbers won’t change. At BGC, we’re creating long-term pathways, building community, and preparing young innovators to build the solutions that will change the world." },
    ],
    surface: "paper-warm",
  },
  {
    blockType: "statsBand",
    headline: "Our Impact",
    stats: [
      { value: "53,000+", text: "Learners reached through live and virtual workshops since 2011." },
      { value: "6,757", text: "Learners participated in our programs in 2025, driving a 30% year-over-year growth and expanding access to tech across communities." },
      { value: "11.5M+", text: "Global learners viewed our digital content, with 182K+ YouTube subscribers and 576,000 total followers across all our platforms." },
    ],
  },
  {
    blockType: "richText",
    label: "Need Guidance",
    headline: "Need Guidance",
    paragraphs: [{ text: "Girls are 55% more likely to pursue STEAM when paired with a mentor. A strong sense of belonging leads to more long-term careers in the field of tech." }],
  },
  {
    blockType: "richText",
    label: "Future Workforce",
    headline: "Future Workforce",
    paragraphs: [{ text: "By the year 2030, 375 million global workers will need to transition to new careers because of artificial intelligence. The next generation of technologists, engineers, and ethical AI leaders will drive the new economy." }],
  },
  {
    blockType: "richText",
    label: "Our Solution",
    headline: "Our Solution",
    paragraphs: [{ text: "Community is the driving force behind BGC programs. Our approach is backed by research that shows girls taught within a group setting of peers who look like them report an increase in both their coding abilities and participation in STEAM activities. Girls with a strong sense of belonging are more likely to continue in STEAM long-term and pursue meaningful careers in the field." }],
    surface: "paper-warm",
  },
  {
    blockType: "closingCta",
    headline: "We are building the future of tech",
    body: "Black Girls Code is closing the gap in STEAM by creating spaces where learners and students feel seen, supported, and unstoppable. Through mentorship, hands-on learning, and a deep focus on belonging, we're preparing the next generation of engineers, coders, and ethical AI leaders. Together, we’re rewriting the story, one bold, brilliant girl at a time.",
    cta: { label: "Donate to BGC", href: DONATE },
    surface: "lemon",
  },
]);

/* ---------- about-us/faqs (nested slug) ---------- */
const faqs: { question: string; answer: string }[] = await readJson("faqs.json");
await savePage("about-us/faqs", "Have Questions? We’ve Got Answers!", "Explore our FAQ section to find quick answers to your most pressing questions. From programs to partnerships, we've got everything covered!", [
  {
    blockType: "aboutHero",
    breadcrumb: { homeLabel: "About Us", homeHref: "/about-us", current: "FAQs" },
    headline: lines("Have Questions?", "We’ve Got Answers!"),
    lede: "Explore our FAQ section to find quick answers to your most pressing questions. From programs to partnerships, we've got everything covered!",
    mission: { label: "FAQs", body: "Back to About Us" },
    link: { label: "Back to About Us", href: "/about-us" },
    photos,
  },
  // One live answer is the volunteer text filed under "Do students have to be Black to join a program?": the live CMS has no volunteer question, so that row stays unanswered until BGC staff supply the answer.
  { blockType: "faq", headline: "Questions.", items: faqs.map((f) => ({ question: f.question, ...(f.question.startsWith("Do students have to be Black") ? {} : { answer: f.answer }) })) },
]);

/* ---------- team ---------- */
type Person = { name: string; role: string; link: string | null; img: string };
const team: { ceo: Person; staff: Person[]; board: Person[] } = await readJson("team.json");
const ceoPhoto = await bgcImage(team.ceo.img, "Cristina Mancini, CEO of Black Girls Code");
const TONES = ["peach-warm", "lemon", "forest", "cream", "crimson"] as const;
const TILTS = [-3, 2, -2, 3, -1];
const members = [];
for (const [i, m] of team.staff.entries()) {
  members.push({ name: m.name, role: m.role, href: m.link || "https://www.linkedin.com/company/black-girls-code/", linkLabel: `${m.name} on LinkedIn`, image: await bgcImage(m.img, `Portrait of ${m.name}`), tone: TONES[i % TONES.length], tilt: TILTS[i % TILTS.length] });
}
await savePage("team", "Our Team", "Get to know the minds powering Black Girls Code’s mission to diversify tech.", [
  {
    blockType: "aboutHero",
    breadcrumb: { homeLabel: "Home", homeHref: "/", current: "Our Team" },
    headline: lines("Get To Know The Minds Powering Black Girls Code’s Mission To Diversify Tech"),
    lede: "Our team is more than educators, we're mentors, innovators, and changemakers. From program managers to technical mentors, each of us brings a unique perspective and commitment to fostering creativity, excellence, and transformative experiences for our learners. We're inspiring bold ideas and paving the way to a brighter, more inclusive future in tech.",
    mission: { label: "Our CEO", body: "Cristina Mancini" },
    link: { label: "Want to join the team? View Careers.", href: "/careers" },
    photos: [{ image: ceoPhoto }, { image: classroom }, { image: workshopPair }, { image: laptopPair }],
  },
  {
    blockType: "statement",
    label: "Our CEO",
    headline: "Cristina Mancini,",
    headlineHighlight: "Chief Executive Officer",
    body: "Cristina Mancini pulls from the power that lies in the margins: from growing up between languages and cultures to becoming a leading voice in merging television and tech. Cristina's career has spanned across mediums and industries, with a singular focus: amplifying stories that matter.\n\nAs CEO of Black Girls Code, she is ushering in the next generation of tech innovators and leaders. Launching one million Black girls and gender-expansive youth into tech by 2040 is a mission driven by the belief that their voices not only belong in the innovation of tomorrow, they deserve to lead it.",
    link: { label: "Learn more about Cristina's vision for BGC >", href: "https://www.wearebgc.org/news/letter-from-our-ceo-my-first-100-days" },
    image: ceoPhoto,
  },
  {
    blockType: "team",
    headline: "Meet the Team",
    listLabel: "Black Girls Code staff",
    prevLabel: "Previous team member",
    nextLabel: "Next team member",
    members,
  },
  { blockType: "board", headline: "Board Members", members: team.board.map((m) => ({ name: m.name, role: m.name === m.role ? "Board Member" : m.role })) },
  {
    blockType: "closingCta",
    headline: "Board Conflict of Interest Policy",
    cta: { label: "Read the policy", href: "https://blackgirlscode-media.s3.amazonaws.com/board_conflict_of_interest.pdf" },
    surface: "paper-warm",
  },
  {
    blockType: "closingCta",
    headline: "Bring Cristina to Your Stage",
    body: "To book Cristina for any speaking engagements, use the form.",
    cta: { label: "Sign Up Now!", href: "https://docs.google.com/forms/d/e/1FAIpQLSchtPoR_HewFKwCBHVjV_kRe1sQVMYaUQbEHSRF4IVfMmT79Q/viewform" },
    surface: "lemon",
  },
]);

/* ---------- careers ---------- */
const letter = await bgcImage(`${SANITY}/fe79a543ef77a4ed62ddf0564e33f38b785ee865-1011x1530.png`, "Cristina Mancini, CEO of Black Girls Code, welcoming new team members");
const JOBS = "https://jobs.lever.co/blackgirls-code";
const value = async (title: string, text: string, file: string, alt: string, surface: string) => ({ title: [{ line: title }], text, cta: "See Open Roles", href: JOBS, surface, image: await bgcImage(`${SANITY}/${file}`, alt) });
await savePage("careers", "Careers", "Join a team that's reshaping the future of tech, one student at a time. Explore open roles and be part of a movement that empowers, educates, and inspires.", [
  {
    blockType: "aboutHero",
    breadcrumb: { homeLabel: "Home", homeHref: "/", current: "Careers" },
    headline: lines("Careers At BGC"),
    lede: "Join a team that's reshaping the future of tech, one student at a time. Explore open roles and be part of a movement that empowers, educates, and inspires.",
    mission: { label: "Who We Are", body: "Turning curiosity into innovation" },
    link: { label: "See All Opportunities", href: JOBS },
    photos,
  },
  {
    blockType: "richText",
    label: "Who We Are",
    headline: "Who We Are",
    paragraphs: [{ text: "At Black Girls Code, we go beyond teaching coding. We inspire, educate, and launch Black girls and gender-expansive youth to lead in tech. By turning curiosity into innovation, we equip them with skills to thrive where their perspectives are crucial. Through programs for learners ages 7-25, we provide the resources, training, and community they need to succeed. We’re weaving a future where every Black girl knows she belongs in tech, join us!" }],
  },
  {
    blockType: "cardGrid",
    headline: "Our Values",
    lede: "Inspire, Invest, Innovate, Infuse Joy.",
    cards: [
      await value("Inspire", "Technology is for everyone. By providing access to education and opportunities, we inspire individuals to unlock their potential. We’re committed to creating environments that spark curiosity, build resilience, and remove barriers. Together, we activate our communities to shape a diverse and inclusive tech industry where our voices drive innovation and have the chance to thrive. Tech is for all of us. We belong in the room.", "80cbfb26e3d9ae7863ef1993751cde9efa280f0a-865x428.png", "Inspire", "lemon"),
      await value("Invest", "We invest in the future by designing programs that create real impact and sustainable change. Through bold partnerships and resourceful strategies, we equip our community with the best-in-class curriculum and ensure participants are equipped with industry-relevant technical and leadership skills. We believe in the power of community. We will build the largest online community of Black and Brown Women Technologists.", "2476140bd93d3881c91184ea3bd1a6d3eae3a851-395x226.png", "Invest", "peach"),
      await value("Innovate", "Innovation is our promise. We equip our participants with cutting-edge knowledge and skills to lead in an ever-changing tech landscape. Guided by excellence, transparency, and accountability, we deliver programs that empower individuals to turn ideas into impactful solutions. Together, we’re driving progress and measurable outcomes in the world of technology.", "be69751d9798a6d4060e3744f8cddb52ef28d00f-524x522.png", "Innovate", "cobalt"),
      await value("Infuse Joy", "We celebrate every achievement, big and small, as we nurture a love of learning and discovery. Through vibrant experiences, we foster a sense of belonging, purpose, and joy. By building a community rooted in optimism and possibility, we inspire future generations to dream bigger and achieve more.", "52803aa8a75996bbf462d801e191730a042408e1-178x297.png", "Infuse Joy", "lemon"),
    ],
  },
  {
    blockType: "statement",
    label: "How You Can Make a Difference",
    headline: "Welcome!",
    headlineHighlight: "How You Can Make a Difference",
    body: "When I joined BGC as CEO, I stepped into a community of visionaries, builders, and changemakers, people who aren’t just participating in the tech industry but reshaping it for future generations.\n\nWhat Makes BGC Different? Gone are the days of asking for a seat at the table. Now, we're redesigning the entire room. This isn’t just a workplace. It’s an ecosystem where technology and innovation come together to create real opportunities. We believe diverse perspectives drive innovation, and transformative change happens when we create space for every voice to be heard. Here, your unique contributions won't just be welcomed, they'll be essential to our shared vision and success.\n\nHow We Make an Impact. Every day, I witness our team's dedication and passion for this work. When our brilliant young scholars navigate this industry with confidence, I see the direct results of our team's commitment. We're preparing the next generation to be in the rooms where decisions are made, where technologies are funded, created, and legislated.\n\nThank you for considering Black Girls Code as the next step in your journey. I’m thrilled that you're considering bringing your talents to our mission.\n\nThe potential is limitless. The time is now. And we are ready for you!\n\nCristina Mancini, CEO, Black Girls Code",
    link: { label: "See All Opportunities", href: JOBS },
    image: letter,
  },
  {
    blockType: "richText",
    label: "Perks and Benefits",
    headline: "Perks and Benefits",
    paragraphs: [
      "Generous paid vacation, sick leave & wellness leave.",
      "12 paid holidays + end of year paid break.",
      "Platinum Medical PPO, vision insurance, & dental insurance.",
      "Employer paid short term disability, long term disability, AD&D & life insurance.",
      "Flexible Spending Account with a $1,500 contribution from Black Girls Code when elected.",
      "Dependent Care Account with a $500 contribution from Black Girls Code when elected.",
      "Transportation Management Account for CA, NY & NJ employees.",
      "$1,500 learning and professional development stipend.",
    ].map((text) => ({ text })),
    surface: "paper-warm",
  },
  { blockType: "closingCta", headline: "Current Job Listings", body: "Open roles are listed on our hiring board.", cta: { label: "See All Opportunities", href: JOBS }, surface: "lemon" },
]);

/* ---------- financials ---------- */
const FILES = "https://cdn.sanity.io/files/dbbwy5n2/develop";
const yearDocs: [string, [string, string][]][] = [
  ["2025", [["2025 Impact Report", "e5a7726f374054132f364f6342196864b96f9025"]]],
  ["2024", [["2024 - 990", "fd7e16234bb0be11680db45471f5993bd4bd7c6b"], ["2024 Impact Report", "cfb4032bd0bb3a4ca2f05100f3ceb395425f2262"]]],
  ["2023", [["BGC 2023 Form 990", "c60b2e209a81d51171003e45af3da1fab0337284"], ["BGC 2023 Annual Report", "7ee6d443dcda1fdf2c16222f9a06407df73f28bf"], ["BGC 2023 Impact Report", "d416ef931fcb14945cdff7acd0440807ee013cb2"]]],
  ["2022", [["BGC 2022 Form 990", "72e9567c4be78c51c248b60d5484c1e97c080eba"], ["BGC 2022 Annual Report", "693d7e1a84e97535d0eea2cbcd108fed42967b06"], ["BGC 2022 Impact Report", "a8732621fb20306c9845108c83d01ba09760be2f"]]],
  ["2021", [["BGC 2021 Form 990", "8e6173f841cf44ac925eed620abc5df0a12718cd"], ["BGC 2021 Annual Report", "3c2b386703d42c22f049d57336f7ef7b7ab06c2c"]]],
];
const SURF = ["lemon", "peach", "cobalt"];
await savePage("financials", "Financials", "Explore our most recent financial reports and public disclosures.", [
  {
    blockType: "aboutHero",
    breadcrumb: { homeLabel: "Home", homeHref: "/", current: "Financials" },
    headline: lines("Financial Information"),
    lede: "Explore our most recent financial reports and public disclosures.",
    mission: { label: "Reports", body: "2025, 2024, 2023, 2022, 2021" },
    link: { label: "Donate to BGC", href: DONATE },
    photos,
  },
  ...yearDocs.map(([year, docs]) => ({
    blockType: "cardGrid" as const,
    headline: year,
    lede: `Reports and public disclosures for ${year}.`,
    cards: docs.map(([title, id], i) => ({ title: [{ line: title }], cta: "Download PDF", href: `${FILES}/${id}.pdf`, surface: SURF[i % SURF.length] })),
  })),
  { blockType: "closingCta", headline: "Behind every financial report is a community that believes in our mission.", body: "Help us continue this work, make a gift to Black Girls Code.", cta: { label: "Donate to BGC", href: DONATE }, surface: "lemon" },
]);

/* ---------- legal: verbatim from the live site, needs legal confirmation ---------- */
for (const [slug, file] of [["privacy-policy", "legal-privacy-policy.json"], ["terms-of-use", "legal-terms-of-use.json"]] as const) {
  const doc = await readJson(file);
  await savePage(slug, doc.title, `${doc.title} of Black Girls Code.`, [{ blockType: "legalDoc", label: "[ LEGAL ]", title: doc.title, updated: doc.updated, items: doc.items }]);
}
process.exit(0);
