import type { Block } from "payload";

/** The board of directors: BoardContent, rendered by src/v01/sections/about/Board. */
export const AboutBoard: Block = {
  slug: "aboutBoard",
  interfaceName: "AboutBoardBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "members",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", required: true },
      ],
    },
  ],
};
