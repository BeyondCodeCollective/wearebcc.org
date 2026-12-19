import { routes, signupFor, siteFooter, siteHeader } from "./site";
import type { FormMessages, HomeContent } from "./types";

/**
 * Home, v0.1. Every word and link on the page lives here.
 * Copy is taken exactly from docs/design/v0-1/S-Home-9616.dc.html.
 *
 * Three things in this file are not from the design and are marked NOT IN DESIGN:
 * the form success and error lines (borrowed from the existing site), the link
 * targets (the design links to pages that do not exist yet) and the event times.
 */

const IMG = "/images/v01";

/** Link targets. The design links to S-*.dc.html pages: the route map says where each one lives. */
const to = routes;

/** NOT IN DESIGN: the design has no success or error state. Lines reused from the existing site. */
const formMessages: FormMessages = {
  success: "You're on the list.",
  successBody: "We'll be in touch as cohorts and Labs open up.",
  error: "Something went wrong. Please try again.",
};

/** All event times are Eastern unless a row says otherwise. NOT CONFIRMED. */
const EASTERN = "America/New_York";

export const home: HomeContent = {
  header: siteHeader({ homeHref: to.top }),

  hero: {
    headline: [{ text: "Free AI skills" }, { text: "for every generation.", highlight: true }],
    // NOT IN DESIGN: "students" added. Visitors aged 16 to 24 doubted the site was for them (run 6, 2026-11-27).
    lede: "Free courses, live workshops, and in-person Centers that teach anyone to use AI with confidence: students, first-timers, career changers, athletes, and grandparents alike.",
    form: {
      label: "Email address",
      placeholder: "you@example.com",
      submit: "Sign up",
      helper: "Get on the list and we will point you to the right program.",
      subscribe: { endpoint: "/api/subscribe", source: "home-v01-hero" },
      messages: formMessages,
    },
    cta: { label: "Find your program", href: to.homePrograms },
    // NOT IN DESIGN: the design's office-meeting photo read as a corporate site. This is a Beyond Code class.
    image: {
      src: `${IMG}/wwd-class.jpg`,
      alt: "Young learners in Beyond Code Collective sweatshirts at a class",
      position: "center 40%",
    },
    // Collage, same four-slot layout as the About opener. No single photo was strong enough alone.
    photos: [
      { src: `${IMG}/home-opener-selfie.jpg`, alt: "Three adults of different generations smiling for a selfie", position: "55% 50%" },
      { src: `${IMG}/about-group-laptops.jpg`, alt: "Three people laughing together around a table with laptops", position: "center 35%" },
      { src: `${IMG}/home-opener-group-sweatshirts.jpg`, alt: "A class of learners in Beyond Code Collective sweatshirts posing together", position: "center 40%" },
      { src: `${IMG}/home-collage-friends-laughing.jpg`, alt: "Two friends of different generations laughing together against a blue wall", position: "50% 15%" },
    ],
  },

  // The design shows Wed, Nov 18. That date has passed, so the bar hides itself.
  nextUp: {
    label: "[Next up]",
    text: "Wed, Nov 18 · Beyond Code Dialogues · Live on LinkedIn",
    cta: { label: "Save my spot", href: to.events },
    startsAt: "2026-11-18T00:00:00-05:00",
    timeZone: EASTERN,
    timeTbd: true,
  },

  about: {
    headline: "AI is reshaping work.",
    headlineHighlight: "Navigate it with us.",
    // NOT IN DESIGN: the design sets "[Our mission]" as a label over the sentence. Mica asked for one line (2026-11-23).
    body: "Our mission: build intergenerational access in the technologies of today and tomorrow.",
    link: { label: "About Beyond Code", href: to.story },
    image: { src: `${IMG}/mission.jpg`, alt: "A group of builders gathered close together, laughing", position: "center 30%" },
  },

  // NOT IN DESIGN: the design has four cards. Visitors asked for doors of their own: musicians were sent to
  // the athletes' page, and working adults, families and people who want to code had no card (run 6, 2026-11-27).
  paths: {
    headline: "PICK THE PATH THAT SOUNDS LIKE YOU.",
    lede: "Four ways in. Each one opens the programs built for it.",
    cards: [
      {
        title: ["I want", "to build."],
        cta: "Find a program",
        href: to.homePrograms,
        surface: "cobalt",
        image: { src: `${IMG}/cathy.jpg`, alt: "Cathy, smiling in a bright pink cardigan", position: "center 8%" },
      },
      {
        title: ["I have", "questions."],
        cta: "Ask at a live session",
        href: to.events,
        surface: "lemon",
        image: {
          src: `${IMG}/questions.jpg`,
          alt: "Two people in conversation, one gesturing mid-sentence",
          position: "center 30%",
        },
      },
      {
        title: ["I learn", "best in", "person."],
        titleHighlight: true,
        cta: "See the centers",
        href: to.centers,
        surface: "forest",
        image: { src: `${IMG}/street-group.jpg`, alt: "Four people leaning in and reaching toward the camera on a city street", position: "center 35%" },
      },
      {
        title: ["I’m in", "music or", "sports."],
        cta: "Explore Beyond the Game",
        href: to.beyondTheGame,
        surface: "crimson",
        image: { src: `${IMG}/kleon.jpg`, alt: "Kleon Penn in his purple basketball jersey", position: "center 4%" },
      },
    ],
  },

  events: {
    headline: "What’s upcoming.",
    note: "Always no cost to you, thanks to our partners.",
    filterLabel: "Filter events",
    filters: [
      { id: "all", label: "All" },
      { id: "virtual", label: "Virtual" },
      { id: "in-person", label: "In person" },
      { id: "linkedin-live", label: "Streamed on LinkedIn" },
      { id: "open", label: "Open to the public" },
    ],
    // Where the design gives no time, timeTbd keeps the
    // event up until the end of its day. An event hides itself once it starts.
    events: [
      {
        id: "older-adult-ai-lab-2026-12-02",
        title: "Older Adult AI Lab",
        description: "An introduction to AI for older adults, hosted with Hudson Guild.",
        startsAt: "2026-12-02T00:00:00-05:00",
        timeZone: EASTERN,
        timeTbd: true,
        tags: ["in-person"],
        meta: ["[In person]", "[New York]"],
        facts: [
          { label: "Where", value: "In person in New York, hosted with Hudson Guild." },
          { label: "For", value: "Older adults" },
        ],
        image: { src: `${IMG}/headphones.jpg`, alt: "", position: "center 42%" },
        signup: { label: "Save my free seat", href: signupFor("older-adult-ai-lab-2026-12-02") },
      },
      {
        id: "dialogues-2026-12-04",
        title: "Beyond Code Dialogues",
        description: "We interview the builders, multi-hyphenates, and thinkers shaping our world.",
        startsAt: "2026-12-04T00:00:00-05:00",
        timeZone: EASTERN,
        timeTbd: true,
        tags: ["virtual", "linkedin-live", "open"],
        meta: ["[Streamed on LinkedIn]", "[Virtual]", "[Open to the public]"],
        facts: [
          { label: "Where", value: "Online, streamed live on LinkedIn" },
          { label: "For", value: "Open to the public" },
        ],
        image: { src: `${IMG}/dialogues-boyd.jpg`, alt: "Dr. Brian Boyd", position: "center 20%" },
        signup: { label: "Save my free seat", href: signupFor("dialogues-2026-12-04") },
      },
      {
        id: "beyond-lab-2026-12-08",
        title: "Beyond Lab",
        description: "A live online workshop on AI and entrepreneurship.",
        startsAt: "2026-12-08T00:00:00-05:00",
        timeZone: EASTERN,
        timeTbd: true,
        tags: ["virtual", "open"],
        meta: ["[Virtual]", "[Open to the public]"],
        facts: [
          { label: "Where", value: "Online" },
          { label: "For", value: "Open to the public" },
        ],
        image: { src: `${IMG}/labs.jpg`, alt: "", position: "center 37%" },
        signup: { label: "Save my free seat", href: signupFor("beyond-lab-2026-12-08") },
      },
      {
        id: "beyond-lab-2027-01-12",
        title: "Beyond Lab",
        description: "A live online workshop on AI and entrepreneurship.",
        startsAt: "2027-01-12T18:00:00-05:00",
        timeZone: EASTERN,
        tags: ["virtual"],
        meta: ["[Virtual]", "[6:00–7:30 PM ET]"],
        facts: [
          { label: "Time", value: "6:00 to 7:30 PM Eastern" },
          { label: "Where", value: "Online" },
          { label: "For", value: "Everyone" },
        ],
        image: { src: `${IMG}/labs.jpg`, alt: "", position: "center 37%" },
        signup: { label: "Save my free seat", href: signupFor("beyond-lab-2027-01-12") },
      },
      {
        id: "beyond-ready-2027-01",
        title: "Field Ready",
        description: "An 8-week course that teaches people in any role to work with AI.",
        // The design says only "Starts Jan". Shown until January ends.
        startsAt: "2027-01-01T00:00:00-05:00",
        hideAfter: "2027-02-01T00:00:00-05:00",
        timeZone: EASTERN,
        dateLabel: { eyebrow: "Starts", value: "Jan" },
        tags: [],
        meta: ["[8 weeks]", "[Free]", "[18+]"],
        facts: [
          { label: "Starts", value: "January 2027" },
          { label: "Length", value: "8 weeks" },
          { label: "For", value: "People in any role" },
          { label: "Cost", value: "Free" },
        ],
        image: { src: `${IMG}/field-ready.jpg`, alt: "", position: "center 25%" },
        signup: { label: "Join the waitlist", href: `${to.beyondReady}#join` },
      },
    ],
    empty: { text: "Nothing on the calendar for this filter right now.", reset: "See all events" },
    calendar: { label: "See the full calendar", href: to.events },
  },

  programs: {
    headline: "Start here.",
    promise: {
      title: "Free to learners",
      note: "Thanks to our partners",
      body: "No technical experience needed, just a willingness to learn.",
    },
    programs: [
      // NOT IN DESIGN: Code Along Beyond was one link in the line below. Visitors asked for a row of its own. First in the list, right under the hero (Fonz, 2026-12-17).
      {
        title: "Code Along Beyond",
        description: "A free coding academy on YouTube. Real projects, built step by step.",
        tags: [{ label: "[All ages]" }, { label: "[On YouTube]" }, { label: "[Free]" }],
        cta: { label: "Watch Code Along", href: to.codeAlong },
        image: {
          src: `${IMG}/ca-hero-still.jpg`,
          alt: "Destiney Williams and Daniel Ray on the Code Along set",
          position: "center 20%",
        },
      },
      {
        title: "Field Ready",
        description: "An 8-week course that teaches people in any role to work with AI.",
        tags: [{ label: "[18+]" }, { label: "[8 weeks]" }, { label: "[Free]" }, { label: "[Starts Jan]" }],
        cta: { label: "Join the waitlist", href: `${to.beyondReady}#join` },
        image: {
          src: `${IMG}/field-ready.jpg`,
          alt: "Two women seated at a small table, looking at a laptop together",
          position: "center 25%",
        },
      },
      {
        title: "Beyond Labs",
        description: "Live online workshops, one topic per session.",
        tags: [
          { label: "[18+]" },
          { label: "[1 session]" },
        ],
        // NOT IN DESIGN: this button left for bccacademy.io without saying so. Labs sessions are listed on Events.
        cta: { label: "See upcoming Labs", href: to.events },
        image: { src: `${IMG}/labs.jpg`, alt: "A person seated in a chair by a city window, hands folded", position: "center 37%" },
      },
      {
        title: "Beyond Centers",
        description: "Hands-on learning in person. Atlanta, New York, Los Angeles and more.",
        tags: [{ label: "[All ages]" }, { label: "[National]" }],
        cta: { label: "See the Centers", href: to.centers },
        image: {
          src: `${IMG}/smiling-group.jpg`,
          alt: "Three generations laughing together",
          position: "center 30%",
        },
      },
    ],
    // NOT IN DESIGN: Code Along Beyond has its own row above. "ASK ME ANYTHING" is off the list
    // until a session with that name is on the calendar: its link led to a page that never mentions it.
    more: {
      label: "[More ways in]",
      links: [
        { label: "Beyond Code Dialogues", href: "https://www.youtube.com/playlist?list=PLAcP3ysz5zPw", external: true },
        { label: "Beyond the Game", href: to.beyondTheGame },
        { label: "Beyond the Music", href: to.beyondTheMusic },
      ],
    },
  },

  impact: {
    headline: "Real people. Real results.",
    stats: [
      { value: "510+", text: "learners served in first eight months." },
      { value: "100%", text: "of Beyond Centers learners taught what they learned to someone else." },
      { value: "2.3M", text: "views of Code Along Beyond in its first month." },
    ],
    quote: {
      // NOT IN DESIGN: label so the quote reads as a testimonial (Mica, 2026-11-23).
      label: "From our learners",
      // Three Home for the Summer learners, in their own words, with the photos they sent (Mica, 2026-12).
      // The words are theirs: correct a typo with them, never rewrite a line.
      text: "“This program reminded me that growth isn’t just about the technical skills you build, it’s about the confidence, connections, and clarity you walk away with.”",
      attribution: "SARAH F., HOME FOR THE SUMMER PROGRAM",
      // NOT IN DESIGN: goes to the impact report while the Impact page is hidden (Mica, 2026-11-23).
      link: { label: "Read the impact report", href: to.impactReport },
      image: { src: `${IMG}/learner-sarah.jpg`, alt: "Sarah F., a Home for the Summer learner", position: "center" },
      more: [
        {
          text: "“It was truly an unforgettable week, and I had a great time building the necessary skills to be successful in the future.”",
          attribution: "JOSIAH J., HOME FOR THE SUMMER PROGRAM",
          image: { src: `${IMG}/learner-josiah.jpg`, alt: "Josiah J., a Home for the Summer learner", position: "center" },
        },
        {
          text: "“This program pushed me outside of my comfort zone and showed me that I’m capable of learning and applying new technology much faster than I expected.”",
          attribution: "ZACHARY M., HOME FOR THE SUMMER PROGRAM",
          image: { src: `${IMG}/learner-zachary.jpg`, alt: "Zachary M., a Home for the Summer learner", position: "center" },
        },
      ],
    },
  },

  film: {
    headline: "See the work.",
    body: "Who Beyond Code is for and what builders make here.",
    label: "[Watch the film on YouTube]",
    play: {
      label: "Play the Beyond Code film on YouTube (opens in a new tab)",
      href: "https://www.youtube.com/watch?v=-JEj-7AS7Kc&t=1s",
    },
    // The design has a grey box reading "Video" here. The still is the one Donate uses for the same film.
    poster: { src: `${IMG}/video-thumb.jpg`, alt: "The Beyond Code cohort together", position: "center" },
  },

  partners: {
    label: "[Building with]",
    ariaLabel: "Partners and press",
    logos: [
      { src: `${IMG}/logos/take-two.png`, alt: "Take-Two Interactive", width: 500, height: 420, maxHeight: 48 },
      { src: `${IMG}/logos/zapier.png`, alt: "Zapier", width: 800, height: 221, maxHeight: 36 },
      { src: `${IMG}/logos/nextera.png`, alt: "NextEra Energy", width: 224, height: 103, maxHeight: 48 },
      { src: `${IMG}/logos/nba-foundation.png`, alt: "NBA Foundation", width: 800, height: 382, maxHeight: 44 },
      { src: `${IMG}/logos/atdc.png`, alt: "Georgia Tech ATDC", width: 379, height: 181, maxHeight: 48 },
      { src: `${IMG}/logos/waymo.png`, alt: "Waymo", width: 766, height: 413, maxHeight: 44 },
      { src: `${IMG}/logos/serpentine.png`, alt: "Serpentine Galleries", width: 1074, height: 228, maxHeight: 36 },
      { src: `${IMG}/logos/ibm.png`, alt: "IBM", width: 467, height: 179, maxHeight: 36 },
      {
        src: `${IMG}/logos/worksource-georgia.png`,
        alt: "Atlanta Regional Workforce Board, WorkSource Georgia",
        width: 300,
        height: 238,
        maxHeight: 56,
      },
    ],
  },

  partnerCta: {
    headline: "Hire, partner, or fund.",
    columns: [
      {
        label: "[Employers]",
        title: "HIRE",
        body: "Meet learners who have built working projects on real problems. Talk with us about hiring our graduates and finding the right fit for your organization.",
        cta: { label: "Talk to us", href: to.partner },
        image: { src: `${IMG}/hire.jpg`, alt: "A builder at a desk, smiling over her shoulder", position: "center 22%" },
      },
      {
        label: "[WORKFORCE BOARDS AND EMPLOYERS]",
        title: "PARTNER",
        body: "We adapt Field Ready to your company, your community, and your goals. Collaborate with us to shape it around your work, and run it alongside your existing programs.",
        cta: { label: "Partner with us", href: to.partner },
        image: {
          src: `${IMG}/partner.jpg`,
          alt: "Four colleagues of different ages gathered around a laptop",
          position: "center 25%",
        },
      },
      {
        label: "[Funders]",
        title: "Fund the work",
        body: "Help keep these programs free for the builders who show up, so they can stay focused on the future with no cost standing in their way.",
        cta: { label: "Fund a program", href: to.donate },
        image: { src: `${IMG}/circle-looking-up.jpg`, alt: "Builders lying in a circle, looking up", position: "center" },
      },
    ],
  },

  signup: {
    ariaLabel: "Sign up",
    sentence: {
      intro: "Hi, I’m",
      name: { label: "Your first name", placeholder: "your first name" },
      want: "and I want to",
      interest: {
        label: "What you want to do",
        options: [
          "build with AI",
          "learn in person",
          "join live conversations",
          "grow as an athlete",
          "grow in my music career",
          "hire or partner",
          "volunteer",
        ],
      },
      place: "in",
      zip: { label: "Your ZIP code", placeholder: "your ZIP code" },
      cityEnd: ".",
      write: "Write to me in",
      language: { label: "Language", options: ["English", "Español"] },
      at: "at",
      email: { label: "Your email", placeholder: "you@example.com" },
      end: ".",
    },
    submit: "Sign me up",
    note: "We never share your details. Unsubscribe any time.",
    subscribe: { endpoint: "/api/subscribe", source: "home-v01" },
    messages: formMessages,
    sticker: { src: `${IMG}/stickers/arrows.png`, alt: "" },
  },

  footer: siteFooter(),
};