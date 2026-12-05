import type { Block } from "payload";

const text = (name: string, description?: string) => ({ name, type: "text" as const, required: true, ...(description ? { admin: { description } } : {}) });
const area = (name: string) => ({ name, type: "textarea" as const, required: true });
const words = (name: string, description?: string) => ({
  name,
  type: "array" as const,
  ...(description ? { admin: { description } } : {}),
  fields: [text("value")],
});

/**
 * The whole Catalyst page: hero, stats, the gap, the program, tracks, workshop cards, verticals,
 * stories, the signup form, why and employers. It is a legacy page (its own nav and footer, with
 * the contact modal), so use it alone on the page with slug catalyst.
 * Rendered by src/components/catalyst-view. Lists of plain words are arrays with one value each.
 */
export const CatalystPage: Block = {
  slug: "catalystPage",
  interfaceName: "CatalystPageBlock",
  fields: [
    {
      name: "hero",
      type: "group",
      fields: [text("wordmarkTop"), text("wordmark"), text("headline1"), text("headline2", "Shown in electric green."), area("body"), text("ctaPrimary"), text("ctaSecondary")],
    },
    { name: "stats", type: "array", fields: [text("stat"), text("label")] },
    { name: "gap", type: "group", fields: [text("label"), text("headline1"), text("headline2"), area("body"), text("imageAlt"), area("bridge")] },
    { name: "program", type: "group", fields: [text("label"), text("headline"), { name: "cells", type: "array", fields: [text("title"), area("text")] }] },
    {
      name: "tracks",
      type: "group",
      fields: [text("label"), text("headline"), { name: "items", type: "array", fields: [text("title"), area("text"), words("tags")] }],
    },
    {
      name: "workshops",
      type: "group",
      fields: [
        text("label"),
        text("headline1"),
        text("headline2"),
        area("body"),
        {
          name: "cards",
          type: "array",
          fields: [
            text("badge"),
            text("title"),
            { name: "lead", type: "textarea" },
            area("text"),
            { name: "stat", type: "text" },
            { name: "statSource", type: "text" },
            words("dates"),
            text("cta"),
            text("href"),
            {
              name: "facilitator",
              type: "group",
              admin: { description: "Leave the name empty for a card with no facilitator." },
              fields: [
                { name: "name", type: "text" },
                { name: "role", type: "text" },
                { name: "bio", type: "textarea" },
                { name: "photo", type: "text", admin: { description: "A repo path under public/." } },
              ],
            },
          ],
        },
      ],
    },
    { name: "verticals", type: "group", fields: [text("label"), text("headline1"), text("headline2"), words("items"), text("caption")] },
    {
      name: "stories",
      type: "group",
      fields: [
        text("label"),
        text("headline1"),
        text("headline2"),
        { name: "items", type: "array", fields: [area("quote"), text("name"), text("role"), { name: "image", type: "text", admin: { description: "A repo path under public/. Optional." } }] },
      ],
    },
    {
      name: "signup",
      type: "group",
      fields: [
        text("label"),
        text("headline"),
        area("body"),
        text("firstName"),
        text("email"),
        text("zip"),
        text("interestLabel"),
        words("interestOptions", "The first option is the one selected at first."),
        text("submit"),
        text("success"),
        area("successBody"),
        text("error"),
      ],
    },
    { name: "why", type: "group", fields: [text("label"), area("quote"), text("author"), text("authorRole")] },
    {
      name: "employers",
      type: "group",
      fields: [
        text("label"),
        text("headline"),
        area("body"),
        { name: "cards", type: "array", fields: [text("title1"), text("title2"), area("text"), text("cta"), { name: "prefill", type: "textarea", admin: { description: "The message the contact form opens with." } }] },
      ],
    },
  ],
};
