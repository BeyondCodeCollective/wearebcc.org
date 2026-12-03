import type { Block } from "payload";

/**
 * Two big numbers on solid colour. CentersStatsContent in src/v01/content/centers.types.ts,
 * rendered by src/v01/sections/centers/Stats.
 */
export const CentersStats: Block = {
  slug: "centersStats",
  interfaceName: "CentersStatsBlock",
  fields: [
    {
      name: "stats",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "value", type: "text", required: true },
        { name: "text", type: "text", required: true },
        { name: "surface", type: "select", required: true, options: ["cobalt", "lemon"] },
      ],
    },
  ],
};
