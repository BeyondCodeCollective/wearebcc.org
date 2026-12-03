import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** Learner stories, then and now: BeyondTheGameStoryContent, rendered by src/v01/sections/beyondTheGame/Story. */
export const GameStory: Block = {
  slug: "gameStory",
  interfaceName: "GameStoryBlock",
  fields: [
    { name: "groupLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the pills." } },
    { name: "thenLabel", type: "text", required: true },
    { name: "nowLabel", type: "text", required: true },
    {
      name: "learners",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "key", type: "text", required: true, admin: { description: "A stable id for the pill." } },
        { name: "label", type: "text", required: true },
        { name: "then", type: "text", required: true },
        { name: "now", type: "text", required: true },
        ...imageFields("image"),
        { name: "imageAlt", type: "text", admin: { description: "Alt text for the photo here. Empty uses the photo's own alt text." } },
        { name: "quote", type: "textarea", admin: { description: "Left out until the learner's own words exist." } },
        { name: "name", type: "text", required: true },
        { name: "text", type: "textarea", required: true, admin: { description: "Follows the name, in the same sentence." } },
        linkField("link"),
      ],
    },
  ],
};
