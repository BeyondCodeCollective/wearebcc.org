import type { Block } from "payload";
import { imageFields } from "../fields";

/** Who you will work with: BeyondTheGameTeamContent, rendered by src/v01/sections/beyondTheGame/Team. */
export const GameTeam: Block = {
  slug: "gameTeam",
  interfaceName: "GameTeamBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    {
      name: "people",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", required: true },
        { name: "bio", type: "textarea", required: true },
        ...imageFields("image"),
        { name: "imageAlt", type: "text", admin: { description: "Alt text for the photo here. Empty uses the photo's own alt text." } },
      ],
    },
  ],
};
