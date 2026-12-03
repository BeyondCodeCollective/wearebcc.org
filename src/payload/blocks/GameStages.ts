import type { Block } from "payload";
import { linkField } from "../fields";

/** Pick where you are in your transition: BeyondTheGameStagesContent, rendered by src/v01/sections/beyondTheGame/StagePicker. */
export const GameStages: Block = {
  slug: "gameStages",
  interfaceName: "GameStagesBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    { name: "groupLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the pills." } },
    { name: "startLabel", type: "text", required: true },
    linkField("cta"),
    {
      name: "stages",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "key", type: "text", required: true, admin: { description: "A stable id for the pill." } },
        { name: "label", type: "text", required: true },
        { name: "head", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "start", type: "text", required: true },
      ],
    },
  ],
};
