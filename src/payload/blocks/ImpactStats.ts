import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** Headline results and the learner quotes: ImpactContent, rendered by src/v01/sections/Impact. */
export const ImpactStats: Block = {
  slug: "impactStats",
  interfaceName: "ImpactStatsBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "stats",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "value", type: "text", required: true },
        { name: "text", type: "text", required: true },
      ],
    },
    {
      name: "quote",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
        { name: "attribution", type: "text", required: true },
        linkField("link"),
        ...imageFields("image"),
        {
          name: "more",
          type: "array",
          labels: { singular: "Quote", plural: "More quotes" },
          admin: {
            description:
              "More learner quotes, after the one above. With any here, the quotes show one at a time and visitors move between them with arrows.",
          },
          fields: [
            { name: "text", type: "textarea", required: true },
            { name: "attribution", type: "text", required: true },
            ...imageFields("image"),
          ],
        },
      ],
    },
  ],
};
