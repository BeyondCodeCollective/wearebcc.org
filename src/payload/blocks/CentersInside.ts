import type { Block } from "payload";
import { imageFields } from "../fields";

/** Four ways to take part, as photo strips. CentersInsideContent, rendered by src/v01/sections/centers/Inside. */
export const CentersInside: Block = {
  slug: "centersInside",
  interfaceName: "CentersInsideBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    {
      name: "promise",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "note", type: "text", required: true },
      ],
    },
    { name: "stripsLabel", type: "text", required: true, admin: { description: "The accessible name of the row of strips." } },
    {
      name: "strips",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "text", type: "text", required: true },
        ...imageFields("image"),
        { name: "zoom", type: "number", admin: { description: "Extra zoom the design applied to this crop, for example 1.27." } },
      ],
    },
  ],
};
