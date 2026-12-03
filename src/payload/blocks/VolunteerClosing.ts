import type { Block } from "payload";
import { linkField } from "../fields";

/**
 * The closing line and its button. SimplePageContent's closing in src/v01/content/simple.types.ts,
 * rendered by src/v01/sections/centers/BringCenter.
 */
export const VolunteerClosing: Block = {
  slug: "volunteerClosing",
  interfaceName: "VolunteerClosingBlock",
  fields: [{ name: "headline", type: "text", required: true }, linkField("cta")],
};
