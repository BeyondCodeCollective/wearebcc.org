import type { Block } from "payload";
import { linkField } from "../fields";

/** The closing ask: a headline and one ghost button. CentersBringContent, rendered by src/v01/sections/centers/BringCenter. */
export const BtmClosing: Block = {
  slug: "btmClosing",
  interfaceName: "BtmClosingBlock",
  fields: [{ name: "headline", type: "text", required: true }, linkField("cta")],
};
