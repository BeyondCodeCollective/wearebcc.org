import type { Block } from "payload";
import { linkField } from "../fields";

/** The Hire and partner page opener: breadcrumb, headline and lede. The hero of PartnerPageContent in src/v01/content/partner.types.ts, rendered by src/v01/sections/partner/PartnerHero. */
export const PartnerHero: Block = {
  slug: "partnerHero",
  interfaceName: "PartnerHeroBlock",
  fields: [
    { name: "breadcrumbLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the breadcrumb." } },
    linkField("home", { description: "The breadcrumb's first step." }),
    { name: "current", type: "text", required: true, admin: { description: "This page's name, the last step." } },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line. The last line is set in the accent colour." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "lede", type: "textarea", required: true },
  ],
};
