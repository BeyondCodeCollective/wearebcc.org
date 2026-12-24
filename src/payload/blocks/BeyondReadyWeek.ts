import type { Block } from "payload";

/**
 * The week section of Field Ready. It only places the section: the page shows the 8-week table from
 * src/v01/content/beyondReady.ts, and the fields below are no longer read.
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
