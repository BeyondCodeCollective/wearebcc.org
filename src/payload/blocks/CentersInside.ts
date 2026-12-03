import type { Block } from "payload";
import { imageFields } from "../fields";

/**
 * What happens inside a Center: the promise and a strip of photo cards.
 * CentersInsideContent in src/v01/content/centers.types.ts, rendered by src/v01/sections/centers/Inside.
 */
export const CentersInside: Block = {
  slug: "centersInside",
  interfaceName: "CentersInsideBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "promiseTitle", type: "text", required: true },
    { name: "promiseNote", type: "text", required: true },
    { name: "stripsLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the strip." } },
    {
      name: "strips",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "text", type: "text", required: true },
        ...imageFields("image"),
        { name: "zoom", type: "number", admin: { description: "Extra zoom on the crop. Leave empty for none." } },
      ],
    },
  ],
};
