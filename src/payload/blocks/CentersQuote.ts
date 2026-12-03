import type { Block } from "payload";
import { imageFields } from "../fields";

/**
 * A learner's quote beside a portrait. CentersQuoteContent in src/v01/content/centers.types.ts,
 * rendered by src/v01/sections/centers/Quote.
 */
export const CentersQuote: Block = {
  slug: "centersQuote",
  interfaceName: "CentersQuoteBlock",
  fields: [
    ...imageFields("image"),
    { name: "text", type: "textarea", required: true },
    { name: "attribution", type: "text", required: true },
  ],
};
