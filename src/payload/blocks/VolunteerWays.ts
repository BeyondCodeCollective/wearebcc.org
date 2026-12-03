import type { Block } from "payload";
import { surfaceField } from "../fields";

/**
 * A headline beside ruled rows. WaysContent in src/v01/content/donate.types.ts, rendered by src/v01/sections/donate/Ways.
 * A row is plain text, or text with one link.
 */
export const VolunteerWays: Block = {
  slug: "volunteerWays",
  interfaceName: "VolunteerWaysBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    surfaceField(),
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "kind", type: "select", required: true, defaultValue: "text", options: ["text", "link"] },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        {
          name: "link",
          type: "group",
          admin: { description: "Only rows of kind link show it." },
          fields: [
            { name: "label", type: "text" },
            { name: "href", type: "text" },
            { name: "external", type: "checkbox" },
          ],
        },
      ],
    },
  ],
};
