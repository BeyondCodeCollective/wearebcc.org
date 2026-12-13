/**
 * Local only: the bgc programs pages (programs, code-along, code-clubs, summer-camp, college-careers, the-forge, map)
 * and the bgc Programs the finder lists, with the copy of the live wearebgc.org (read 2026-12-13).
 * Run: npx payload run src/payload/seed-bgc-programs.ts   (after seed-bgc.ts, which makes the bgc chrome)
 * Safe to re-run: every page and program is found by site and slug and updated.
 * Refuses to run against anything but a localhost database.
 * The live /ai-hive and /culture-coded redirect to the home page, so they are redirects here too, not pages (see the bgc route).
 */
import { mkdtemp, writeFile } from "fs/promises";
import os from "os";
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";

const dbUrl = process.env.DATABASE_URI || process.env.PAYLOAD_DATABASE_URL || "";
if (!/^postgres(ql)?:\/\/([^@]*@)?(localhost|127\.0\.0\.1)[:/]/.test(dbUrl)) {
  console.error("seed-bgc-programs only runs against a localhost database.");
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
const SANITY = "https://cdn.sanity.io/images/dbbwy5n2/develop";
const DONATE = "https://donorbox.org/blackgirlscode";
const PARTNER = "https://www.tfaforms.com/5181011";
const COMMUNITY = "https://community.wearebgc.org/";
const PLAYLIST = "https://youtube.com/playlist?list=PLl1ZwRWbrzdTbgRQTKlinYV88jI2rJDZ_&si=jP18w1CNtRy2APzW";

const workshops = await bgcImage(`${SANITY}/1f0eac58826777104cecbb5fd9445dd43d920cb3-5472x3648.jpg`, "A Black Girls Code workshop");
const volunteer = await bgcImage(`${SANITY}/5e9c3b75132a6d3285977db7688629bb8ae7bb03-1024x682.jpg`, "A Black Girls Code volunteer with a learner");
const codeAlong = await bgcImage(`${SANITY}/19b3560abc1c43d3f08d41a479b6f0f412e1204f-1920x1080.jpg`, "A Code Along lesson");
const community = await bgcImage(`${SANITY}/823781afac4c09dddee2e03bb09112bdca0e58a6-457x415.png`, "Join BGC's College & Careers Community");
const usMap = await bgcImage(`${SANITY}/703a7e7833d0a386da0d09a8ba264ef8d35dcda4-2067x1414.png`, "A map of the United States showing the BGC cities");

/** The finder's programs: the three age groups of the live Programs page. A program with no city is offered everywhere. */
const PROGRAMS = [
  { slug: "coding-workshops-los-angeles", title: "Coding Workshops, Los Angeles", description: "BGC workshops, camps, and community events across the Los Angeles area. Find a session near you.", city: "Los Angeles", ageGroup: "inspire" as const, tags: ["Ages 7-13"], cta: { label: "Find a Workshop", href: "https://community.wearebgc.org/events" }, image: workshops },
  { slug: "coding-workshops-new-york", title: "Coding Workshops, New York", description: "BGC workshops, camps, and community events across New York, including our Brooklyn summer camp. Find a session near you.", city: "New York", ageGroup: "inspire" as const, tags: ["Ages 7-13"], cta: { label: "Find a Workshop", href: "https://community.wearebgc.org/events" }, image: workshops },
  { slug: "code-along-jr", title: "Code Along Jr.", description: "Fun projects where youth ages 7-13 explore Scratch.", ageGroup: "inspire" as const, tags: ["Free", "Ages 7-13"], cta: { label: "Watch Code Along", href: "/code-along" }, image: codeAlong },
  { slug: "code-clubs", title: "Code Clubs", description: "A space where girls and gender-expansive youth learn to code, build friendships, and lead together. Free STEM curriculum and support for schools, community organizations and community groups.", ageGroup: "educate" as const, tags: ["Free", "Ages 14-18"], cta: { label: "Start a Code Club", href: "/code-clubs" } },
  { slug: "summer-camp", title: "Summer Camp", description: "Immersive summer camps where campers design game assets, sound effects, story elements, skill trees and gameplay loops, then showcase their games.", ageGroup: "educate" as const, tags: ["Ages 10-17"], cta: { label: "See Summer Camp", href: "/summer-camp" } },
  { slug: "code-along", title: "Code Along", description: "Free video lessons you can follow at your own pace, designed for learners ages 14+ to master Python and JavaScript.", ageGroup: "educate" as const, tags: ["Free", "Ages 14+"], cta: { label: "Watch Code Along", href: "/code-along" }, image: codeAlong },
  { slug: "college-careers-community", title: "College & Careers Community", description: "Peer support, mentorship, scholarships, and more to help you succeed in the tech industry. Skills Bridging programs and Career Pathways to launch your career.", ageGroup: "launch" as const, tags: ["Ages 18+"], cta: { label: "Find Your People", href: "/college-careers" }, image: community },
];
for (const program of PROGRAMS) {
  const data = {
    site: "bgc" as const,
    slug: program.slug,
    title: program.title,
    description: program.description,
    city: program.city ?? null,
    ageGroup: program.ageGroup,
    tags: program.tags.map((label) => ({ label })),
    cta: program.cta,
    image: program.image ?? null,
    _status: "published" as const,
  };
  const have = await payload.find({ collection: "programs", where: { site: { equals: "bgc" }, slug: { equals: program.slug } }, limit: 1, draft: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  if (have.docs[0]) await payload.update({ collection: "programs", id: have.docs[0].id, data: data as any });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  else await payload.create({ collection: "programs", data: data as any });
}

const closing = { blockType: "closingCta" as const, headline: "Partner with BGC to Shape the Future of Tech", body: "Join us in opening doors to meaningful opportunities that equip Black girls, women, and gender-expansive youth with the skills, mentorship, and access needed to thrive in STEAM. Whether through sponsorships, joint initiatives, or hands-on engagement, your partnership fuels innovation and lasting change.", cta: { label: "Partner With Us", href: PARTNER }, surface: "lemon" as const };
const lines = (...rows: string[]) => rows.map((line) => ({ line }));
const path3 = (title: string, text: string, cta: string, href: string, surface: "lemon" | "peach" | "cobalt", image?: number) => ({ title: lines(title), text, cta, href, surface, image });

const PAGES: { slug: string; title: string; description: string; layout: Record<string, unknown>[] }[] = [
  {
    slug: "programs",
    title: "Programs",
    description: "BGC inspires, educates, and launches learners at every stage, from early foundational skills to career acceleration.",
    layout: [
      {
        blockType: "statement", label: "Our Programs", headline: "Transforming Curiosity", headlineHighlight: "into Innovation",
        body: "BGC doesn't just teach tech skills. We inspire, educate, and launch learners at every stage, from early foundational skills to career acceleration. Our programs are designed to spark curiosity, build confidence, and open doors to the tech industry, ensuring Black girls, women, and gender-expansive youth know they belong in tech and see themselves as future innovators. Your tech journey starts here.",
        link: { label: "Watch Code Along", href: "/code-along" },
      },
      {
        blockType: "cardGrid", headline: "Inspire, Educate, Launch", lede: "Pick the stage that fits you.",
        cards: [
          { title: lines("Inspire"), label: "Ages 7-13", text: "Spark curiosity and dive into STEAM with hands-on Coding Workshops, behind-the-scenes Enrichment Field Trips, and fun projects from Code Along Jr., where youth ages 7-13 explore Scratch.", cta: "See workshops", href: "https://community.wearebgc.org/events", surface: "lemon" as const, image: workshops },
          { title: lines("Educate"), label: "Ages 14-18", text: "Build real-world coding skills, confidence, and creativity through Code Clubs, immersive Summer Camps, and always-on Virtual Courses. Plus Code Along, designed for learners ages 14+ to master Python and JavaScript.", cta: "See Code Clubs", href: "/code-clubs", surface: "peach" as const, image: volunteer },
          { title: lines("Launch"), label: "Ages 18+", text: "Gain in-demand tech skills and launch your career with BGC's Skills Bridging programs and Career Pathways. The BGC Community offers peer support, mentorship, scholarships, and more to help you succeed in the tech industry.", cta: "Join the community", href: "/college-careers", surface: "cobalt" as const, image: community },
        ],
      },
      {
        blockType: "programFinder", headline: "Find a Program", lede: "Choose a city and an age group to see what is open to you.",
        locationLabel: "Location", allCitiesLabel: "Select a city", ageLabel: "Age group", allAgesLabel: "Select an age group", resultsLabel: "Programs", clearLabel: "Clear filters",
        emptyTitle: "No programs match yet", emptyBody: "Nothing is listed for that city and age group right now. Clear the filters to see every program, or watch Code Along from anywhere.",
        emptyCta: { label: "Watch Code Along", href: "/code-along" },
        ageGroups: [{ key: "inspire" as const, label: "Inspire (ages 7-13)" }, { key: "educate" as const, label: "Educate (ages 14-18)" }, { key: "launch" as const, label: "Launch (ages 18+)" }],
      },
      { blockType: "statement", label: "Code Along", headline: "Build Real Projects,", headlineHighlight: "One Episode at a Time", body: "Free video lessons you can follow at your own pace, from Scratch for ages 7 to 13 to Python and JavaScript for ages 14 and up.", link: { label: "Watch Code Along", href: "/code-along" }, image: codeAlong },
      { blockType: "statement", label: "The BGC Community", headline: "Growing Our Impact", headlineHighlight: "City by City", body: "Across the country, BGC is launching a powerful community of Black girls, women, and gender-expansive youth to lead in tech. Guiding every BGC learner is a supportive network of mentors, educators, and industry partners: champions who open doors, share insights, and help shape these future tech leaders. Together, we're growing our impact city by city, learner by learner.", link: { label: "Explore our locations", href: "/map" } },
      closing,
    ],
  },
  {
    slug: "code-along",
    title: "Code Along",
    description: "Free video coding lessons from Black Girls Code. New episodes every Saturday.",
    layout: [
      { blockType: "statement", label: "Code Along", headline: "Black Girls Code Launches", headlineHighlight: "Code Along Season 5", body: "Black Girls Code launches Code Along Season 5, its free video coding academy. New episodes drop every Saturday: build the games you love, demystify AI and train your own, then close the season with Mellody Hobson on money and leadership. Press play, build something real, and join the community.", link: { label: "Watch Latest Episode", href: PLAYLIST }, image: codeAlong },
      {
        blockType: "cardGrid", headline: "Your Path Starts Here", lede: "Workshops, volunteering and free lessons: pick the way in that fits you.",
        cards: [
          path3("Workshops", "From robots to art to AI, our programs for participants aged 7-18 make tech fun, hands-on, and confidence-building, so they leave ready to build what's next.", "Find a Workshop", "https://community.wearebgc.org/events", "lemon", workshops),
          path3("Volunteer", "Whether you code, mentor, or help behind the scenes, BGC volunteers can make a real impact and find their place in our community.", "Find Your Role", "/volunteer", "peach", volunteer),
          path3("Code Along", "Free coding lessons on YouTube. Grab a screen and a question and build right alongside us.", "Watch Now", PLAYLIST, "cobalt", codeAlong),
        ],
      },
      closing,
    ],
  },
  {
    slug: "code-clubs",
    title: "Code Clubs",
    description: "Start a free BGC Code Club in your school or community.",
    layout: [
      { blockType: "statement", label: "Free STEM learning", headline: "Code", headlineHighlight: "Clubs.", body: "Start a Code Club in your school or community! A space where girls and gender-expansive youth learn to code, build friendships, and lead together. For teachers, facilitators and community organizations.", link: { label: "Start a Code Club", href: "#start" } },
      {
        blockType: "cardGrid", headline: "How BGC Code Clubs work", lede: "Everything you need to know, in three parts.",
        cards: [
          { title: lines("Schools, CBOs and Community Groups"), label: "Who", text: "Teachers, facilitators, coaches and community organizations with a group of 15-20 girls and gender-expansive youth.", cta: "Start a Code Club", href: "#start", surface: "lemon" as const },
          { title: lines("Free STEM curriculum and support"), label: "What", text: "Hands-on projects in Scratch, JavaScript or Python: games, art, apps, websites, music, AI and more. Facilitators who host a club receive a stipend.", cta: "Start a Code Club", href: "#start", surface: "peach" as const },
          { title: lines("On your schedule"), label: "When", text: "Clubs meet for 6-8 sessions: weekly, every other week or monthly. The lessons flex to fit your group's calendar. Hosts get our monthly newsletter with program updates and opportunities.", cta: "Start a Code Club", href: "#start", surface: "cobalt" as const },
        ],
      },
      {
        blockType: "statsBand", headline: "Why Code Clubs?",
        stats: [
          { value: "37%", text: "Only about 37% of U.S. public middle schools report offering dedicated computer science coursework. Source: Code.org, CSTA & ECEP Alliance, 2024 State of Computer Science Education." },
          { value: "49% to 33%", text: "Girls make up 49% of computer science students in elementary school, but only 44% in middle school and 33% in high school. Source: Code.org, CSTA & ECEP Alliance, 2024." },
          { value: "Age 6", text: "By age 6, girls are already less likely than boys to associate brilliance with their own gender, and they begin to avoid activities described as being for \"really, really smart\" children. Source: Bian, Leslie & Cimpian, Science, 2017." },
        ],
      },
      { blockType: "statement", anchor: "start", label: "Free: curriculum and training included", headline: "Start a Code Club", headlineHighlight: "today", body: "Bring a Code Club to your school or organization. Tell us about your group and our programs team will follow up with next steps.", link: { label: "Tell us about your group", href: "/connect-with-us" } },
    ],
  },
  {
    slug: "summer-camp",
    title: "Summer Camp",
    description: "Black Girls Code Summer Camp: build your own game world with Endless Access, ages 10-17.",
    layout: [
      { blockType: "statement", label: "Summer Camp, ages 10-17", headline: "She Won't Just Play the Game.", headlineHighlight: "She'll Build It.", body: "Through our exclusive partnership with Endless Access, the studio behind Threadbare, campers step inside professional game development. They design game assets, sound effects, story elements, skill trees, and gameplay loops using real industry tools. Every participant showcases their games to family, peers, and industry professionals." , link: { label: "Volunteer at camp", href: "/volunteer" } },
      {
        blockType: "cardGrid", headline: "Skills unlocked", lede: "What campers build over the week.",
        cards: [
          { title: lines("Game Asset Design"), cta: "Programs", href: "/programs", surface: "lemon" as const },
          { title: lines("Sound Design"), cta: "Programs", href: "/programs", surface: "peach" as const },
          { title: lines("Storytelling and World Building"), cta: "Programs", href: "/programs", surface: "cobalt" as const },
          { title: lines("Skill Trees and Gameplay Loops"), cta: "Programs", href: "/programs", surface: "lemon" as const },
          { title: lines("Capstone: Present to Industry Pros"), cta: "Programs", href: "/programs", surface: "peach" as const },
        ],
      },
      { blockType: "statement", label: "Daily schedule", headline: "A day at", headlineHighlight: "camp", body: "9:00 to 9:30 AM: Arrival and breakfast. 9:30 to 10:00 AM: Icebreaker activity. 10:00 AM to 12:00 PM: Coding session 1 (beginner level). 12:00 to 1:00 PM: Lunch and social time. 1:00 to 3:00 PM: Coding session 2 (boss level). 3:00 to 3:45 PM: Guest speaker or mentor session. 3:45 to 4:00 PM: Daily survey and wrap-up" , link: { label: "Volunteer at camp", href: "/volunteer." } },
      { blockType: "closingCta" as const, headline: "Black Girls Code is seeking volunteers for our summer programs", body: "Work alongside our staff and instructors. Commitment: at least 2 consecutive days.", cta: { label: "Find Your Role", href: "/volunteer" }, surface: "lemon" as const },
    ],
  },
  {
    slug: "college-careers",
    title: "College & Careers Community",
    description: "The BGC Member Portal: your home for connection, growth, and opportunity in tech.",
    layout: [
      { blockType: "statement", label: "BGC Member Portal", headline: "Your Home for Connection,", headlineHighlight: "Growth, and Opportunity", body: "The BGC Member Portal is a vibrant digital community designed to support college students, recent grads, and early-career professionals navigating their path in tech and beyond. Whether you're looking to grow your network, sharpen your skills, or explore new opportunities, you'll find your people here.", link: { label: "Sign In", href: COMMUNITY }, image: community },
      { blockType: "statement", label: "Inside the portal", headline: "Find", headlineHighlight: "Your Tribe", body: "A supportive community of STEAM learners and professionals. Real-time peer advice and mentorship. Exclusive job and internship opportunities. Events, workshops, and panels tailored to your career goals. Forums for collaboration, storytelling, and support. This is your space to ask questions, share wins, get inspired, and build your career, alongside others who get it." , link: { label: "Get Started", href: COMMUNITY } },
      { blockType: "statement", label: "Who it's for", headline: "Built for", headlineHighlight: "you", body: "College students and recent grads (0-5 years experience). STEAM learners and professionals. Femme, nonbinary, and gender-expansive individuals. Anyone 18+ passionate about tech and community. Not in college yet? Already well into your career? You're still welcome. While this space is focused on early-career professionals, we're expanding our content to serve learners at every stage, and you're part of that growth." , link: { label: "Get Started", href: COMMUNITY } },
      { blockType: "closingCta", headline: "Join the BGC Member Portal", body: "Step 1: Fill out the Member Portal request form. Step 2: Our team will review your request within 7 days. Step 3: If accepted, you'll receive a welcome email with everything you need to get started. Step 4: Log in, explore, and engage.", cta: { label: "Get Started", href: COMMUNITY }, surface: "lemon" as const },
    ],
  },
  {
    slug: "the-forge",
    title: "The Forge",
    description: "The Forge: the next evolution of BGC, an intergenerational tech and AI hub piloting in Inglewood.",
    layout: [
      { blockType: "statement", label: "The Next Evolution of BGC", headline: "The Future Is Being Built Next Door,", headlineHighlight: "but Who Gets the Key?", body: "Technology is transforming every sector, from health to construction to creative industries. Yet without urgent action, entire communities risk being left behind in the very economy they drive as consumers and culture shapers.", link: { label: "Donate Now", href: DONATE } },
      { blockType: "statement", label: "The next evolution of BGC", headline: "An intergenerational", headlineHighlight: "tech and AI hub", body: "The first of its kind, designed to equip all of our communities ages 7 to 95 with the skills, networks, and confidence to thrive in today's rapidly evolving economy. The first one will be piloted in Inglewood." , link: { label: "Donate Now", href: DONATE } },
      { blockType: "statement", label: "What makes The Forge unique", headline: "Built for", headlineHighlight: "every generation", body: "Intergenerational Impact: serving ages 7-95 for lifelong learning and community advancement. AI Literacy and Future Skills: integrated AI training for high-growth roles. Stackable Credentials: certifications mapped to tech and green-tech careers for family-sustaining wages. Community-Led Learning: local experts and scholars in residence for culturally relevant programs." , link: { label: "Donate Now", href: DONATE } },
      { blockType: "statement", label: "A look back", headline: "The FORGE pop-up series", headlineHighlight: "in Inglewood", body: "This summer, Inglewood showed up and showed out. On August 9, we kicked off The FORGE, BGC's vision for an intergenerational tech + AI hub, with AI for Families, an evening of hands-on learning and real talk. Families explored an interactive AI bias activity led by Dr. Avriel Epps (BGC's AI Expert-in-Residence), heard a fireside conversation with Former U.S. Congressman Tony Cárdenas and BGC CEO Cristina Mancini, and got a behind-the-scenes look at Code Along Jr. with host Kalani Jules. We kept the momentum going on September 13 with Digital Safety for All, a practical, community-driven conversation about staying safe online, at home and at work. Our panel featured Dr. Elizabeth Milovidov (Roblox), Ret. FBI Special Agent Perry Woo, Donald Sumbry (Upbound), and Dr. Jay Barnett, sharing actionable tools for protecting kids, elders, small businesses, and our own well-being in a 24/7 digital world. Big thanks to Waymo for supporting the event, and to our partners and volunteers who made the day seamless. Thank you to every student, parent, educator, leader, and neighbor who joined us. Your energy and curiosity are building The FORGE into what it's meant to be: a space where creativity, learning, and opportunity thrive." , link: { label: "Donate Now", href: DONATE } },
      { blockType: "closingCta", headline: "Get Involved with The Forge", body: "The Forge is more than a tech hub. It's a movement to make the future of AI, innovation, and opportunity accessible to everyone, from kids to grandparents. Every gift, big or small, helps forge pathways to equity, innovation, and generational change.", cta: { label: "Donate now", href: DONATE }, surface: "lemon" as const },
    ],
  },
  {
    slug: "map",
    title: "The BGC Community",
    description: "Across the country, BGC is growing its impact city by city. Explore our locations.",
    layout: [
      {
        blockType: "cityMap", headline: "The BGC Community",
        lede: "Across the country, BGC is launching a powerful community of Black girls, women, and gender-expansive youth to lead in tech. Guiding every BGC learner is a supportive network of mentors, educators, and industry partners: champions who open doors, share insights, and help shape these future tech leaders. Together, we're growing our impact city by city, learner by learner. Explore our locations and join the movement.",
        image: usMap,
        cities: [
          { name: "Los Angeles", description: "BGC workshops, camps, and community events across the Los Angeles area. Find a session near you.", x: 11, y: 62 },
          { name: "New York", description: "BGC workshops, camps, and community events across New York, including our Brooklyn summer camp. Find a session near you.", x: 92, y: 34 },
        ],
      },
      { blockType: "closingCta", headline: "Find a program near you", body: "Choose a city and an age group to see what is open to you.", cta: { label: "Find a Program", href: "/programs" }, surface: "lemon" as const },
    ],
  },
];

for (const def of PAGES) {
  const page = { title: def.title, site: "bgc" as const, slug: def.slug, description: def.description, layout: def.layout, _status: "published" as const };
  const found = await payload.find({ collection: "pages", where: { site: { equals: "bgc" }, slug: { equals: def.slug } }, limit: 1, draft: true });
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const saved = found.docs[0] ? await payload.update({ collection: "pages", id: found.docs[0].id, data: page as any }) : await payload.create({ collection: "pages", data: page as any });
  console.log(`bgc page /${saved.slug}: ${saved.layout?.length ?? 0} blocks, published`);
}
process.exit(0);
