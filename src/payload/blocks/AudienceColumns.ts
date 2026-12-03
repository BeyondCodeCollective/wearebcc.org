import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** One column per audience, each with its own ask: PartnerCtaContent, rendered by src/v01/sections/PartnerCta. */
export const AudienceColumns: Block = {
  slug: "audienceColumns",
  interfaceName: "AudienceColumnsBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "columns",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        linkField("cta"),
        ...imageFields("image"),
      ],
    },
  ],
};
