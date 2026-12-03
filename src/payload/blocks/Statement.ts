import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** A headline, a paragraph and a photo: AboutContent, rendered by src/v01/sections/About. */
export const Statement: Block = {
  slug: "statement",
  interfaceName: "StatementBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "headlineHighlight", type: "text", required: true, admin: { description: "The words of the headline set in the highlight colour." } },
    { name: "label", type: "text" },
    { name: "body", type: "textarea", required: true },
    linkField("link"),
    ...imageFields("image"),
  ],
};
