import type { Block } from "payload";
import { linkField } from "../fields";

/**
 * The closing call to join the waitlist, and the line for employers, regions and schools.
 * BeyondReadyJoinContent in src/v01/content/beyondReady.types.ts, rendered by src/v01/sections/beyondReady/Join.
 */
export const BeyondReadyJoin: Block = {
  slug: "beyondReadyJoin",
  interfaceName: "BeyondReadyJoinBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "body", type: "array", required: true, minRows: 1, admin: { description: "One line per row." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "asideLines", type: "array", required: true, minRows: 1, admin: { description: "One line per row." }, fields: [{ name: "line", type: "text", required: true }] },
    linkField("cta"),
    { name: "bringHeadline", type: "text", required: true },
    {
      name: "bringItems",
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
};
