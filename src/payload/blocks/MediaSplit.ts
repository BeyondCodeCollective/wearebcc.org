import type { Block } from "payload";
import { imageFields } from "../fields";

/** Copy beside a film still with a play link: FilmContent, rendered by src/v01/sections/Film. */
export const MediaSplit: Block = {
  slug: "mediaSplit",
  interfaceName: "MediaSplitBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "body", type: "textarea", required: true },
    { name: "label", type: "text", required: true },
    {
      name: "play",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
      ],
    },
    ...imageFields("poster"),
  ],
};
