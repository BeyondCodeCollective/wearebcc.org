import type { Block } from "payload";

/** The closing call to action: BuildWithUsContent, rendered by src/v01/sections/about/BuildWithUs. */
export const AboutBuild: Block = {
  slug: "aboutBuild",
  interfaceName: "AboutBuildBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "actions",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "variant", type: "select", required: true, options: ["ink", "ghost"] },
      ],
    },
  ],
};
