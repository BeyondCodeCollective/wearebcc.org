/**
 * Content for the legacy pages that moved onto Payload (team, catalyst).
 * The views take these shapes as props. They come from the CMS page when there is one
 * (src/v01/lib/cms.ts, loadLegacyBlock) and from the file copy otherwise: the next-intl
 * messages plus src/lib/constants.ts, shaped by the builders below.
 */
import { FOUNDER, TEAM_LEADERSHIP, COUNCIL_MEMBERS, PRESS_FEATURES } from "@/lib/constants";

export type TeamPageContent = {
  back: string;
  hero: { label: string; headline1: string; headline2: string; description: string };
  founder: {
    label: string;
    name: string;
    /** Used in the photo's alt text. */
    role: string;
    title: string;
    image: string;
    bio: string;
    quote: string;
    quoteAttribution: string;
    asSeenOn: string;
    press: { name: string; href: string }[];
  };
  leaders: { name: string; role: string; image: string; bio: string }[];
  edQuote: { quote: string; name: string; title: string };
  council: { label: string; headline1: string; headline2: string; description: string; members: { name: string; org: string; image: string }[] };
  founderQuote: { quote: string; name: string; title: string };
  mission: { label: string; headline1: string; headline2: string; pillars: { label: string; title: string; description: string }[] };
};

type Dict = Record<string, unknown>;

/** The file copy of the team page: messages team and founder, plus the constants. */
export function teamPageFileContent(messages: Dict): TeamPageContent {
  const t = messages.team as Dict & { leadershipBios: Record<string, string>; missionPillars: Record<string, { label: string; title: string; description: string }> };
  const f = messages.founder as Record<string, string>;
  const s = (key: string) => t[key] as string;
  return {
    back: s("back"),
    hero: { label: s("heroLabel"), headline1: s("heroHeadline1"), headline2: s("heroHeadline2"), description: s("heroDescription") },
    founder: {
      label: f.label,
      name: FOUNDER.name,
      role: FOUNDER.title,
      title: f.title,
      image: FOUNDER.image,
      bio: f.bio,
      quote: f.quote,
      quoteAttribution: f.quoteAttribution,
      asSeenOn: f.asSeenOn,
      press: PRESS_FEATURES.map((outlet) => ({ name: outlet.name, href: outlet.href })),
    },
    leaders: TEAM_LEADERSHIP.map((leader) => ({ name: leader.name, role: leader.role, image: leader.image, bio: t.leadershipBios[leader.bio] })),
    edQuote: { quote: s("edQuote"), name: s("edQuoteName"), title: s("edQuoteTitle") },
    council: {
      label: s("councilLabel"),
      headline1: s("councilHeadline1"),
      headline2: s("councilHeadline2"),
      description: s("councilDescription"),
      members: COUNCIL_MEMBERS.map((member) => ({ name: member.name, org: member.org, image: member.image })),
    },
    founderQuote: { quote: s("founderQuote"), name: s("founderName"), title: s("founderTitle") },
    mission: {
      label: s("missionLabel"),
      headline1: s("missionHeadline1"),
      headline2: s("missionHeadline2"),
      pillars: [0, 1, 2].map((i) => ({ ...t.missionPillars[String(i)] })),
    },
  };
}

export type CatalystPageContent = {
  hero: { wordmarkTop: string; wordmark: string; headline1: string; headline2: string; body: string; ctaPrimary: string; ctaSecondary: string };
  stats: { stat: string; label: string }[];
  gap: { label: string; headline1: string; headline2: string; body: string; imageAlt: string; bridge: string };
  program: { label: string; headline: string; cells: { title: string; text: string }[] };
  tracks: { label: string; headline: string; items: { title: string; text: string; tags: string[] }[] };
  workshops: {
    label: string;
    headline1: string;
    headline2: string;
    body: string;
    cards: {
      badge: string;
      title: string;
      lead?: string;
      text: string;
      stat?: string;
      statSource?: string;
      dates?: string[];
      cta: string;
      href: string;
      facilitator?: { name: string; role?: string; bio: string; photo: string };
    }[];
  };
  verticals: { label: string; headline1: string; headline2: string; items: string[]; caption: string };
  stories: { label: string; headline1: string; headline2: string; items: { quote: string; name: string; role: string; image?: string }[] };
  signup: {
    label: string;
    headline: string;
    body: string;
    firstName: string;
    email: string;
    zip: string;
    interestLabel: string;
    interestOptions: string[];
    submit: string;
    success: string;
    successBody: string;
    error: string;
  };
  why: { label: string; quote: string; author: string; authorRole: string };
  employers: { label: string; headline: string; body: string; cards: { title1: string; title2: string; text: string; cta: string; prefill?: string }[] };
};

/** The file copy of the catalyst page: the catalyst namespace as it is. */
export function catalystPageFileContent(messages: Dict): CatalystPageContent {
  return messages.catalyst as CatalystPageContent;
}

/** t(key) and t.raw(key) over a content object, with dotted paths, as next-intl's useTranslations offers. */
export function makeT<T extends object>(content: T) {
  const get = (key: string): unknown => key.split(".").reduce<unknown>((node, part) => (node as Dict | undefined)?.[part], content);
  const t = (key: string) => get(key) as string;
  t.raw = (key: string) => get(key);
  return t;
}
