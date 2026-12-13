/**
 * Local only: the bgc get-involved, volunteer, give and connect-with-us pages (issue #243), with the copy of the
 * live wearebgc.org (read 2026-12-13). Separate from seed-bgc.ts on purpose. Safe to re-run: pages are found by
 * site and slug and updated, pictures by source. Refuses to run against anything but a localhost database.
 * Run: npx payload run src/payload/seed-bgc-involved.ts   (needs network for the pictures)
 *
 * Nothing here collects a payment or a form: every form and the gift button is a link out (Donorbox, the volunteer
 * portal, the partner form). They become embeds when BGC 11 lands.
 */
import { mkdtemp, writeFile } from "fs/promises";
import os from "os";
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";

const dbUrl = process.env.DATABASE_URI || process.env.PAYLOAD_DATABASE_URL || "";
if (!/^postgres(ql)?:\/\/([^@]*@)?(localhost|127\.0\.0\.1)[:/]/.test(dbUrl)) {
  console.error("seed-bgc-involved only runs against a localhost database.");
  process.exit(1);
}
const payload = await getPayload({ config });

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
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const saved = found.docs[0] ? await payload.update({ collection: "pages", id: found.docs[0].id, data: data as any }) : await payload.create({ collection: "pages", data: data as any });
  console.log(`bgc page /${saved.slug}: ${saved.layout?.length ?? 0} blocks`);
}

const SANITY = "https://cdn.sanity.io/images/dbbwy5n2/develop";
const DONATE = "https://donorbox.org/blackgirlscode";
const PARTNER = "https://www.tfaforms.com/5181011";
const COMMUNITY = "https://community.wearebgc.org/";
const SF = "https://blackgirlscode.my.salesforce-sites.com";
const VOL_SIGNUP = `${SF}/BGCVolunteersSignupFS`;
const VOL_JOBS = `${SF}/BGCVolunteersJobListingFS`;
const VOL_HOURS = `${SF}/BGCVolunteersReportHours`;
const VOL_PROFILE = `${SF}/BGCPersonalSiteContactLookup`;
const NEWSLETTER = "https://wearebgc.us4.list-manage.com/subscribe?u=acf512bf416c8569237ffaf93&id=88a4e53921";
const TEXT_US = "https://my.community.com/blackgirlscode?t=Add%20me%20to%20the%20Black%20Girls%20Code%20Community!%20%E2%9C%A8%20";
const lines = (...l: string[]) => l.map((line) => ({ line }));

const workshops = await bgcImage(`${SANITY}/1f0eac58826777104cecbb5fd9445dd43d920cb3-5472x3648.jpg`, "A Black Girls Code workshop");
const volunteer = await bgcImage(`${SANITY}/5e9c3b75132a6d3285977db7688629bb8ae7bb03-1024x682.jpg`, "A Black Girls Code volunteer with a learner");
const whyImage = await bgcImage(`${SANITY}/9f138fd5c0956e53132b74930cfd95ef29d30f36-1092x944.png`, "Coding the Future of Tech, One Girl at a Time");
const heroPoster = await bgcImage(`${SANITY}/2b831bfbcd57eece6bc51aaaf845be027d313d2e-3182x1762.png`, "Girls building with Black Girls Code");

/* ---------- get-involved ---------- */
await savePage("get-involved", "Get Involved", "With the support of our volunteers, donors, and partners, we're building pathways, launching future tech leaders, and rewriting the code of tomorrow.", [
  {
    blockType: "statement", label: "Get Involved", headline: "Help Us Launch", headlineHighlight: "More Black Girls in Tech",
    body: "Technology shapes our society and future. Black women are missing from the rooms where the future of tech is decided and this gap limits not only their futures but also the innovation, perspectives, and equity the industry desperately needs. BGC is changing that.\n\nWith the support of our volunteers, donors, and partners, we’re building pathways, launching future tech leaders, and rewriting the code of tomorrow. Let's shape a future where all girls know they belong in tech.",
    link: { label: "Donate to BGC", href: DONATE }, image: heroPoster,
  },
  {
    blockType: "cardGrid", headline: "Three Ways In", lede: "Give, show up, or bring your company. Pick the one that fits you.",
    cards: [
      { title: lines("Donate"), text: "Open doors in tech for Black girls. Your investment fuels coding workshops, mentorship, and culturally relevant programs designed to equip our learners with the confidence and skills to excel in tech. Give today and make a lasting impact.", cta: "Donate to BGC", href: DONATE, surface: "lemon", image: workshops },
      { title: lines("Volunteer"), text: "Share your skills, transform curiosity into innovation! Whether mentoring, hosting a workshop, or offering career guidance, your time helps shape the futures of tomorrow's tech innovators. Become a BGC volunteer today and educate future tech leaders!", cta: "Volunteer with BGC", href: "/volunteer", surface: "peach", image: volunteer },
      { title: lines("Partner"), text: "Help shape a more inclusive tech future! Through sponsorships, programs, and industry connections, your company can drive meaningful change in both the lives of our learners and the tech landscape. Become a partner today and launch more Black girls in tech.", cta: "Partner with BGC", href: PARTNER, surface: "cobalt", image: whyImage },
    ],
  },
  {
    blockType: "statsBand", headline: "The Numbers Behind Our Mission",
    stats: [
      { value: "8,000", text: "students served through 72 in-person and 26 virtual coding workshops." },
      { value: "600", text: "learners served nationally through 12 camps." },
      { value: "360", text: "students served nationally through 12 virtual courses." },
    ],
  },
  {
    blockType: "statement", label: "Our Partners", headline: "Transforming the Future of Tech", headlineHighlight: "Takes Partners",
    body: "Transforming the future of tech requires collaboration and shared vision. Our partners play a crucial role in driving our mission forward, helping Black girls, women, and gender-expansive youth to thrive in STEAM and beyond.\n\nWant to partner with BGC? Fill out the partner form for more information.",
    link: { label: "Partner with BGC", href: PARTNER },
  },
  { blockType: "closingCta", headline: "The Power of Your Support", body: "Invest in the bright futures of tomorrow's tech innovators. From funding coding workshops to providing scholarships and essential resources, your contribution helps shape a more inclusive future in tech, one where every girl knows she belongs.", cta: { label: "Donate to BGC", href: DONATE }, surface: "lemon" },
]);

