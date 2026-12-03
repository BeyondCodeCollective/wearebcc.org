import type { Block } from "payload";

/** One-field email sign-up: BeFirstContent, rendered by src/v01/sections/codeAlong/BeFirst. The endpoint and success or error lines are code and stay in src/v01/content/codeAlong.ts. */
export const CodeAlongBeFirst: Block = {
  slug: "codeAlongBeFirst",
  interfaceName: "CodeAlongBeFirstBlock",
  fields: [
    { name: "badge", type: "text", required: true },
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "text", required: true },
    { name: "label", type: "text", required: true },
    { name: "placeholder", type: "text", required: true },
    { name: "submit", type: "text", required: true },
    { name: "fine", type: "text", required: true },
    { name: "fineEmphasis", type: "text", required: true, admin: { description: "The phrase in the fine print that is set heavier." } },
  ],
};