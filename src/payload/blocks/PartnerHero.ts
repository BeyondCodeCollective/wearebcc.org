import type { Block } from "payload";

/** The Hire and partner opener: breadcrumb, headline and lede. PartnerPageContent["hero"], rendered by src/v01/sections/partner/PartnerHero. */
export const PartnerHero: Block = {
  slug: "partnerHero",
  interfaceName: "PartnerHeroBlock",
  fields: [
    {
      name: "breadcrumb",
      type: "group",
      fields: [
        { name: "ariaLabel", type: "text", required: true },
        { name: "homeLabel", type: "text", required: true },
        { name: "homeHref", type: "text", required: true },
        { name: "current", type: "text", required: true },
      ],
    },
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line. The last line is set in the accent colour." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "lede", type: "textarea", required: true },
  ],
};
