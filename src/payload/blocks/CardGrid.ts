import type { Block } from "payload";
import { imageFields, surfaceField } from "../fields";

/** Poster cards, one per path in: PathsContent, rendered by src/v01/sections/Paths. */
export const CardGrid: Block = {
  slug: "cardGrid",
  interfaceName: "CardGridBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "textarea", required: true },
    {
      name: "cards",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        {
          name: "title",
          type: "array",
          required: true,
          minRows: 1,
          admin: { description: "One row per line of the poster headline." },
          fields: [{ name: "line", type: "text", required: true }],
        },
        { name: "titleHighlight", type: "checkbox" },
        { name: "label", type: "text", admin: { description: 'A short bracketed line over the title, for example "[Build]". Optional.' } },
        { name: "text", type: "textarea", admin: { description: "One line under the title naming what this path holds. Optional." } },
        { name: "cta", type: "text", required: true },
        { name: "href", type: "text", required: true },
        surfaceField(),
        ...imageFields("image"),
      ],
    },
  ],
};
