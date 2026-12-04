import type { Block } from "payload";

/**
 * The five skills and the loop diagram around them.
 * BeyondReadySkillsContent in src/v01/content/beyondReady.types.ts, rendered by src/v01/sections/beyondReady/Skills.
 */
export const BeyondReadySkills: Block = {
  slug: "beyondReadySkills",
  interfaceName: "BeyondReadySkillsBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One line per row." }, fields: [{ name: "line", type: "text", required: true }] },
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
    { name: "loopLabel", type: "textarea", required: true, admin: { description: "Read out by screen readers for the loop diagram." } },
  ],
};
