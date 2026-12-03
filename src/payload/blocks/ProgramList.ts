import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** The free-programs promise and program cards: ProgramsContent, rendered by src/v01/sections/Programs. */
export const ProgramList: Block = {
  slug: "programList",
  interfaceName: "ProgramListBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "promise",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "note", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
      ],
    },
    {
      name: "programs",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        {
          name: "tags",
          type: "array",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "hideAfter", type: "text", admin: { description: "ISO 8601. The tag drops off after this time." } },
          ],
        },
        linkField("cta"),
        ...imageFields("image"),
      ],
    },
    {
      name: "more",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "links", type: "array", fields: [{ name: "label", type: "text", required: true }, { name: "href", type: "text", required: true }] },
      ],
    },
  ],
};
