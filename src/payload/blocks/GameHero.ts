import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** The Beyond the Game opener with its then and next photos: BeyondTheGameHeroContent, rendered by src/v01/sections/beyondTheGame/Hero. */
export const GameHero: Block = {
  slug: "gameHero",
  interfaceName: "GameHeroBlock",
  fields: [
    { name: "breadcrumb", type: "array", required: true, minRows: 1, admin: { description: "The links before the current page." }, fields: [linkField("link")] },
    { name: "current", type: "text", required: true, admin: { description: "The last breadcrumb item, this page." } },
    { name: "badge", type: "text", required: true },
    {
      name: "headline",
      type: "group",
      fields: [{ name: "lines", type: "array", required: true, minRows: 1, admin: { description: "The white lines of the headline, one row per line." }, fields: [{ name: "line", type: "text", required: true }] }, { name: "accent", type: "text", required: true, admin: { description: "The lemon line at the end." } }],
    },
    {
      name: "lede",
      type: "group",
      fields: [
        { name: "strong", type: "text", required: true },
        { name: "rest", type: "textarea", required: true, admin: { description: "Follows the bold words, in the same sentence." } },
      ],
    },
    linkField("primary"),
    linkField("secondary"),
    {
      name: "then",
      type: "group",
      admin: { description: "The before photo and its caption. The photo is left out until there is one." },
      fields: [{ name: "caption", type: "text", required: true }, ...imageFields("image")],
    },
    {
      name: "next",
      type: "group",
      admin: { description: "The after photo and its caption, the accent in lemon. The photo is left out until there is one." },
      fields: [{ name: "caption", type: "text", required: true }, { name: "accent", type: "text", required: true }, ...imageFields("image")],
    },
  ],
};
