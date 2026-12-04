import type { Block } from "payload";
import { imageFields } from "../fields";

/** A statement with one highlighted word, two columns and a photo with a badge: WhyHereContent, rendered by src/v01/sections/about/WhyHere. */
export const WhyHere: Block = {
  slug: "whyHere",
  interfaceName: "WhyHereBlock",
  fields: [
    { name: "label", type: "text", required: true },
    {
      name: "statement",
      type: "group",
      admin: { description: "Read as: before, the highlighted word, after." },
      fields: [
        { name: "before", type: "text", required: true },
        { name: "highlight", type: "text", required: true },
        { name: "after", type: "text", required: true },
      ],
    },
    {
      name: "columns",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
    ...imageFields("image"),
    {
      name: "badge",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "note", type: "text", required: true },
      ],
    },
    { name: "sticker", type: "upload", relationTo: "media" },
  ],
};
