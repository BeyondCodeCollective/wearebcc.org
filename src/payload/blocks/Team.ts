import type { Block } from "payload";
import { imageFields } from "../fields";

/** The team as tilted flyers in a sliding row: TeamContent, rendered by src/v01/sections/about/Team. */
export const Team: Block = {
  slug: "team",
  interfaceName: "TeamBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "listLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the row." } },
    { name: "prevLabel", type: "text", required: true },
    { name: "nextLabel", type: "text", required: true },
    {
      name: "members",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", required: true },
        { name: "href", type: "text", required: true, admin: { description: "LinkedIn profile." } },
        { name: "linkLabel", type: "text", required: true },
        ...imageFields("image"),
        { name: "tone", type: "select", required: true, options: ["peach-warm", "lemon", "forest", "cream", "crimson"] },
        { name: "tilt", type: "number", required: true, admin: { description: "Tilt of the flyer at rest, in degrees." } },
      ],
    },
  ],
};
