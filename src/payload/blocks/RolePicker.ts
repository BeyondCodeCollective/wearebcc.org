import type { Block } from "payload";

/** Pick a field to see the problem people bring and what they could build. BeyondReadyRolesContent, rendered by src/v01/sections/beyondReady/RolePicker. */
export const RolePicker: Block = {
  slug: "rolePicker",
  interfaceName: "RolePickerBlock",
  fields: [
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "intro", type: "textarea", required: true },
    { name: "groupLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the pills." } },
    { name: "problemLabel", type: "text", required: true },
    { name: "buildLabel", type: "text", required: true },
    {
      name: "roles",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "key", type: "text", required: true, admin: { description: "A stable id for the pill." } },
        { name: "label", type: "text", required: true },
        { name: "problem", type: "text", required: true },
        { name: "build", type: "text", required: true },
      ],
    },
  ],
};
