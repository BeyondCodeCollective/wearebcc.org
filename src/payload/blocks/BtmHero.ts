import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/**
 * The Beyond the Music opener: breadcrumb, headline, lede, up to two buttons and a photo.
 * SimplePageContent's hero, actions and image in src/v01/content/simple.types.ts,
 * rendered by src/v01/sections/partner/PartnerHero and the photo band under it.
 */
export const BtmHero: Block = {
  slug: "btmHero",
  interfaceName: "BtmHeroBlock",
  fields: [
    { name: "breadcrumbAriaLabel", type: "text", required: true },
    linkField("home"),
    { name: "current", type: "text", required: true, admin: { description: "The last breadcrumb item: this page." } },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line. The last line is set in the accent colour." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "lede", type: "text", required: true },
    {
      name: "actions",
      type: "array",
      maxRows: 2,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "variant", type: "select", required: true, defaultValue: "ink", options: ["ink", "ghost"] },
      ],
    },
    ...imageFields("image"),
  ],
};
