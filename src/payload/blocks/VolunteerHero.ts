import type { Block } from "payload";

/**
 * The Volunteer page opener: breadcrumb, headline, lede and up to two buttons.
 * SimplePageContent's hero and actions in src/v01/content/simple.types.ts, rendered by src/v01/sections/partner/PartnerHero.
 */
export const VolunteerHero: Block = {
  slug: "volunteerHero",
  interfaceName: "VolunteerHeroBlock",
  fields: [
    { name: "breadcrumbLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the breadcrumb." } },
    { name: "homeLabel", type: "text", required: true },
    { name: "homeHref", type: "text", required: true },
    { name: "current", type: "text", required: true, admin: { description: "This page's name at the end of the breadcrumb." } },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line. The last line is set in the accent colour." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "lede", type: "textarea", required: true },
    {
      name: "actions",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "external", type: "checkbox" },
        { name: "variant", type: "select", required: true, defaultValue: "ink", options: ["ink", "ghost"] },
      ],
    },
  ],
};
