import type { Block } from "payload";
import { imageFields } from "../fields";

/** A founder's quote over a full-bleed photo: FounderContent, rendered by src/v01/sections/about/Founder. */
export const Founder: Block = {
  slug: "founder",
  interfaceName: "FounderBlock",
  fields: [
    { name: "ariaLabel", type: "text", required: true },
    { name: "label", type: "text", required: true },
    { name: "aside", type: "text", required: true },
    ...imageFields("image"),
    { name: "quote", type: "textarea", required: true },
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true },
  ],
};
