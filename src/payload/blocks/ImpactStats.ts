import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** Headline results and one learner quote: ImpactContent, rendered by src/v01/sections/Impact. */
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
      ],
    },
  ],
};
