import type { Block } from "payload";
import { surfaceField } from "../fields";

/**
 * Long-form copy: an optional label and headline over plain paragraphs.
 * GFX1000's richtext block. Rendered by src/v01/sections/generic/RichText.
 */
export const RichText: Block = {
  slug: "richText",
  interfaceName: "RichTextBlock",
  fields: [
    { name: "label", type: "text", admin: { description: "Small mono caption beside the headline." } },
    { name: "headline", type: "text" },
    {
      name: "paragraphs",
      type: "array",
      required: true,
      minRows: 1,
      fields: [{ name: "text", type: "textarea", required: true }],
    },
    { ...surfaceField(), defaultValue: "paper" } as ReturnType<typeof surfaceField>,
  ],
};
