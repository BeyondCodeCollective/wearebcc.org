import type { BeyondReadyFacilitatorContent, BeyondReadyPageContent, BeyondReadyProofContent } from "./beyondReady.types";
import { home } from "./home";
import { routes, siteFooter, siteHeader } from "./site";

/**
 * BeyondReady, v0.1. Every word and link on the page lives here.
 * Copy is taken exactly from docs/design/v0-1/S-BeyondReady-nflv.dc.html.
 */
/**
 * Proof strip under the hero. Field Ready has no graduates yet, so this is evidence from other Beyond
 * Code programs and says so. The words and the 510+ figure are Home's, never reworded here.
 */
export function fieldReadyProof(): BeyondReadyProofContent {
  const { stats, quote } = home.impact;
  const learners = stats.find((stat) => stat.value === "510+") ?? stats[0];
  return {
    label: "[From other Beyond Code programs]",
    note: "Field Ready is new, so these come from learners in our other programs, not from Field Ready.",
    stat: { value: learners.value, text: "learners served across Beyond Code programs in our first eight months." },
    quotes: [quote, ...(quote.more ?? [])].map((item) => ({ text: item.text, attribution: item.attribution })),
  };
}

/** Confirmed by Fonz, 2026-12-20. No photo yet: set `photo` when there is one. */
export const fieldReadyFacilitator: BeyondReadyFacilitatorContent = {
  label: "[Your facilitator]",
  name: "Jahiarra Mitchell",
  title: "Instructor",
  line: "Instructor for Beyond Code Collective’s AI Fundamentals cohort at Georgia Tech ATDC and our Catalyst Labs.",
};

/** FAQ answers that the repo already states. More wait on Fonz (laptop, missed sessions, language, age). */
export const fieldReadyExtraFaq = [
  {
    question: "What happens after week eight?",
    answer: "You join the Beyond community of graduates who keep building together.",
  },
];

