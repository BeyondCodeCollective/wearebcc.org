import type { Block } from "payload";

/** A sample week, one card per day. BeyondReadyWeekContent, rendered by src/v01/sections/beyondReady/Week. */
export const BeyondWeek: Block = {
  slug: "beyondWeek",
  interfaceName: "BeyondWeekBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    {
      name: "days",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "day", type: "text", required: true },
        { name: "cardTitle", type: "text", admin: { description: "Leave empty for a day off." } },
        { name: "cardNote", type: "text" },
        { name: "tone", type: "select", defaultValue: "paper", options: ["cobalt", "paper", "ink", "lemon"] },
        { name: "off", type: "text", admin: { description: "The word shown on a day off, for example Off. Used when there is no card." } },
      ],
    },
    { name: "closing", type: "textarea", required: true },
  ],
};
