import type { Block } from "payload";

/** One path, its steps along a wavy line: BeyondTheGamePathContent, rendered by src/v01/sections/beyondTheGame/Path. */
export const GamePath: Block = {
  slug: "gamePath",
  interfaceName: "GamePathBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    { name: "diagramLabel", type: "textarea", required: true, admin: { description: "Read out by screen readers for the path diagram." } },
    {
      name: "steps",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "kicker", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "upcoming", type: "checkbox", admin: { description: "Not open yet: shows dimmed." } },
      ],
    },
  ],
};
