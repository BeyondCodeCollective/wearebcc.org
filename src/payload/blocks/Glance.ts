import type { Block } from "payload";

/**
 * A strip of short facts, label over value: cost, next date, who it's for.
 * GFX1000's glance block. Rendered by src/v01/sections/beyondTheGame/Glance.
 */
export const Glance: Block = {
  slug: "glance",
  interfaceName: "GlanceBlock",
  fields: [
    {
      name: "label",
      type: "text",
      required: true,
      defaultValue: "At a glance",
      admin: { description: "Read by screen readers only. Names the strip." },
    },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 6,
      fields: [
        { name: "label", type: "text", required: true, admin: { description: "The small caption, for example Cost." } },
        { name: "value", type: "text", required: true, admin: { description: "The fact, for example Always free." } },
        { name: "note", type: "text" },
      ],
    },
  ],
};
