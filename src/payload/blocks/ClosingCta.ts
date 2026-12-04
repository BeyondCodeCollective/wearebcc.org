import type { Block } from "payload";
import { linkField, surfaceField } from "../fields";

/**
 * The last ask on a page: a big headline, one line of copy and one button.
 * GFX1000's cta block. Rendered by src/v01/sections/generic/ClosingCta.
 */
export const ClosingCta: Block = {
  slug: "closingCta",
  interfaceName: "ClosingCtaBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "body", type: "textarea" },
    linkField("cta"),
    { ...surfaceField(), defaultValue: "lemon" } as ReturnType<typeof surfaceField>,
  ],
};
