import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** The "I'm..." picker: one pill per audience, each with its own ask. who in PartnerPageContent, rendered by src/v01/sections/partner/WhoFor. */
export const PartnerWho: Block = {
  slug: "partnerWho",
  interfaceName: "PartnerWhoBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "groupLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the pills." } },
    {
      name: "initial",
      type: "select",
      required: true,
      defaultValue: "employer",
      options: ["employer", "team", "board", "campus", "funder", "community", "volunteer"],
      admin: { description: "The audience selected when the page loads." },
    },
    {
      name: "audiences",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        {
          name: "key",
          type: "select",
          required: true,
          options: ["employer", "team", "board", "campus", "funder", "community", "volunteer"],
        },
        { name: "label", type: "text", required: true, admin: { description: "The pill's text." } },
        { name: "head", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        linkField("cta"),
        ...imageFields("image"),
      ],
    },
  ],
};
