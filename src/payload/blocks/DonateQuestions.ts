import type { Block } from "payload";

/** Questions that open in place: the "questions" content of DonatePageContent, rendered by src/v01/sections/donate/Questions. */
export const DonateQuestions: Block = {
  slug: "donateQuestions",
  interfaceName: "DonateQuestionsBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      dbName: "donate_question",
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", required: true },
      ],
    },
  ],
};
