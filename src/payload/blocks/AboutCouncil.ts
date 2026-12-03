import type { Block } from "payload";

/** The advisory council: CouncilContent, rendered by src/v01/sections/about/Council. */
export const AboutCouncil: Block = {
  slug: "aboutCouncil",
  interfaceName: "AboutCouncilBlock",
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
