import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/**
 * Beyond Ready opener: breadcrumb, program card, claim, lede, two calls to action and the photo.
 * BeyondReadyHeroContent in src/v01/content/beyondReady.types.ts, rendered by src/v01/sections/beyondReady/Hero.
 */
export const BeyondReadyHero: Block = {
  slug: "beyondReadyHero",
  interfaceName: "BeyondReadyHeroBlock",
  fields: [
    {
      name: "breadcrumb",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The links before the current page." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
      ],
    },
    { name: "breadcrumbCurrent", type: "text", required: true },
    { name: "brand", type: "text", required: true },
    { name: "cohort", type: "text", required: true },
    { name: "title", type: "array", required: true, minRows: 1, admin: { description: "One word per line." }, fields: [{ name: "line", type: "text", required: true }] },
    {
      name: "facts",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "value", type: "text", required: true },
      ],
    },
    { name: "claimBefore", type: "text", required: true },
    { name: "claimHighlight", type: "text", required: true },
    { name: "lede", type: "textarea", required: true },
    linkField("primary"),
    linkField("secondary"),
    linkField("groups", { description: "The line for employers, regions and schools." }),
    ...imageFields("image"),
  ],
};
