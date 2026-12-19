import type { EventsPageContent, SessionEvent } from "./events.types";
import type { LinkRef } from "./types";
import { home } from "./home";
import { stickers } from "./stickers";
import { articleRoute, routes, signupFor, siteFooter, siteHeader } from "./site";

/**
 * Events, v0.1. Every word and link on the page lives here.
 * Copy is taken exactly from docs/design/v0-1/S-Events-u237.dc.html.
 */

const IMG = "/images/v01";
const to = routes;

/**
 * Start times, time zones, hide times, the facts list and the sign-up link are
 * the Home page's, matched by id,
 * so the two pages can never disagree. NOT CONFIRMED.
 */
const homeEvents = home.events.events;
/** Opens the visitor's mail app, addressed to partnerships, with the subject filled in. */
const FIELD_READY_ATLANTA_MAIL = `mailto:partnerships@wearebcc.org?subject=${encodeURIComponent("Field Ready Atlanta: I’m interested")}`;

function timing(id: string) {
  const match = homeEvents.find((event) => event.id === id);
  if (!match) throw new Error(`Events: no Home event with id ${id}`);
  const { startsAt, timeZone, timeTbd, hideAfter, tags, signup } = match;
  return { startsAt, timeZone, timeTbd, hideAfter, tags, signup };
}

const sessions: SessionEvent[] = [
  {
    id: "older-adult-ai-lab-2026-12-02",
    ...timing("older-adult-ai-lab-2026-12-02"),
    title: "Older Adult AI Lab",
    description: "A friendly, hands-on start with AI for older adults.",
    meta: ["[In person]", "[New York]"],
    image: { src: `${IMG}/headphones.jpg`, alt: "", position: "center 42%" },
    flyer: { tone: "green", tilt: 1.5, text: "A friendly, hands-on start with AI for older adults." },
  },
  {
    id: "dialogues-2026-12-04",
    ...timing("dialogues-2026-12-04"),
    title: "Beyond Code Dialogues",
    description: "We interview the builders, multi-hyphenates, and thinkers shaping our world.",
    descriptionTail: {
      lead: "Up next",
      rest: ": Dr. Brian Boyd, Executive Director, Frank Porter Graham Institute at University of North Carolina-Chapel Hill.",
    },
    meta: ["[LinkedIn Live]", "[Virtual]", "[Open to the public]"],
    image: { src: `${IMG}/dialogues-boyd.jpg`, alt: "Dr. Brian Boyd", position: "center 20%" },
    flyer: {
      tone: "cobalt",
      tilt: -1.5,
      text: "We interview the builders, multi-hyphenates, and thinkers shaping our world.",
      meta: ["[LinkedIn Live]", "[Virtual]"],
    },
  },
  {
    id: "beyond-lab-2026-12-08",
    ...timing("beyond-lab-2026-12-08"),
    title: "Beyond Lab",
    description: "A live online workshop on AI and entrepreneurship.",
    meta: ["[Virtual]", "[Open to the public]"],
    image: { src: `${IMG}/labs.jpg`, alt: "", position: "center 37%" },
    flyer: { tone: "lemon", tilt: 2, text: "A live online workshop on AI and entrepreneurship." },
  },
  {
    id: "beyond-ready-lab-2026-12-14",
    startsAt: "2026-12-14T12:00:00-05:00",
    timeZone: "America/New_York",
    tags: ["virtual"],
    signup: { label: "Save my free seat", href: signupFor("beyond-ready-lab-2026-12-14") },
    title: "Field Ready Lab",
    description: "A live online lab for learners who want to gain applied AI skills and learn about the Field Ready program.",
    meta: ["[Virtual]", "[12:00 PM ET]"],
    image: { src: `${IMG}/field-ready.jpg`, alt: "", position: "center 25%" },
    flyer: {
      tone: "crimson",
      tilt: -2,
      text: "A live online lab for learners who want to gain applied AI skills and learn about the Field Ready program.",
    },
  },
  {
    id: "beyond-lab-2027-01-12",
    ...timing("beyond-lab-2027-01-12"),
    title: "Beyond Lab",
    description: "A live online workshop on AI and entrepreneurship.",
    meta: ["[Virtual]", "[6:00–7:30 PM ET]"],
    image: { src: `${IMG}/events-labs-1181260.jpg`, alt: "A group of learners coding together at laptops", position: "center 37%" },
    flyer: { tone: "peach", tilt: 1.5, text: "A live online workshop on AI and entrepreneurship." },
  },
  {
    id: "beyond-ready-2027-01",
    ...timing("beyond-ready-2027-01"),
    title: "Field Ready",
    description: "Eight weeks to learn to work with AI in the job you already have.",
    // The design says only "Starts Jan".
    dateLabel: { eyebrow: "Starts", value: "Jan" },
    meta: ["[8 weeks]", "[Any role]"],
    image: { src: `${IMG}/events-field-ready-7490819.jpg`, alt: "An older white woman and a Black woman looking at a laptop together", position: "center 25%" },
    flyer: {
      tone: "cobalt",
      tilt: -1.5,
      text: "Eight weeks to learn to work with AI in the job you already have.",
    },
  },
  // NOT IN DESIGN: Field Ready in Atlanta (Mica, 2026-12). All that is set is the week, so the row says
  // only that. The button opens an email to partnerships, who answer each one. It is not in the Home
  // list, so its timing is written here.
  {
    id: "field-ready-atlanta-2027-01",
    startsAt: "2027-01-18T00:00:00-05:00",
    hideAfter: "2027-01-25T00:00:00-05:00",
    timeZone: timing("beyond-ready-2027-01").timeZone,
    tags: [],
    title: "Field Ready: Atlanta",
    description: "Field Ready comes to Atlanta the week of January 18. Tell us you’re interested and we’ll write back with the details.",
    dateLabel: { eyebrow: "Week of", value: "Jan 18" },
    meta: ["[Atlanta]"],
    image: { src: `${IMG}/smiling-group.jpg`, alt: "", position: "center 30%" },
    signup: { label: "Express interest", href: FIELD_READY_ATLANTA_MAIL },
    flyer: { tone: "lemon", tilt: 1, text: "Field Ready comes to Atlanta the week of January 18." },
  },
];

