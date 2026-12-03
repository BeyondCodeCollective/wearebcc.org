import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** Pick who you are, and the photo and pitch change to match: PartnerPageContent["who"], rendered by src/v01/sections/partner/WhoFor. */
export const WhoFor: Block = {
  slug: "whoFor",
  interfaceName: "WhoForBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "groupLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the pills." } },
    { name: "initial", type: "select", required: true, defaultValue: "employer", options: ["employer", "team", "board", "campus", "funder", "community", "volunteer"], admin: { description: "The audience selected on load." } },
    {
      name: "audiences",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "key", type: "select", required: true, options: ["employer", "team", "board", "campus", "funder", "community", "volunteer"] },
        { name: "label", type: "text", required: true, admin: { description: "The pill that picks this audience." } },
        { name: "head", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        linkField("cta"),
        ...imageFields("image"),
      ],
    },
  ],
};
