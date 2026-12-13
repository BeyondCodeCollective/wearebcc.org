import type { Block } from "payload";

/** A headline and a row of big numbers, without a learner quote. Rendered by src/v01/sections/generic/StatsBand. */
export const StatsBand: Block = {
  slug: "statsBand",
  interfaceName: "StatsBandBlock",
  labels: { singular: "Stats band", plural: "Stats bands" },
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "stats",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 4,
      fields: [
        { name: "value", type: "text", required: true },
        { name: "text", type: "text", required: true },
      ],
    },
  ],
};
