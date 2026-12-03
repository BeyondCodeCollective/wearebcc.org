import type { Block } from "payload";
import { linkField } from "../fields";

/** The Beyond Centers opener on forest: breadcrumb, two-line title, lede, three ways in and the globe badge. CentersHeroContent, rendered by src/v01/sections/centers/CentersHero. */
export const CentersHero: Block = {
  slug: "centersHero",
  interfaceName: "CentersHeroBlock",
  fields: [
    { name: "sticker", type: "upload", relationTo: "media" },
    {
      name: "breadcrumb",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The trail. The last row is the current page and takes no link." },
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
      admin: { description: "One row per line." },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "highlight", type: "checkbox" },
      ],
    },
    { name: "lede", type: "textarea", required: true },
    linkField("primary"),
    linkField("secondary"),
    linkField("host", { required: false, description: "A third, quieter way in: for groups that want to host." }),
  ],
};
