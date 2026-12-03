import type { Block } from "payload";

/** The partner logos with the free-to-learners promise: company in PartnerPageContent, rendered by src/v01/sections/partner/Company. */
export const PartnerCompany: Block = {
  slug: "partnerCompany",
  interfaceName: "PartnerCompanyBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "promiseTitle", type: "text", required: true },
    { name: "promiseNote", type: "text", required: true },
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