/** The links this page's design adds to the end of the footer's last column. */
export const eventsFooterLinks: LinkRef[] = [
  { label: "YouTube", href: "https://www.youtube.com/@BeyondCodeCollective", external: true },
];

export const events: EventsPageContent = {
  header: siteHeader({ current: "Events" }),
  footer: siteFooter({ extraLinks: eventsFooterLinks }),
  hero: {
    breadcrumbLabel: "Breadcrumb",
    breadcrumb: [{ label: "Home", href: to.home }, { label: "Events" }],
    headline: "JOIN A SESSION.",
    lede: "Pick one (or two!) and save your spot.",
    note: "Always no cost to you, thanks to our partners.",
    boardLabel: "Upcoming sessions, pinned like flyers on a board",
  },
  sessions,
  list: {
    sticker: stickers.arrows,
    filterLabel: "Filter events",
    filters: [
      { id: "all", label: "All" },
      { id: "virtual", label: "Virtual" },
      { id: "in-person", label: "In person" },
      { id: "linkedin-live", label: "LinkedIn Live" },
      { id: "open", label: "Open to the public" },
    ],
    // NOT IN DESIGN: the design has no empty state. Reused from Home.
    empty: home.events.empty,
  },
  archive: {
    headline: "SOME PAST HIGHLIGHTS.",
    // The design has neither a note nor a "past" label: the heading and the story buttons say it.
    note: "",
    status: "",
    events: [
      {
        id: "dialogues-morey-2026-11-09",
        title: "Beyond Code Dialogues with Dr. José Morey",
        description: "A highlight from our conversation series.",
        meta: ["[Dialogues]", "[LinkedIn]"],
        dateLabel: { eyebrow: "Mon", value: "Nov 9" },
        image: { src: `${IMG}/dialogues-host.jpg`, alt: "", position: "center" },
        cta: {
          label: "Tune in",
          href: "https://www.linkedin.com/posts/beyondcodedialogues-healthtech-aiinhealthcare-ugcPost-7521236925752438786-30st/",
          external: true,
        },
      },
      {
        id: "music-lab-2026-11-19",
        title: "Beyond the Music Lab",
        // The design adds "[Descriptor to confirm]" here: left out until the real line arrives.
        description: "A lab for musicians.",
        meta: ["[Musicians]", "[Virtual]"],
        dateLabel: { eyebrow: "Thu", value: "Nov 19" },
        image: { src: `${IMG}/studio-desk.jpg`, alt: "" },
        cta: { label: "Read the story", href: articleRoute("beyond-the-music") },
      },
      {
        id: "future-cod3rs-camp-2026-06",
        title: "Future Cod3rs Camp",
        description:
          "A 2-week summer camp for youth ages 10 to 14 in Puerto Rico, delivered with Holberton Coding School.",
        meta: ["[Youth 10–14]", "[Puerto Rico]", "[2 weeks]"],
        dateLabel: { eyebrow: "Summer '26", value: "June" },
        // The design shows a "[Photo]" stand-in here: left empty.
        image: undefined,
        cta: { label: "Read the story", href: articleRoute("future-cod3rs-camp-2026") },
      },
      {
        id: "beyond-the-game-launch-2026-04",
        title: "Beyond the Game Launch",
        description: "The first cohort begins, with its first group of athletes growing their tech skills.",
        meta: ["[Athletes]", "[First cohort]"],
        dateLabel: { eyebrow: "Spring '26", value: "April" },
        // The design shows a "[Photo]" stand-in here: left empty.
        image: undefined,
        cta: { label: "Read the story", href: articleRoute("kleon-penn-passes-comptia-tech-plus") },
      },
    ],
  },
  neverMiss: {
    headline: ["Never miss", "a session."],
    label: "Email address",
    placeholder: "you@example.com",
    submit: "Sign up",
    subscribe: { endpoint: "/api/subscribe", source: "events-v01" },
    // NOT IN DESIGN: the design has no success or error state. Reused from Home.
    messages: home.hero.form.messages,
  },
};