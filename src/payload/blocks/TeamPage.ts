import type { Block } from "payload";

/**
 * The whole team page: hero, founder, leadership, council and the three mission pillars.
 * It is a legacy page (its own nav and footer, not the v0.1 frame), so use it alone on the page with slug team.
 * Rendered by src/components/team-view. Images are repo paths under public/.
 */
export const TeamPage: Block = {
  slug: "teamPage",
  interfaceName: "TeamPageBlock",
  fields: [
    { name: "back", type: "text", required: true, admin: { description: "The link in the page footer that goes home." } },
    {
      name: "hero",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "headline1", type: "text", required: true },
        { name: "headline2", type: "text", required: true, admin: { description: "Shown in cobalt under the first line." } },
        { name: "description", type: "textarea", required: true },
      ],
    },
    {
      name: "founder",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", required: true, admin: { description: "Used in the photo's alt text, for example Founder & CEO." } },
        { name: "title", type: "text", required: true, admin: { description: "The line under the name." } },
        { name: "image", type: "text", required: true },
        { name: "bio", type: "textarea", required: true },
        { name: "quote", type: "textarea", required: true },
        { name: "quoteAttribution", type: "text", required: true },
        { name: "asSeenOn", type: "text", required: true },
        {
          name: "press",
          type: "array",
          fields: [
            { name: "name", type: "text", required: true },
            { name: "href", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "leaders",
      type: "array",
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", required: true },
        { name: "image", type: "text", required: true },
        { name: "bio", type: "textarea", required: true },
      ],
    },
    {
      name: "edQuote",
      type: "group",
      fields: [
        { name: "quote", type: "textarea", required: true },
        { name: "name", type: "text", required: true },
        { name: "title", type: "text", required: true },
      ],
    },
    {
      name: "council",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "headline1", type: "text", required: true },
        { name: "headline2", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        {
          name: "members",
          type: "array",
          admin: { description: "The first four fill the top row, the rest the centered bottom row." },
          fields: [
            { name: "name", type: "text", required: true },
            { name: "org", type: "text", required: true },
            { name: "image", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "founderQuote",
      type: "group",
      fields: [
        { name: "quote", type: "textarea", required: true },
        { name: "name", type: "text", required: true },
        { name: "title", type: "text", required: true },
      ],
    },
    {
      name: "mission",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "headline1", type: "text", required: true },
        { name: "headline2", type: "text", required: true },
        {
          name: "pillars",
          type: "array",
          maxRows: 3,
          admin: { description: "Three pillars, shown with a brain, a lightbulb and a briefcase icon in that order." },
          fields: [
            { name: "label", type: "text", required: true },
            { name: "title", type: "text", required: true },
            { name: "description", type: "textarea", required: true },
          ],
        },
      ],
    },
  ],
};
