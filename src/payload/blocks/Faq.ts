import type { Block } from "payload";

/**
 * Questions and answers for any page. A question with no answer is a plain row that does not open.
 * GFX1000's faq block. Rendered by src/v01/sections/beyondShared/Faq.
 */
export const Faq: Block = {
  slug: "faq",
  interfaceName: "FaqBlock",
  fields: [
    { name: "headline", type: "text", required: true, defaultValue: "Questions." },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea" },
        { name: "open", type: "checkbox", admin: { description: "Opens with the page." } },
      ],
    },
  ],
};
