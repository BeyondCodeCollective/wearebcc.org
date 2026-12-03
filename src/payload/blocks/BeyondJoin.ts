import type { Block } from "payload";
import { linkField } from "../fields";

/** The waitlist call to action and the three groups it can be brought to. BeyondReadyJoinContent, rendered by src/v01/sections/beyondReady/Join. */
export const BeyondJoin: Block = {
  slug: "beyondJoin",
  interfaceName: "BeyondJoinBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "body", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    {
      name: "aside",
      type: "group",
      fields: [
        { name: "lines", type: "array", required: true, minRows: 1, fields: [{ name: "line", type: "text", required: true }] },
        linkField("cta"),
      ],
    },
    {
      name: "bring",
      type: "group",
      fields: [
        { name: "headline", type: "text", required: true },
        {
          name: "items",
          type: "array",
          required: true,
          minRows: 1,
          fields: [
            { name: "title", type: "text", required: true },
            { name: "body", type: "textarea", required: true },
            linkField("link"),
          ],
        },
      ],
    },
  ],
};
