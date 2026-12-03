import type { Block } from "payload";

/**
 * The big sentence with coloured phrases: the "statement" content of DonatePageContent,
 * rendered by src/v01/sections/donate/Statement. The sticker is code.
 */
export const DonateStatement: Block = {
  slug: "donateStatement",
  interfaceName: "DonateStatementBlock",
  fields: [
    {
      name: "segments",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The sentence in runs, in order. Give a run a tone to colour it." },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "tone", type: "select", options: ["cobalt", "forest"] },
      ],
    },
  ],
};
