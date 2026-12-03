import type { Block } from "payload";

/**
 * Questions and answers. A question with no answer is a plain row that does not open.
 * FaqContent in src/v01/sections/beyondShared/Faq.
 */
export const BeyondReadyFaq: Block = {
  slug: "beyondReadyFaq",
  interfaceName: "BeyondReadyFaqBlock",
  fields: [
    { name: "headline", type: "text", required: true },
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
