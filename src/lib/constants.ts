export const SITE = {
  name: "Beyond Code Collective",
  shortName: "Beyond Code",
  tagline: "For The Future",
  url: "https://www.wearebcc.org",
  donateUrl: "https://donorbox.org/beyondcodecollective",
} as const;

/** YouTube video id for the year-end video on /donate. Empty shows a "coming soon" state. */
export const DONATE_VIDEO_ID = "";
/** Self-hosted year-end video (1080p MP4). Takes priority over the YouTube id. */
export const DONATE_VIDEO_SRC = "/video/donate-eoy.mp4";
export const DONATE_VIDEO_POSTER = "/images/donate/eoy-poster.jpg";
export const DONATE_CAMPAIGN = "bcc-whos-coding-your-future";

export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Initiatives", href: "#initiatives" },
  { label: "Partners", href: "#partners" },
  { label: "Resources", href: "#resources" },
  { label: "Get Involved", href: "#get-involved" },
] as const;

export const PILLARS = [
  {
    title: "Intergenerational Opportunity",
    description:
      "An ecosystem where all generations participate; not a pipeline that serves one age group, but a model that meets learners wherever they are in life.",
  },
  {
    title: "All Technologies",
    description:
      "From digital fluency and data literacy to automation, cybersecurity, and responsible AI, we prepare learners for the full range of tools they'll encounter.",
  },
  {
    title: "Today & Tomorrow",
    description:
      "Programming that keeps communities relevant now and ready for what's next, as the workforce changes in real time.",
  },
  {
    title: "Adaptive Programming",
    description:
      "Curriculum that evolves with the industry — adjusting content, delivery, and outcomes to match where learners and employers are headed.",
  },
] as const;

export const INITIATIVES = [
  {
    title: "Beyond The Game",
    description:
      "A national, cohort-based workforce program for transitioning professional and NCAA student-athletes. Bridges the digital skill divide with technical leads teaching live classes, plus wraparound support from corporate readiness to job placement.",
    contact: "partnerships@wearebcc.org",
  },
  {
    title: "Beyond Centers",
    description:
      "Place-based hubs blending tech education, workforce development, and community engagement for learners of all ages — from K-12 to adults looking to upskill or pivot into tech careers.",
    contact: "partnerships@wearebcc.org",
    quizUrl: "https://bcc-guidance-quiz.vercel.app/",
  },
  {
    title: "Beyond Code Catalysts",
    description:
      "Career pathways for 18+ learners combining accessible training, hands-on projects, and career readiness support. No traditional tech background required.",
    contact: "partnerships@wearebcc.org",
  },
] as const;

export const PRESS_FEATURES = [
  { name: "Forbes", href: "https://www.forbes.com/sites/pauleannareid/2025/06/18/how-cristina-mancini-is-rewriting-the-future-of-tech-and-who-gets-to-code-it/" },
  { name: "CNBC", href: "https://www.cnbc.com/2025/10/24/ceo-cristina-mancini-the-no-1-trait-workers-need-for-success.html" },
  { name: "Essence", href: "https://www.essence.com/news/money-career/the-future-of-tech-depends-on-whos-coding-it/" },
  { name: "Fast Company", href: "https://www.fastcompany.com/user/cristinamancini" },
  { name: "Mashable", href: "https://mashable.com/article/black-girls-who-code-representation" },
  { name: "Black Enterprise", href: "https://www.blackenterprise.com/black-girls-code-ceo-sponsor-mentor-tech/" },
] as const;

export const PARTNERS = [
  "IF/THEN",
  "NextEra Energy",
  "Zapier",
  "ATDC Georgia Tech",
  "Spelman College",
  "Serpentine",
] as const;

export const AUDIENCE_SEGMENTS = [
  "Student (7-17)",
  "Learner (18+)",
  "Parent / Family",
  "Career Changer",
  "Employer",
  "Partner / Donor",
] as const;

export const CONTACT = {
  info: "info@wearebcc.org",
  partnerships: "partnerships@wearebcc.org",
} as const;

// Shown in the footer. Kept separate from CONTACT, which the footer renders
// as a list of mailto links.
export const ORG_ADDRESS = {
  street: "1714 Franklin Street, Suite 100",
  cityStateZip: "Oakland, CA 94612",
  phone: "(510) 398-0880",
  phoneE164: "+1-510-398-0880",
  phoneHref: "tel:+15103980880",
} as const;

export const RESOURCES = [
  {
    title: "Beyond Code Collective One-Pager",
    description:
      "An overview of Beyond Code Collective — mission, initiatives, and how to get involved.",
    type: "PDF" as const,
    href: "/resources/Beyond-Code-Collective-One-Pager.pdf",
  },
  {
    title: "Beyond Centers Overview",
    description:
      "Details on our place-based tech hubs blending education, workforce development, and community engagement.",
    type: "LINK" as const,
    href: "https://www.wearebcc.org/beyond-code-centers",
    external: true as const,
  },
] as const;

export const FEATURED_VIDEO = {
  title: "The Future Is All Of Ours",
  embedUrl: "https://www.youtube.com/embed/-JEj-7AS7Kc",
  thumbnailUrl: "/images/video-thumbnail.jpg",
} as const;

export const TEAM_LEADERSHIP = [
  {
    name: "Mica Le John",
    role: "Executive Director",
    bio: "micaLeJohn",
    image: "/images/council/mica-le-john-v2.png",
  },
  {
    name: "Jihan Johnston-McGlotten",
    role: "Managing Director, Beyond Centers",
    bio: "jihanJohnstonMcGlotten",
    image: "/images/council/jihan-johnston-mcglotten-v2.png",
  },
  {
    name: "Ramon Clemente",
    role: "Head of Beyond The Game",
    bio: "ramonClemente",
    image: "/images/council/ramon-clemente.jpg",
  },
] as const;

export const COUNCIL_MEMBERS = [
  { name: "Mark Stephen Meadows", org: "NASA", image: "/images/council/mark-meadows.png" },
  { name: "Jennifer Clark", org: "YouTube", image: "/images/council/jennifer-clark.png" },
  { name: "Christopher Douglas", org: "Xbox", image: "/images/council/christopher-douglas.png" },
  { name: "Max Murphy", org: "AI Technologist", image: "/images/council/max-murphy.png" },
  { name: "Darrell Booker", org: "Seven and Grace", image: "/images/council/darrell-booker.png" },
  { name: "Sofía De Jesus", org: "UT Austin", image: "/images/council/sofia-de-jesus.png" },
  { name: "Dr. José Morey", org: "Ad Astra Media", image: "/images/council/jose-morey.png" },
] as const;

export const FOUNDER = {
  name: "Cristina Mancini",
  title: "Founder & CEO",
  image: "/images/cristina-mancini.jpg",
  bio: "Cristina Mancini is the visionary Founder & CEO of Beyond Code Collective (BCC), a new national ecosystem built to close the AI literacy gap and unlock digital dignity for communities long excluded from the future of work. She created BCC to answer a transformative question: What if every community had permanent, culturally grounded access to the skills and pathways that define the next decade of innovation and the future of work?",
  quote:
    '"I want people to know that tech is for everyone, and it doesn\'t matter how old you are or where you are in life. This is an incredible moment in time where you can opt in and affect change at great scale, so there\'s no wrong answer to how you start. Just start."',
  quoteAttribution: "Cristina Mancini For Forbes",
} as const;