/* ---------- volunteer ---------- */
const ext = (label: string, href: string) => ({ label, href, external: true });
await savePage("volunteer", "Volunteer", "Mentor, teach or support an event with Black Girls Code. Sign up, browse open roles and log your hours.", [
  {
    blockType: "volunteerHero", breadcrumbLabel: "Breadcrumb", homeLabel: "Home", homeHref: "/", current: "Volunteer",
    headline: lines("Volunteer", "With BGC"),
    lede: "Help us equip the next wave of tech leaders.",
    actions: [{ label: "Sign Up To Be a Volunteer", href: VOL_SIGNUP, external: true, variant: "ink" }, { label: "See All Opportunities", href: VOL_JOBS, external: true, variant: "ghost" }],
  },
  {
    blockType: "volunteerWays", headline: lines("Volunteer", "with us"), surface: "paper-warm",
    items: [
      { kind: "text", title: "Why We Need You", body: "Technology shapes the world we live in, but too often, brilliant minds are left out of the rooms where that future is being built. At Black Girls Code, we’re changing that narrative. With the support of our volunteers, we’re creating hands-on experiences that spark curiosity, grow confidence, and unlock futures in tech. Every hour you give helps us teach a line of code, inspire a new idea, and shape the next generation of tech leaders." },
      { kind: "link", title: "What It Means to Volunteer", body: "Volunteering with BGC means showing up for students who are ready to dream big. Whether you’re teaching Python, helping set up a classroom, or offering career advice over Zoom, your presence matters. From coding mentors to event helpers, our volunteers are the heart of every workshop, program, and student win.", link: ext("Sign Up Now", VOL_SIGNUP) },
    ],
  },
  {
    blockType: "volunteerWays", headline: lines("Volunteer", "roles"), surface: "paper",
    items: [
      { kind: "link", title: "In-Person Opportunities", body: "Available in select cities across the U.S. Roles include: Teaching Assistant (technical experience required); Project Support and Mentorship (technical experience required); Event Support, covering logistics, registration and setup; Photography and Documentation. Most workshops need 3 to 4 volunteers per session, serving 20 to 25 students.", link: ext("See all In-Person Opportunities", VOL_JOBS) },
      { kind: "link", title: "Virtual Opportunities", body: "Support learners across the country, right from your laptop. Roles include: Workshop TA and Tech Mentor (technical experience required); Project Reviewer and Feedback Coach; Online Mentorship and Career Conversations; Behind-the-Scenes Event Support. Virtual sessions are held Tuesdays to Thursdays, 6:00 to 8:00 PM ET, with time slots that work for both coasts.", link: ext("See all Virtual Opportunities", VOL_JOBS) },
      { kind: "text", title: "Choose what fits", body: "Choose from a range of opportunities to match your skills, availability, and interest. No coding background is required for many roles." },
    ],
  },
  {
    blockType: "volunteerWays", headline: lines("Already part of", "the community?"), surface: "paper-warm",
    items: [
      { kind: "link", title: "Log Your Volunteer Hours", body: "Pitched in at an event, mentored a session, or supported a program? Submit your hours so we can recognize your impact.", link: ext("Report Hours", VOL_HOURS) },
      { kind: "link", title: "Access Your Volunteer Profile", body: "Look up your account to update your contact info, check your volunteer history, or stay in the loop on new opportunities.", link: ext("Look Up My Profile", VOL_PROFILE) },
    ],
  },
  { blockType: "volunteerClosing", headline: "Ready to make an impact? See all the upcoming opportunities to volunteer.", cta: { label: "See All Opportunities", href: VOL_JOBS } },
]);

