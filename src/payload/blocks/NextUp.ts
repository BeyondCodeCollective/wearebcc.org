import type { Block } from "payload";
import { linkField, timedFields } from "../fields";

/** The one-line "next up" bar under the hero: NextUpContent, rendered by src/v01/sections/NextUp. */
export const NextUp: Block = {
  slug: "nextUp",
  interfaceName: "NextUpBlock",
  fields: [
    { name: "label", type: "text", required: true },
    { name: "text", type: "text", required: true },
    linkField("cta"),
    ...timedFields,
  ],
};
