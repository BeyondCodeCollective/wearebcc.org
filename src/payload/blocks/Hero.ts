import type { Block } from "payload";
import { imageFields, linkField, surfaceField } from "../fields";

/**
 * Page opener: HeroContent in src/v01/content/types.ts, rendered by src/v01/sections/Hero.
 * The form's endpoint and success or error lines are code, not copy, so they stay out of the CMS.
 */
export const Hero: Block = {
  slug: "hero",
  interfaceName: "HeroBlock",
  fields: [
    { name: "eyebrow", type: "text", admin: { description: 'A short bracketed line over the headline, for example "[Free for everyone]". Optional.' } },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line. Highlight paints a line in the brand highlight colour." },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "highlight", type: "checkbox" },
      ],
    },
    { name: "lede", type: "textarea", required: true },
    {
      name: "form",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "placeholder", type: "text", required: true },
        { name: "submit", type: "text", required: true },
        { name: "helper", type: "text", required: true },
      ],
    },
    linkField("cta"),
    ...imageFields("image"),
    surfaceField("surface", {
      required: false,
      options: ["paper", "paper-warm", "peach", "lemon"],
      defaultValue: "paper",
      description: "Light grounds only: the ink button and the photo shade are drawn for them.",
    }),
  ],
};
