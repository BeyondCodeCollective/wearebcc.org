import type { Block } from "payload";
import { linkField } from "../fields";

/**
 * Every Center city as a huge word with what is known about it.
 * CentersLocationsContent in src/v01/content/centers.types.ts, rendered by src/v01/sections/centers/Locations.
 */
export const CentersLocations: Block = {
  slug: "centersLocations",
  interfaceName: "CentersLocationsBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "cities",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "status", type: "select", required: true, options: ["open", "soon"], admin: { description: "Open cities are set solid, coming ones in outline." } },
        { name: "statusLabel", type: "text", required: true },
        { name: "detail", type: "textarea", required: true, admin: { description: "What is known about this city. Say plainly where a fact is still to come." } },
        linkField("link"),
      ],
    },
    {
      name: "elsewhere",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The line for people with no Center nearby, in reading order. A row with a link is a link; a row without is plain text. Keep the spaces between parts." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
  ],
};
