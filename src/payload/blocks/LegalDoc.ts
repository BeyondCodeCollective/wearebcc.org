import type { Block } from "payload";

/**
 * A legal document: a label, a title, a date line and a flat list of headings, paragraphs and bullets.
 * Inline formatting in any text: **bold** and [label](url). Consecutive bullets form one list.
 * Rendered by src/v01/sections/generic/LegalDoc.
 */
export const LegalDoc: Block = {
  slug: "legalDoc",
  interfaceName: "LegalDocBlock",
  fields: [
    { name: "label", type: "text", defaultValue: "[ LEGAL ]" },
    { name: "title", type: "text", required: true },
    { name: "updated", type: "text", admin: { description: "For example Last Updated: October 2026." } },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        {
          name: "kind",
          type: "select",
          required: true,
          defaultValue: "paragraph",
          options: [
            { label: "Heading", value: "heading" },
            { label: "Subheading", value: "subheading" },
            { label: "Paragraph", value: "paragraph" },
            { label: "Bullet", value: "bullet" },
          ],
        },
        { name: "text", type: "textarea", required: true },
      ],
    },
  ],
};
