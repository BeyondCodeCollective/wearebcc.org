import type { Block } from "payload";

/** Partner logos in cream tiles on forest, as a slow ticker: PartnerPageContent["company"], rendered by src/v01/sections/partner/Company. */
export const Company: Block = {
  slug: "company",
  interfaceName: "CompanyBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "promise",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "note", type: "text", required: true },
      ],
    },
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
