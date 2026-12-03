import type { Block } from "payload";

/** The five skills around a loop diagram. BeyondReadySkillsContent, rendered by src/v01/sections/beyondReady/Skills. */
export const BeyondSkills: Block = {
  slug: "beyondSkills",
  interfaceName: "BeyondSkillsBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    {
      name: "skills",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
    { name: "centerLabel", type: "text", required: true },
    { name: "loopLabel", type: "textarea", required: true, admin: { description: "Spoken description of the loop diagram." } },
  ],
};
