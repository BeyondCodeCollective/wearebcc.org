import type { Block } from "payload";

/** Why now: a headline, a claim with an accent phrase and a paragraph. BeyondReadyWhyContent, rendered by src/v01/sections/beyondReady/Why. */
export const BeyondWhy: Block = {
  slug: "beyondWhy",
  interfaceName: "BeyondWhyBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "claim",
      type: "group",
      fields: [
        { name: "before", type: "text", required: true },
        { name: "highlight", type: "text", required: true, admin: { description: "Set in the accent colour." } },
      ],
    },
    { name: "body", type: "textarea", required: true },
  ],
};
