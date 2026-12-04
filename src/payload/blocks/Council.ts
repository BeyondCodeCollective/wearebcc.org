import type { Block } from "payload";

/** The advisory council as a run of names: CouncilContent, rendered by src/v01/sections/about/Council. */
export const Council: Block = {
  slug: "council",
  interfaceName: "CouncilBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "text", required: true },
    {
      name: "members",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "affiliation", type: "text", required: true },
      ],
    },
  ],
};
