import type { BeyondTheGamePageContent } from "./beyondTheGame.types";
import { articleRoute, routes, siteFooter, siteHeader } from "./site";

/**
 * BeyondTheGame, v0.1. Every word and link on the page lives here.
 * Copy is taken exactly from docs/design/v0-1/S-BeyondTheGame-ttzv.dc.html.
 */
/** Angel Aviles' photo is hidden while the contract question is open. Set to false to bring it back. */
const ANGEL_PHOTO_HIDDEN = true;

export const beyondTheGame: BeyondTheGamePageContent = {
  header: siteHeader({ current: "Programs", spanishHref: "/es/beyond-the-game" }),
  footer: siteFooter(),

  hero: {
    breadcrumb: {
      links: [
        { label: "Home", href: routes.home },
        { label: "Programs", href: routes.homePrograms },
      ],
      current: "Beyond the Game",
    },
    badge: "Free for athletes",
    headline: { lines: ["Life after", "the game"], accent: "starts here." },
    lede: {
      strong: "Beyond the Game",
      rest: " helps athletes move into tech careers when they leave their sport. Free certifications, career coaching, and people who have made the same move.",
    },
    primary: { label: "See what’s coming up", href: "#upcoming" },
    secondary: { label: "How it works", href: "#path" },
    film: {
      src: "/videos/btg-story-v1.mp4",
      // A still from the film itself. Bump the -v number in both file names when the cut or the still changes.
      poster: { src: "/images/btg/story-poster-v1.jpg", alt: "Ramón speaking to camera in the Beyond Code Collective film", position: "50% 30%" },
      dialogLabel: "Beyond Code Collective film",
      label: "Watch the video",
      length: "3:13",
      loop: { src: "/videos/btg-loop-v1.mp4", srcSmall: "/videos/btg-loop-sm-v1.mp4", poster: "/images/btg/loop-poster-v1.jpg" },
    },
    // The design's two photos are files the design tool could not export, so there is no image yet.
    then: { caption: "Then: the team, the schedule, the work." },
    next: { caption: "Next: ", accent: "the same drive, a new career." },
  },

  glance: {
    label: "At a glance",
    items: [
      { label: "Cost", value: "Free to learners", note: "Thanks to our partners" },
      { label: "Length", value: "3 months" },
      { label: "Pace", value: "Part-time" },
      {
        label: "Next up",
        // No dates until the team confirms them. Quarters come from the roadmap.
        value: "Q1 2027",
        href: "#upcoming",
      },
    ],
  },

  upcoming: {
    eyebrow: "Opening in 2027",
    headline: ["What’s", "coming up."],
    intro: "Programs opening in 2027. Everyone starts with AI Fluency, then picks a Lab. Save your spot now on the apply form below.",
    groups: [
      {
        quarter: "Q1 2027",
        label: "Opening in the first quarter of 2027",
        programs: [
          {
            key: "ai-fluency",
            name: "AI Fluency",
            summary: "You know the basics of AI and you get into live office hours.",
            detail: "A short self-paced course and a quiz, then office hours with our team. Everyone starts here.",
            cta: { label: "Save my spot", href: "#apply" },
          },
          {
            key: "workflow-automation",
            name: "AI Workflow Automation Lab",
            summary: "You build one AI workflow that you can use in your job.",
            cta: { label: "Save my spot", href: "#apply" },
          },
          {
            key: "business-101",
            name: "Business 101 Lab",
            summary: "You leave with a business idea you have tested.",
            cta: { label: "Save my spot", href: "#apply" },
          },
        ],
      },
      {
        quarter: "Q2 2027",
        label: "Opening in the second quarter of 2027",
        programs: [
          {
            key: "ai-marketing",
            name: "AI for Marketing Lab",
            summary: "You make a real post with AI and learn how you did it.",
            cta: { label: "Save my spot", href: "#apply" },
          },
        ],
      },
    ],
  },

  stages: {
    headline: ["Where are you", "in your transition?"],
    intro: "Every athlete leaves the game at a different moment. Pick yours to see where to start.",
    groupLabel: "Where are you in your transition",
    startLabel: "Start with",
    cta: { label: "Save my spot", href: "#apply" },
    stages: [
      {
        key: "competing",
        label: "Still competing",
        head: "Start now, around training.",
        body: "Part-time sessions fit a training schedule. Begin with AI Fluency, a short self-paced course, then pick a Lab that fits your week.",
        start: "AI Fluency, then a Lab",
      },
      {
        key: "finished",
        label: "Just finished",
        head: "Use the structure you’re used to.",
        body: "The end of a career can leave a gap in your week. A program gives you a schedule, a group, and a clear goal while you plan what’s next.",
        start: "AI Fluency, then a Lab",
      },
      {
        key: "yearsout",
        label: "A few years out",
        head: "It’s not too late.",
        body: "The discipline that got you through your sport still counts. Earn certifications, then use MASS coaching to tell your story in a way tech employers hear.",
        start: "Certifications, then MASS coaching",
      },
    ],
  },

  path: {
    headline: ["One path,", "three steps."],
    intro: "Start with AI Fluency. Go as far as you want.",
    diagramLabel: "Three steps along one path: learn the basics, build something in a Lab, join Field Ready",
    steps: [
      {
        kicker: "Get the basics",
        title: "AI Fluency",
        body: "A short self-paced course and a quiz, then live office hours. Everyone starts here.",
      },
      {
        kicker: "Build something",
        title: "Pick a Lab",
        body: "Make one thing that is yours: an AI workflow, a business idea you have tested, or a marketing post.",
      },
      {
        kicker: "Join Field Ready",
        title: "FIELD READY + MINDSET COACHING",
        body: "Then join Field Ready, an 8-week program that furthers your tech skills, alongside Mindset coaching tailored for your transition from athlete to technologist.",
      },
    ],
  },

  story: {
    groupLabel: "Choose a learner story",
    thenLabel: "Then",
    nowLabel: "Now",
    // Both quotes are placeholders in the design, so they are left out until the words exist.
    // NOT IN DESIGN: Carla's line. Her story is a placeholder there, so this one is written from
    // the facts on the Impact page. Her photo is the cutout made for the August deck.
    learners: [
      {
        key: "kleon",
        label: "Kleon",
        then: "Basketball",
        now: "Cybersecurity",
        image: {
          src: "/images/v01/kleon.jpg",
          alt: "Kleon Penn in his basketball jersey",
          position: "center 5%",
        },
        name: "Kleon Penn",
        text: "came through Beyond the Game’s first cohort after 15 years in basketball and is building a career in cybersecurity, starting with CompTIA Network+.",
        link: { label: "Read Kleon’s story", href: articleRoute("kleon-penn-passes-comptia-tech-plus") },
      },
      {
        key: "carla",
        label: "Carla",
        then: "Basketball",
        now: "Entrepreneurship",
        image: {
          src: "/images/btg/carla-portrait.webp",
          alt: "Carla Cortijo Sánchez in her Puerto Rico jersey, holding a basketball",
          position: "center 8%",
        },
        name: "Carla Cortijo Sánchez",
        text: "came through Beyond the Game’s first cohort after her years in basketball and built an app using AI on her way into entrepreneurship.",
        // Her story is the video Ramon posted on Instagram for her rollout (Mica, 2026-12).
        link: { label: "Watch Carla’s story", href: "https://www.instagram.com/reel/Dgp_MRJBi-J/" },
      },
    ],
  },

  team: {
    headline: ["Who you’ll", "work with."],
    intro: "People who have made a career change themselves.",
    people: [
      {
        name: "Ramon Clemente",
        role: "Head of Beyond the Game",
        bio: "20 years in basketball, now with two IT certifications alongside his cohort in under a year.",
        image: {
          src: "/images/v01/ramon.jpg",
          alt: "Ramon Clemente smiling, speaking into a microphone",
          position: "center 12%",
        },
      },
      {
        name: "Angel Aviles",
        role: "Mindset coach",
        bio: "Decades of experience supporting athletes and executives to perform their A-game.",
        // Photo hidden for now (contract issue). To bring it back, set ANGEL_PHOTO_HIDDEN to false.
        // The file stays in public/images/v01/angel.jpg.
        image: ANGEL_PHOTO_HIDDEN
          ? undefined
          : {
              src: "/images/v01/angel.jpg",
              alt: "Angel Aviles, smiling in a white linen shirt",
              position: "center 0%",
            },
      },
    ],
  },

  faq: {
    headline: "Questions.",
    items: [
      {
        question: "Do I need a tech background?",
        answer: "No. The path starts from zero, with an instructor in every session.",
        open: true,
      },
      {
        question: "Can I start while I’m still competing?",
        answer: "Yes. Sessions are part-time and fit around a training schedule. Start with AI Fluency, a short self-paced course, then pick a Lab.",
      },
      {
        question: "What does it cost?",
        answer: "Nothing. Beyond the Game is free to learners, thanks to our partners.",
      },
      {
        question: "Who can apply?",
        answer: "Athletes at any point in their transition: still competing, just finished, or a few years out. You don’t need a tech background.",
      },
    ],
  },

  apply: {
    headline: ["Your next", "chapter."],
    body: "Add your name and email to save your spot.",
    aside: {
      title: "Labs start Q1 2027",
      // No exact dates until the team confirms them.
      meta: "Free · Part-time",
      cta: { label: "Save my spot", href: "#waitlist" },
    },
    sponsor: {
      // strong is the headline, rest is the line under it.
      strong: "Back their next chapter.",
      rest: "Leagues, teams and athletic departments: sponsor a cohort and support your athletes in what comes next.",
      link: { label: "Partner with us", href: routes.partner },
    },
  },
};