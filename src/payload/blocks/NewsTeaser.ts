import type { Block } from "payload";
import { linkField } from "../fields";

/** The latest posts of this site as a row of teasers, newest first. Rendered by src/v01/sections/generic/NewsTeaser. */
export const NewsTeaser: Block = {
  slug: "newsTeaser",
  interfaceName: "NewsTeaserBlock",
  labels: { singular: "News teaser", plural: "News teasers" },
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "readLabel", type: "text", required: true, defaultValue: "Read more" },
    linkField("viewAll"),
    { name: "count", type: "number", required: true, defaultValue: 3, min: 1, max: 6, admin: { description: "How many of the newest posts to show." } },
  ],
};
