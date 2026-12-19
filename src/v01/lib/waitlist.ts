import type { SectionBlock } from "../content/blocks.types";
import { contactSignup, homeSignup, programWaitlistFor } from "../content/signupContext";
import { localize, type Lang } from "../i18n/localize";

/** CMS page slug to the program key its waitlist section uses. Add a program page here to give it the section. */
const PROGRAMS: Record<string, { key: string; before: SectionBlock["type"] }> = {
  "field-ready": { key: "beyond-ready", before: "beyondReadyJoin" },
  "beyond-the-game": { key: "beyond-the-game", before: "btgApply" },
};

/** Deep copy with every link to /sign-up?for=<key> turned into the #waitlist anchor on this page. */
function anchorLinks<T>(value: T, key: string): T {
  if (typeof value === "string") {
    return (new RegExp(`/sign-up\\?for=${key}$`).test(value) ? "#waitlist" : value) as T;
  }
  if (Array.isArray(value)) return value.map((item) => anchorLinks(item, key)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, anchorLinks(item, key)])) as T;
  }
  return value;
}

/**
 * A program page from the CMS with its sign-up on the page: the hero carries the email field and a
 * Join button, a quiet repeat goes in before the closing block, and the page's other "Join the waitlist"
 * links point at that repeat instead of at /sign-up.
 */
export function withProgramWaitlist<P extends { blocks: SectionBlock[] }>(page: P, slug: string, lang: Lang): P {
  // Home: the fill-in sentence is replaced by the short email-first sign-up, wherever the CMS keeps it.
  if (slug === "home") {
    const section: SectionBlock = { type: "programWaitlist", key: "home-signup", id: "signup", content: localize(homeSignup(), lang) };
    return { ...page, blocks: page.blocks.map((block) => (block.type === "signup" ? section : block)) };
  }
  // Contact us: the fill-in sentence is its contact form, before the closing block.
  if (slug === "contact") {
    const blocks = page.blocks.filter((block) => block.type !== "signup");
    const section: SectionBlock = { type: "signup", key: "contact-form", id: "form", content: localize(contactSignup(), lang) };
    const at = blocks.findIndex((block) => block.type === "volunteerClosing");
    return { ...page, blocks: at < 0 ? [...blocks, section] : [...blocks.slice(0, at), section, ...blocks.slice(at)] };
  }
  const program = PROGRAMS[slug];
  const content = program && programWaitlistFor(program.key);
  if (!program || !content) return page;
  const anchored = anchorLinks(page.blocks, program.key);
  // The hero carries the email sign-up itself, so the first thing a visitor can do is join.
  const blocks = anchored.map((block) =>
    block.type === "beyondReadyHero" || block.type === "btgHero"
      ? ({ ...block, content: { ...block.content, signup: localize(content, lang) } } as SectionBlock)
      : block,
  );
  const at = blocks.findIndex((block) => block.type === program.before);
  const section: SectionBlock = { type: "programWaitlist", key: "program-waitlist", id: "waitlist", content: localize(content, lang) };
  return { ...page, blocks: at < 0 ? [...blocks, section] : [...blocks.slice(0, at), section, ...blocks.slice(at)] };
}
