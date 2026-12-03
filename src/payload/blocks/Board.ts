import type { Block } from "payload";

/** Board members in a list: BoardContent, rendered by src/v01/sections/about/Board. */
export const Board: Block = {
  slug: "board",
  interfaceName: "BoardBlock",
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