export const beyondReady: BeyondReadyPageContent = {
  header: siteHeader({ current: "Programs", spanishHref: "/es/field-ready" }),
  footer: siteFooter(),

  hero: {
    breadcrumb: {
      links: [
        { label: "Home", href: routes.home },
        { label: "Programs", href: routes.homePrograms },
      ],
      current: "Field Ready",
    },
    cover: {
      brand: "Beyond Code Collective",
      cohort: "Cohort 01",
      title: ["Field", "Ready"],
      facts: [
        { label: "Length", value: "8 weeks" },
        { label: "Time", value: "3+ hrs / week" },
        { label: "Cost", value: "Free" },
        { label: "Who", value: "Any role" },
        { label: "Starts", value: "January" },
      ],
    },
    claim: { before: "Learn to work with AI in ", highlight: "the job you already have." },
    lede: "Eight free weeks, supported by our partners and funders. You bring a real task from your work. You leave having built one thing that makes it better, and knowing how to judge what AI hands you.",
    primary: { label: "Join the waitlist", href: "#waitlist" },
    secondary: { label: "Try it on your role", href: "#roles" },
    // NOT IN DESIGN: employers found their route only at the foot of the page (run 6, 2026-11-27).
    groups: { label: "Bringing it to a team, region or school?", href: "#bring" },
    image: {
      src: "/images/v01/field-ready.jpg",
      alt: "Two women seated at a small table, looking at a laptop together",
      position: "center 25%",
    },
    // Set `video: { src }` to a video URL when the film is ready. The photo above becomes its poster.
  },

  proof: fieldReadyProof(),
  facilitator: fieldReadyFacilitator,

  roles: {
    headline: ["Bring your", "own field."],
    intro: "Real examples of what you could build. You bring a problem from your own work and build your own project.",
    groupLabel: "Examples by field",
    problemLabel: "The problem you bring",
    buildLabel: "What you could build",
    roles: [
      {
        key: "marketing",
        label: "Marketing",
        problem: "Writing every campaign brief from scratch.",
        build: "A brief helper that drafts from your past campaigns, for you to edit.",
      },
      {
        key: "finance",
        label: "Finance",
        problem: "Hours spent reconciling the same monthly report.",
        build: "A checklist assistant that flags the lines that don’t match.",
      },
      {
        key: "operations",
        label: "Operations",
        problem: "Scheduling that lives in five spreadsheets.",
        build: "One shared view that pulls them together and spots clashes.",
      },
      {
        key: "education",
        label: "Education",
        problem: "Writing different versions of the same lesson.",
        build: "A tool that adapts one lesson for different reading levels.",
      },
      {
        key: "healthcare",
        label: "Healthcare",
        problem: "Patients asking the same intake questions.",
        build: "A plain-language guide to the intake process, checked by staff.",
      },
      {
        key: "shifter",
        label: "Changing careers",
        problem: "Not sure which skills carry over.",
        build: "A portfolio piece that shows a new employer what you can do.",
      },
    ],
  },

  skills: {
    headline: ["Five skills.", "One way", "of working."],
    intro: "The tools are the vehicle. You practice these skills every week, and they stay with you when the tools change.",
    skills: [
      {
        name: "Think critically",
        body: "An LLM is predictive. It makes an educated guess and does not think. Validate, don’t trust. When the stakes are real, one agent does the work and a second checks it.",
      },
      {
        name: "Set it up",
        body: "Choose the voice you want back. Choose the platform that fits the task and say why. Know the boundary on safety, web access, approvals, and training data.",
      },
      {
        name: "Listen deeply",
        body: "Interview before you build. Hear the problem underneath the stated one, in the other person’s words.",
      },
      {
        name: "Communicate",
        body: "With yourself and the AI, inside your org where your expertise is the value, and outside it through storytelling, research, and presentation.",
      },
      {
        name: "Judge and defend",
        body: "Know what good looks like before you test. Iterate on evidence. Know how to call it done, and explain it to anyone.",
      },
    ],
    centerLabel: "Every week, on your own project",
    loopLabel:
      "A loop of five skills practiced every week on your own project: think critically, set it up, listen deeply, communicate, judge and defend",
  },

  // The 8-week outline Fonz approved, 2026-12-24. The CMS page shows this too (see lib/waitlist.ts).
  week: {
    headline: ["Eight weeks,", "week by week."],
    intro: "About three hours a week, around your job.",
    weekLabel: "Week",
    titleLabel: "Title",
    doLabel: "What Operators do",
    weeks: [
      { number: "1", title: "Start with AI", activity: "Try AI on real tasks, learn where it fails, and build the habit of checking its answers." },
      { number: "2", title: "Work with AI well", activity: "Give AI good material, push back on its answers and decide what not to hand it. Finish the course and earn your BCC AI Fluency badge." },
      { number: "3", title: "The work behind the work", activity: "Watch a real process happen and write down how it really runs, including the steps nobody documented. This is the heart of the course." },
      { number: "4", title: "Where AI belongs", activity: "Talk to the people who do the work, then decide which steps to automate, which to assist and which to leave with a person." },
      { number: "5", title: "Build one small thing", activity: "Build one small tool, with no code needed, that does a piece of the work." },
      { number: "6", title: "Prove it and price it", activity: "Run your tool again and again, count what breaks, and put one honest number on what it saves or costs." },
      { number: "7", title: "Write it up", activity: "Turn your map, your tool and your number into a short report a busy person can act on, and rehearse the defense." },
      { number: "8", title: "The gate", activity: "Present your final capstone to a review panel. Work that passes the review is ready to show to employers." },
    ],
    closing: "After week eight, you join the Beyond community of graduates who keep building together.",
  },

  why: {
    headline: "Why now.",
    claim: { before: "More than half of job posts asking for AI skills are ", highlight: "outside IT." },
    body: "Roles that ask for AI skills pay about 28% more, and generative AI postings outside tech are up about 800% since 2022. Your field is already changing.",
  },

  faq: {
    headline: "Questions.",
    items: [
      {
        question: "What does it cost?",
        answer: "Nothing. Field Ready is free to learners, supported by our partners and funders.",
        open: true,
      },
      // NOT IN DESIGN: these three answers. The first is Mica's wording (2026-11-23), the second
      // restates facts from this page; the certificate was confirmed by Fonz on 2026-11-23.
      {
        question: "Do I need a tech background?",
        answer: "No. Field Ready is built for any role. You’ll create a capstone around real work, whether that’s a task from your current job or a project that shows the skills for a job you want. We start from wherever you are. You should be comfortable with the basics, like using a computer, browsing the web and sending email.",
      },
      {
        question: "How much time does it take?",
        answer: "Eight weeks, at three or more hours a week. Each week has a 60 minute live kickoff, self-guided units, time to build alongside your peers, and optional office hours.",
      },
      {
        question: "Do I get a certificate?",
        answer: "Yes. Finish the eight weeks and you earn a Field Ready certificate of completion.",
      },
      ...fieldReadyExtraFaq,
    ],
  },

  join: {
    headline: "Are you ready?",
    body: ["Join the waitlist in under one minute.", "We email you when enrollment opens."],
    aside: {
      lines: ["First cohort.", "Free seats."],
      cta: { label: "Join the waitlist", href: "#waitlist" },
    },
    bring: {
      headline: "BRING FIELD READY TO YOUR PEOPLE.",
      items: [
        {
          title: "Employers",
          body: "A version built for your team, its problems, and timeline.",
          link: { label: "Talk to us about your team", href: `${routes.partner}#contact` },
        },
        {
          title: "Workforce boards",
          body: "Adapted to your region’s learners and jobs. Already tested in Georgia.",
          link: { label: "Talk to us about your region", href: `${routes.partner}#contact` },
        },
        {
          title: "Schools",
          body: "A cohort for your students, complementary to what's on campus.",
          link: { label: "Talk to us about your school", href: `${routes.partner}#contact` },
        },
      ],
    },
  },
};