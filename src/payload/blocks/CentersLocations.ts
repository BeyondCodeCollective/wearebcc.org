import type { Block } from "payload";
import { linkField } from "../fields";

/** Every city as a huge word with what is known about it. CentersLocationsContent, rendered by src/v01/sections/centers/Locations. */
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
        { name: "detail", type: "textarea", required: true },
        linkField("link"),
      ],
    },
    {
      name: "elsewhere",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Text with links in it, for people with no Center nearby. A row with a label and a link is a link; any other row is plain text." },
      fields: [
        { name: "text", type: "text" },
        { name: "label", type: "text" },
        { name: "href", type: "text" },
      ],
    },
  ],
};
