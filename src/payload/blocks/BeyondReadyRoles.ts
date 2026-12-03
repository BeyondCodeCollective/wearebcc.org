import type { Block } from "payload";

/**
 * The field picker: a row of fields and, for the chosen one, the problem and what could be built.
 * BeyondReadyRolesContent in src/v01/content/beyondReady.types.ts, rendered by src/v01/sections/beyondReady/RolePicker.
 */
export const BeyondReadyRoles: Block = {
  slug: "beyondReadyRoles",
  interfaceName: "BeyondReadyRolesBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One line per row." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    { name: "groupLabel", type: "text", required: true },
    { name: "problemLabel", type: "text", required: true },
    { name: "buildLabel", type: "text", required: true },
    {
      name: "roles",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "slug", type: "text", required: true, admin: { description: "A key for this field, such as marketing." } },
        { name: "label", type: "text", required: true },
        { name: "problem", type: "text", required: true },
        { name: "build", type: "text", required: true },
      ],
    },
  ],
};
