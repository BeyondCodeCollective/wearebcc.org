import type { Block } from "payload";

/** Questions and answers, each opening on its own. FaqContent, rendered by src/v01/sections/beyondShared/Faq. */
export const BeyondFaq: Block = {
  slug: "beyondFaq",
  interfaceName: "BeyondFaqBlock",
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
        { name: "open", type: "checkbox", admin: { description: "Open when the page loads." } },
      ],
    },
  ],
};
