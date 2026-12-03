import type { Block } from "payload";

/** The contact form on peach: PartnerPageContent["contact"], rendered by src/v01/sections/partner/Contact. The endpoint and field names are code. */
export const PartnerContact: Block = {
  slug: "partnerContact",
  interfaceName: "PartnerContactBlock",
  fields: [
    { name: "sticker", type: "upload", relationTo: "media" },
    { name: "headline", type: "array", required: true, minRows: 1, admin: { description: "One row per line." }, fields: [{ name: "line", type: "text", required: true }] },
    {
      name: "intro",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Text with links in it. A row with a label and a link is a link; any other row is plain text." },
      fields: [
        { name: "text", type: "text" },
        { name: "label", type: "text" },
        { name: "href", type: "text" },
      ],
    },
    { name: "address", type: "array", required: true, minRows: 1, fields: [{ name: "line", type: "text", required: true }] },
    {
      name: "form",
      type: "group",
      fields: [
        { name: "ariaLabel", type: "text", required: true },
        { name: "nameLabel", type: "text", required: true },
        { name: "organizationLabel", type: "text", required: true },
        { name: "emailLabel", type: "text", required: true },
        { name: "emailPlaceholder", type: "text" },
        { name: "wantLabel", type: "text", required: true },
        { name: "wantOptions", type: "array", required: true, minRows: 1, fields: [{ name: "option", type: "text", required: true }] },
        { name: "messageLabel", type: "text", required: true },
        { name: "submit", type: "text", required: true },
        { name: "success", type: "text", required: true },
        { name: "successBody", type: "text", required: true },
        { name: "error", type: "text", required: true },
      ],
    },
  ],
};
