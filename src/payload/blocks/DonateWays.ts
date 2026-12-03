import type { Block } from "payload";

/**
 * A headline beside ruled rows: the "ways" content of DonatePageContent, rendered by src/v01/sections/donate/Ways.
 * A row is a link out, plain text, or details that open in place. Details hold paragraphs of
 * running text (with optional links) or fixed lines.
 */
export const DonateWays: Block = {
  slug: "donateWays",
  interfaceName: "DonateWaysBlock",
  fields: [
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      fields: [{ name: "line", type: "text", required: true }],
    },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      dbName: "donate_way",
      fields: [
        { name: "kind", type: "select", required: true, options: ["link", "text", "details"] },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", admin: { description: "For link and text rows.", condition: (_, row) => row?.kind !== "details" } },
        {
          name: "link",
          type: "group",
          admin: { description: "For link rows.", condition: (_, row) => row?.kind === "link" },
          fields: [
            { name: "label", type: "text" },
            { name: "href", type: "text" },
          ],
        },
        {
          name: "paragraphs",
          type: "array",
          dbName: "donate_para",
          admin: { description: "For details rows.", condition: (_, row) => row?.kind === "details" },
          fields: [
            { name: "form", type: "select", required: true, defaultValue: "text", options: ["text", "lines"] },
            {
              name: "parts",
              type: "array",
              dbName: "donate_part",
              admin: { description: "Running text, in runs. Give a run an address to make it a link.", condition: (_, row) => row?.form !== "lines" },
              fields: [
                { name: "text", type: "text", required: true },
                { name: "href", type: "text" },
              ],
            },
            {
              name: "lines",
              type: "array",
              dbName: "donate_line",
              admin: { description: "Fixed lines, one under another.", condition: (_, row) => row?.form === "lines" },
              fields: [{ name: "line", type: "text", required: true }],
            },
          ],
        },
      ],
    },
  ],
};