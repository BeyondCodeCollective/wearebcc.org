import type { Block } from "payload";
import { imageFields } from "../fields";

/** A founder quote over a full-width photo: FounderContent, rendered by src/v01/sections/about/Founder. */
export const AboutFounder: Block = {
  slug: "aboutFounder",
  interfaceName: "AboutFounderBlock",
  fields: [
    { name: "ariaLabel", type: "text", required: true },
    { name: "label", type: "text", required: true },
    { name: "aside", type: "text", required: true },
    ...imageFields("image"),
    { name: "quote", type: "text", required: true },
    { name: "name", type: "text", required: true },
    { name: "role", type: "text", required: true },
  ],
};
