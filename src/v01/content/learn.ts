import { learnEventsUrl, learnHost } from "@/lib/lxp-events";
import type { HeaderContent, LearnMenu, LearnSeries } from "./types";
import { localize } from "../i18n/localize";

/**
 * The Learn page content. Learn replaces the old Events item: live sessions on one side,
 * on-demand series on the other. Series links go to the learn site's library, which opens the right
 * episode. No office hour times are shown here: the schedule is not set, so the menu points to the live list.
 */

const series = (slug: string, title: string, topic: string, videos: number, blurb: string): LearnSeries => ({
  slug,
  title,
  topic,
  videos,
  blurb,
  thumb: `/images/learn/${slug}.jpg`,
  href: `${learnHost("bcc")}/signup?next=/library/${slug}`,
});

export const learnSeries: LearnSeries[] = [
  series("code-along-music", "Build a music app", "Mac", 4, "Build a music playlist app in Xcode on a Mac, one step at a time."),
  series("ai-engineering-github", "Coding with GitHub Copilot", "GitHub", 8, "Pair with an AI assistant in your editor and learn what it does well and where to double check it."),
  series("workflow-automation-servicenow", "Workflows with ServiceNow", "ServiceNow", 7, "Build flows and subflows in Workflow Studio, then meet Now Assist and AI agents."),
  series("workflow-automation-claude-official", "Automate your work with Claude", "Claude", 8, "From everyday tasks to Skills and agents, straight from Anthropic."),
  series("cybersecurity-comptia-career", "A career in IT and cybersecurity", "CompTIA", 8, "IT support basics, the certifications that matter and real paths into cybersecurity."),
  series("game-development-roblox", "Make games in Roblox Studio", "Roblox", 8, "Build and publish your own Roblox game, one step at a time."),
  series("life-skills-mass", "MASS with Angel Aviles", "BCC", 1, "Angel Aviles explains MASS: mindset, agency, story and strategy."),
];

export const learnMenu: LearnMenu = {
  live: {
    label: "Live",
    blurb: "Labs and workshops, in person and virtual.",
    empty: "Nothing on the calendar yet. New dates show up in the events list as soon as they are set.",
    centers: { label: "Find a room near you", href: "/en/beyond-code-centers" },
  },
  onDemand: {
    label: "On demand",
    blurb: "Free video series you can start tonight. Make a free account and pick up where you left off on any device.",
    stuck: { label: "Stuck? Bring it to a live session. We run them for free.", href: "#live" },
    series: learnSeries,
  },
};

/**
 * Hidden until the leadership demo (CEO and Executive Director). Set to true to show the Learn item in the header and
 * the phone menu again. Only the header item is affected: redirects and other learn site links stay.
 */
export const SHOW_LEARN_IN_HEADER = false;

/**
 * Hidden until the leadership demo (CEO and Executive Director). Set to true to show the Learn link in the site footer
 * again (hand-built and CMS footers, English and Spanish). Redirects and event register buttons are not affected.
 */
export const SHOW_LEARN_IN_FOOTER = false;

const isEventsLink = (href: string) => /^\/(?:(?:en|es)\/)?(?:events|learn)\/?$/.test(href);

/**
 * The header with its Events item turned into Learn, a plain link (no dropdown). The Learn item keeps the current mark the Events
 * item had, so the events page still underlines it. Finds the item by its link, so the CMS label
 * (English or Spanish) does not matter.
 */
export function withLearnMenu(header: HeaderContent): HeaderContent {
  const spanish = header.languages.some((language) => language.current && language.lang === "es");
  const eventsHref = learnEventsUrl("bcc");
  const nav = header.nav
    .filter((item) => item.href !== eventsHref)
    .flatMap((item) => {
      if (!isEventsLink(item.href)) return [item];
      const english = { ...item, label: "Learn", href: learnHost("bcc"), children: undefined };
      const learn = spanish ? localize({ nav: [english] }, "es").nav[0] : english;
      // Learn is the only events page, so the header has no Events item of its own.
      return [learn];
    });
  if (SHOW_LEARN_IN_HEADER) return { ...header, nav };
  // Hidden for now: drop the Learn item wherever it came from (the Events rewrite or a CMS link straight to the learn site).
  return { ...header, nav: nav.filter((item) => item.href !== learnHost("bcc")) };
}
