import type { Block } from "payload";

/**
 * The card handed out at events: a headline, a handful of links, a QR code tile and one support link.
 * It is shown on its own, with no site header or footer, so use it alone on a page (the links page).
 * Rendered by src/components/link-card.
 */
export const LinkCard: Block = {
  slug: "linkCard",
  interfaceName: "LinkCardBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "textarea", required: true },
    { name: "questions", type: "text", admin: { description: "The line before the email, for example Questions?" } },
    { name: "email", type: "text", required: true },
    {
      name: "links",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Use absolute URLs: the card is scanned from someone else's phone." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "blurb", type: "textarea", required: true },
        { name: "href", type: "text", required: true },
      ],
    },
    { name: "qrTitle", type: "text", required: true },
    { name: "qrBody", type: "textarea", required: true },
    { name: "qrAlt", type: "text", required: true },
    { name: "qrImage", type: "text", required: true, admin: { description: "Path of the QR image under public/." } },
    { name: "qrHref", type: "text", required: true, admin: { description: "Where tapping the QR tile goes." } },
    { name: "donateLabel", type: "text", required: true },
    { name: "donateHref", type: "text", required: true },
    { name: "footer", type: "text", required: true },
  ],
};
