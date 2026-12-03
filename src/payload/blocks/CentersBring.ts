import type { Block } from "payload";
import { linkField } from "../fields";

/** The closing ask for partners who want a Center in their city. CentersBringContent, rendered by src/v01/sections/centers/BringCenter. */
export const CentersBring: Block = {
  slug: "centersBring",
  interfaceName: "CentersBringBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    linkField("cta"),
  ],
};
