import type { Block } from "payload";
import { linkField } from "../fields";

/** The call to teach the curriculum: TeachContent, rendered by src/v01/sections/codeAlong/Teach. */
export const CodeAlongTeach: Block = {
  slug: "codeAlongTeach",
  interfaceName: "CodeAlongTeachBlock",
  fields: [
    { name: "badge", type: "text", required: true },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The headline in runs. Tick Mark on the run that is highlighted." },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "mark", type: "checkbox" },
      ],
    },
    { name: "lede", type: "text", required: true },
    linkField("cta"),
  ],
};