import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** The Beyond Ready opener: breadcrumb, cobalt cover, claim, lede, buttons and photo. BeyondReadyHeroContent, rendered by src/v01/sections/beyondReady/Hero. */
export const BeyondHero: Block = {
  slug: "beyondHero",
  interfaceName: "BeyondHeroBlock",
  fields: [
    {
      name: "breadcrumb",
      type: "array",
      required: true,
      minRows: 1,
      fields: [linkField("link")],
      admin: { description: "The trail before the current page." },
    },
    { name: "current", type: "text", required: true, admin: { description: "The current page in the breadcrumb." } },
    {
      name: "cover",
      type: "group",
      fields: [
        { name: "brand", type: "text", required: true },
        { name: "cohort", type: "text", required: true },
        { name: "title", type: "array", required: true, minRows: 1, admin: { description: "One row per word on the cover." }, fields: [{ name: "line", type: "text", required: true }] },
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
      ],
    },
    {
      name: "claim",
      type: "group",
      fields: [
        { name: "before", type: "text", required: true },
        { name: "highlight", type: "text", required: true, admin: { description: "Set in the accent colour." } },
      ],
    },
    { name: "lede", type: "textarea", required: true },
    linkField("primary"),
    linkField("secondary"),
    linkField("groups"),
    ...imageFields("image"),
  ],
};
