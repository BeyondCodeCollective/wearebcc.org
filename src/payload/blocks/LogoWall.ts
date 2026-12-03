import type { Block } from "payload";

/** A row of partner logos: PartnersStripContent, rendered by src/v01/sections/PartnersStrip. */
export const LogoWall: Block = {
  slug: "logoWall",
  interfaceName: "LogoWallBlock",
  fields: [
    { name: "label", type: "text", required: true },
    { name: "ariaLabel", type: "text", required: true },
    {
      name: "logos",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "logo", type: "upload", relationTo: "media", required: true, admin: { description: "The logo's alt text is the partner's name." } },
        { name: "maxHeight", type: "number", required: true, defaultValue: 44, admin: { description: "Cap on rendered height in px, so logos of different shapes look even." } },
      ],
    },
  ],
};
