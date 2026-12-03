import type { Block } from "payload";
import { imageFields, surfaceField } from "../fields";

/** Three job cards: WhatWeDoContent, rendered by src/v01/sections/about/WhatWeDo. */
export const AboutWhatWeDo: Block = {
  slug: "aboutWhatWeDo",
  interfaceName: "AboutWhatWeDoBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line of the h2." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "lede", type: "text", required: true },
    {
      name: "cards",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        surfaceField(),
        ...imageFields("image"),
        { name: "title", type: "text", required: true },
        { name: "number", type: "text", required: true },
        { name: "body", type: "text", required: true },
        {
          name: "links",
          type: "array",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "href", type: "text", required: true },
          ],
        },
      ],
    },
  ],
};
