import type { Block } from "payload";
import { optionsField } from "../fields";

/**
 * The contact form on peach: contact in PartnerPageContent, rendered by src/v01/sections/partner/Contact.
 * Field ids and names, the endpoint, the sticker and the sent or failed lines are code and stay in src/v01/content/partner.ts.
 */
export const PartnerContact: Block = {
  slug: "partnerContact",
  interfaceName: "PartnerContactBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    {
      name: "intro",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The sentence in pieces. A piece with a link becomes a link; the others are plain text." },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
    {
      name: "address",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "formLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the form." } },
    { name: "nameLabel", type: "text", required: true },
    { name: "organizationLabel", type: "text", required: true },
    { name: "emailLabel", type: "text", required: true },
    { name: "emailPlaceholder", type: "text", required: true },
    optionsField("want"),
    { name: "messageLabel", type: "text", required: true },
    { name: "submit", type: "text", required: true },
  ],
};
