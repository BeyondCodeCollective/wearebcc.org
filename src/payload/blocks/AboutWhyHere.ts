import type { Block } from "payload";
import { imageFields } from "../fields";

/** A statement, two columns, a photo and a badge: WhyHereContent, rendered by src/v01/sections/about/WhyHere. */
export const AboutWhyHere: Block = {
  slug: "aboutWhyHere",
  interfaceName: "AboutWhyHereBlock",
  fields: [
    { name: "label", type: "text", required: true },
    {
      name: "statement",
      type: "group",
      fields: [
        { name: "before", type: "text", required: true },
        { name: "highlight", type: "text", required: true, admin: { description: "The word set in the highlight colour." } },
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
    ...imageFields("sticker"),
  ],
};
