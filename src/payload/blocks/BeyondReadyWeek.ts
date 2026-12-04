import type { Block } from "payload";

/**
 * A sample week, day by day.
 * BeyondReadyWeekContent in src/v01/content/beyondReady.types.ts, rendered by src/v01/sections/beyondReady/Week.
 */
export const BeyondReadyWeek: Block = {
  slug: "beyondReadyWeek",
  interfaceName: "BeyondReadyWeekBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One line per row." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    {
      name: "days",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "A day is a card (title, note, colour) or, with the off text filled in, a day off." },
      fields: [
        { name: "day", type: "text", required: true },
        { name: "off", type: "text" },
        { name: "title", type: "text" },
        { name: "note", type: "text" },
        { name: "tone", type: "select", options: ["cobalt", "paper", "ink", "lemon"] },
      ],
    },
    { name: "closing", type: "textarea", required: true },
  ],
};
