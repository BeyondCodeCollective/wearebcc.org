import type { Block } from "payload";
import { imageFields } from "../fields";

/** The season's episode grid: EpisodesContent, rendered by src/v01/sections/codeAlong/Episodes. */
export const CodeAlongEpisodes: Block = {
  slug: "codeAlongEpisodes",
  interfaceName: "CodeAlongEpisodesBlock",
  fields: [
    { name: "badge", type: "text", required: true },
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "text", required: true },
    {
      name: "episodes",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "badge", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "watch", type: "text", required: true },
        ...imageFields("image"),
      ],
    },
  ],
};