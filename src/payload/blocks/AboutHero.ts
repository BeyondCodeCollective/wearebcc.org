import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/**
 * The About opener: breadcrumb, headline, lede, mission line and the four-photo collage.
 * AboutHeroContent in src/v01/content/about.types.ts, rendered by src/v01/sections/about/Hero.
 */
export const AboutHero: Block = {
  slug: "aboutHero",
  interfaceName: "AboutHeroBlock",
  fields: [
    {
      name: "breadcrumb",
      type: "group",
      fields: [
        { name: "homeLabel", type: "text", required: true },
        { name: "homeHref", type: "text", required: true },
        { name: "current", type: "text", required: true },
      ],
    },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line of the h1." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "lede", type: "textarea", required: true },
    {
      name: "mission",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "body", type: "text", required: true },
      ],
    },
    linkField("link"),
    {
      name: "photos",
      type: "array",
      required: true,
      minRows: 4,
      maxRows: 4,
      admin: { description: "The collage, in the order of its four slots." },
      fields: [...imageFields("image")],
    },
    ...imageFields("sticker"),
  ],
};
