import type { Block } from "payload";
import { imageFields } from "../fields";

/** One learner in her own words. CentersQuoteContent, rendered by src/v01/sections/centers/Quote. */
export const CentersQuote: Block = {
  slug: "centersQuote",
  interfaceName: "CentersQuoteBlock",
  fields: [
    ...imageFields("image"),
    { name: "text", type: "textarea", required: true },
    { name: "attribution", type: "text", required: true },
  ],
};