/* ---------- give ---------- */
await savePage("give", "Give", "Black Girls Code is building the next generation of tech leaders. Give once, or give every month.", [
  {
    blockType: "statement", label: "// keep her building", headline: "16 years of", headlineHighlight: "girls who build.",
    body: "Black Girls Code is building the next generation of tech leaders. We help Black and Brown girls, women, and gender-expansive youth thrive in STEAM through creativity, confidence, and code.\n\nOur vision is one million girls in tech by 2040, leading the innovation and leadership that shape how the world works. The future is here, and our girls have the code to it.",
    link: { label: "Donate to BGC", href: DONATE }, image: heroPoster,
  },
  {
    blockType: "statsBand", headline: "Since 2011, girls have walked into Black Girls Code curious and walked out builders.",
    stats: [
      { value: "53,000+", text: "learners since 2011, each one writing her first line of code with us" },
      { value: "620", text: "girls at Summer Camp 2026" },
      { value: "182,000+", text: "YouTube subscribers building along with Code Along, our free series" },
    ],
  },
  {
    blockType: "statement", label: "Monthly giving", headline: "Give once.", headlineHighlight: "Or give every month.",
    body: "Give once, and you open a door for a girl who is ready to walk through it. Become a monthly sustainer, and you keep that door open all year long.\n\nNext year, Black Girls Code turns 16. And we’re celebrating our Sweet 16 the way we know best: by making sure every girl who walks through our doors has what she needs to build, create, and imagine what’s possible. Become a monthly donor at $16 a month.\n\nMonthly giving is the steadiest ground we can put under a girl. It funds the classroom before she arrives. It keeps the laptops charged, the instructors ready, and the doors open in every season. Most importantly, it tells her something she can carry for life: People believe in what I’m building.",
    link: { label: "Give on Donorbox", href: DONATE },
  },
  {
    blockType: "donateWays", headline: lines("Other", "ways to give"),
    items: [
      { kind: "text", title: "By mail", body: "Write a check payable to Black Girls Code and send it to Black Girls Code, P.O. Box 845949, Los Angeles, CA 90084-5949." },
      { kind: "text", title: "Donor-advised fund", body: "Send a gift using our legal name, Black Girls Code, and tax ID 45-4930539." },
      { kind: "link", title: "Gift of stock", body: "Email our fundraising team for details.", link: { label: "fundraising@wearebgc.org", href: "mailto:fundraising@wearebgc.org" } },
    ],
  },
  { blockType: "closingCta", headline: "Every gift turns those numbers into more girls, more rooms, more futures.", body: "Gifts are made on Donorbox, on their site. Black Girls Code never sees your card details.", cta: { label: "Donate to BGC", href: DONATE }, surface: "lemon" },
]);

/* ---------- connect-with-us ---------- */
await savePage("connect-with-us", "Connect With Us", "Reach out to learn more about BGC and how you can be part of our mission to shape the future of tech.", [
  {
    blockType: "statement", label: "At Black Girls Code, connection is where it all begins.", headline: "Let’s Build", headlineHighlight: "the Future Together",
    body: "Whether you're a future coder, a passionate parent, a potential partner, or simply curious about our mission, we’d love to hear from you. Reach out with your questions, ideas, or just to say hello, because building an inclusive tech future takes all of us. Use the links below to connect directly with a department.",
    link: { label: "Partner with BGC", href: PARTNER },
  },
  {
    blockType: "cardGrid", headline: "Ways to Get in Touch", lede: "Reach out to learn more about BGC and how you can be part of our mission to shape the future of tech.",
    cards: [
      { title: lines("General Inquiries"), text: "Questions, ideas, or just saying hello.", cta: "future@wearebgc.org", href: "mailto:future@wearebgc.org", surface: "lemon" },
      { title: lines("Donations"), text: "Gifts, giving by check, stock or donor-advised fund.", cta: "fundraising@wearebgc.org", href: "mailto:fundraising@wearebgc.org", surface: "peach" },
      { title: lines("Marketing Inquiries"), text: "Campaigns, collaborations and brand questions.", cta: "future@wearebgc.org", href: "mailto:future@wearebgc.org", surface: "cobalt" },
      { title: lines("Press & Speaking"), text: "Interview and speaking engagement requests.", cta: "fundraising@wearebgc.org", href: "mailto:fundraising@wearebgc.org", surface: "lemon" },
      { title: lines("Text Messaging"), text: "Get BGC updates by text.", cta: "Sign up by text", href: TEXT_US, surface: "peach" },
      { title: lines("Newsletter"), text: "Subscribe to our email list to stay in touch with the latest from BGC.", cta: "Subscribe", href: NEWSLETTER, surface: "cobalt" },
    ],
  },
  { blockType: "closingCta", headline: "Join our Community", body: "Meet other learners, mentors and volunteers, and find events near you.", cta: { label: "Join our Community", href: COMMUNITY }, surface: "lemon" },
]);
process.exit(0);
