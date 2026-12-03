import type { Block } from "payload";
import { imageFields } from "../fields";

/** A tilted report cover beside the pitch and the download buttons: ReportContent, rendered by src/v01/sections/about/Report. */
export const AboutReport: Block = {
  slug: "aboutReport",
  interfaceName: "AboutReportBlock",
  fields: [
    { name: "coverTop", type: "text", required: true },
    {
      name: "coverTitle",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line of the cover title." },
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "coverBottom", type: "text", required: true },
    { name: "headline", type: "text", required: true },
    {
      name: "paragraphs",
      type: "array",
      required: true,
      minRows: 1,
      fields: [{ name: "text", type: "text", required: true }],
    },
    {
      name: "cta",
      type: "group",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        { name: "external", type: "checkbox" },
      ],
    },
    {
      name: "also",
      type: "group",
      admin: { description: "A second, shorter download beside the report. Leave empty for none." },
      fields: [
        { name: "label", type: "text" },
        { name: "href", type: "text" },
        { name: "external", type: "checkbox" },
      ],
    },
    ...imageFields("sticker"),
  ],
};
