import type { Block } from "payload";
import { imageFields, inputField, optionsField } from "../fields";

/**
 * The "Pull up a chair" sign-up: email, what the visitor wants and a ZIP code.
 * CentersJoinContent in src/v01/content/centers.types.ts, rendered by src/v01/sections/centers/JoinForm.
 * The endpoint and success or error lines are code and stay in src/v01/content/centers.ts.
 */
export const CentersJoin: Block = {
  slug: "centersJoin",
  interfaceName: "CentersJoinBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "body", type: "text", required: true },
    inputField("email"),
    optionsField("want"),
    inputField("zip"),
    { name: "submit", type: "text", required: true },
    ...imageFields("sticker"),
  ],
};
