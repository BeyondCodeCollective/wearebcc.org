import type { Block } from "payload";

/** A closing headline with two buttons on lemon: BuildWithUsContent, rendered by src/v01/sections/about/BuildWithUs. */
export const BuildWithUs: Block = {
  slug: "buildWithUs",
  interfaceName: "BuildWithUsBlock",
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
        { name: "variant", type: "select", required: true, defaultValue: "ink", options: ["ink", "ghost"] },
      ],
    },
  ],
};
