import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/**
 * The Beyond Centers opener: CentersHeroContent in src/v01/content/centers.types.ts,
 * rendered by src/v01/sections/centers/CentersHero.
 */
export const CentersHero: Block = {
  slug: "centersHero",
  interfaceName: "CentersHeroBlock",
  fields: [
    {
      name: "breadcrumb",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Leave the last item's link empty: it is this page." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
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
    linkField("primary"),
    linkField("secondary"),
    linkField("host", { required: false, description: "A third, quieter link for groups that want to host. Leave empty to hide it." }),
    ...imageFields("sticker"),
  ],
};
