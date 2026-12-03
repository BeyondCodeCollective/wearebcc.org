import type { Block } from "payload";
import { linkField } from "../fields";

/** The apply close and the sponsor line: BeyondTheGameApplyContent, rendered by src/v01/sections/beyondTheGame/Apply. */
export const GameApply: Block = {
  slug: "gameApply",
  interfaceName: "GameApplyBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "body", type: "textarea", required: true },
    {
      name: "aside",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "meta", type: "text", required: true },
        {
          name: "cta",
          type: "group",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "href", type: "text", required: true },
            { name: "external", type: "checkbox", admin: { description: "Leaves the site." } },
          ],
        },
      ],
    },
    {
      name: "sponsor",
      type: "group",
      fields: [{ name: "strong", type: "text", required: true }, { name: "rest", type: "text", required: true }, linkField("link")],
    },
  ],
};
