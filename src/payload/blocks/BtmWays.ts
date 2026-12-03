import type { Block, Field } from "payload";
import { linkField, surfaceField } from "../fields";

/**
 * A headline beside ruled rows: WaysContent in src/v01/content/donate.types.ts,
 * rendered by src/v01/sections/donate/Ways. A row with a link is a link row, one without is plain text.
 */
export const BtmWays: Block = {
  slug: "btmWays",
  interfaceName: "BtmWaysBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { ...surfaceField(), defaultValue: "paper-warm" } as Field,
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        linkField("link", { required: false, description: "Leave empty for a row with no link." }),
      ],
    },
  ],
};
