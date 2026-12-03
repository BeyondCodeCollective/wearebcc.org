import type { Block } from "payload";
import { inputField } from "../fields";

/** The sign-up form on lemon: email, what the person wants and a ZIP code. CentersJoinContent, rendered by src/v01/sections/centers/JoinForm. The endpoint and field names are code. */
export const CentersJoin: Block = {
  slug: "centersJoin",
  interfaceName: "CentersJoinBlock",
  fields: [
    { name: "sticker", type: "upload", relationTo: "media" },
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "body", type: "textarea", required: true },
    inputField("email"),
    {
      name: "want",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "options", type: "array", required: true, minRows: 1, fields: [{ name: "option", type: "text", required: true }] },
      ],
    },
    inputField("zip"),
    { name: "submit", type: "text", required: true },
    {
      name: "messages",
      type: "group",
      fields: [
        { name: "success", type: "text", required: true },
        { name: "successBody", type: "text", required: true },
        { name: "error", type: "text", required: true },
      ],
    },
  ],
};
