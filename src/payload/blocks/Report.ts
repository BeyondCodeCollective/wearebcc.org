import type { Block, Field } from "payload";

const download = (name: string, required: boolean, description?: string): Field => ({
  name,
  type: "group",
  ...(description ? { admin: { description } } : {}),
  fields: [
    { name: "label", type: "text", required },
    { name: "href", type: "text", required },
    { name: "external", type: "checkbox" },
  ],
});

/** A report cover beside its download links: ReportContent, rendered by src/v01/sections/about/Report. */
export const Report: Block = {
  slug: "report",
  interfaceName: "ReportBlock",
  fields: [
    { name: "coverTop", type: "text", required: true },
    { name: "coverTitle", type: "array", required: true, minRows: 1, admin: { description: "One row per line of the cover title." }, fields: [{ name: "line", type: "text", required: true }] },
    { name: "coverBottom", type: "text", required: true },
    { name: "headline", type: "text", required: true },
    { name: "paragraphs", type: "array", required: true, minRows: 1, fields: [{ name: "text", type: "text", required: true }] },
    download("cta", true),
    download("also", false, "A second, shorter download beside the report. Optional."),
    { name: "spaced", type: "checkbox", admin: { description: "Adds a blank line between the paragraphs." } },
    { name: "sticker", type: "upload", relationTo: "media" },
  ],
};