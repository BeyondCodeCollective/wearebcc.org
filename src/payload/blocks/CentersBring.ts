import type { Block } from "payload";
import { linkField } from "../fields";

/**
 * The closing call to bring a Center to a city. CentersBringContent in
 * src/v01/content/centers.types.ts, rendered by src/v01/sections/centers/BringCenter.
 */
export const CentersBring: Block = {
  slug: "centersBring",
  interfaceName: "CentersBringBlock",
  fields: [{ name: "headline", type: "text", required: true }, linkField("cta")],
};
