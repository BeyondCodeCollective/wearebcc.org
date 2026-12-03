import type { Block } from "payload";

/** One big number on navy: StatContent, rendered by src/v01/sections/codeAlong/Stat. */
export const CodeAlongStat: Block = {
  slug: "codeAlongStat",
  interfaceName: "CodeAlongStatBlock",
  fields: [
    { name: "badge", type: "text", required: true },
    { name: "value", type: "text", required: true },
    { name: "caption", type: "text", required: true },
  ],
};