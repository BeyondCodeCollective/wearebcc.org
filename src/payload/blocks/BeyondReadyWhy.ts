import type { Block } from "payload";

/**
 * Why now: a claim and the numbers behind it.
 * BeyondReadyWhyContent in src/v01/content/beyondReady.types.ts, rendered by src/v01/sections/beyondReady/Why.
 */
export const BeyondReadyWhy: Block = {
  slug: "beyondReadyWhy",
  interfaceName: "BeyondReadyWhyBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "claimBefore", type: "text", required: true },
    { name: "claimHighlight", type: "text", required: true },
    { name: "body", type: "textarea", required: true },
  ],
};
