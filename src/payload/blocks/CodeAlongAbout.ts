import type { Block } from "payload";
import { linkField } from "../fields";

/** About the show, with a code sample: AboutShowContent, rendered by src/v01/sections/codeAlong/AboutShow. */
export const CodeAlongAbout: Block = {
  slug: "codeAlongAbout",
  interfaceName: "CodeAlongAboutBlock",
  fields: [
    { name: "badge", type: "text", required: true },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The headline in runs. Tick Mark on the run that is highlighted." },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "mark", type: "checkbox" },
      ],
    },
    {
      name: "body",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per paragraph." },
      fields: [{ name: "paragraph", type: "text", required: true }],
    },
    linkField("cta"),
    { name: "codeLabel", type: "text", required: true },
    {
      name: "code",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line of the sample. A blank line has no pieces." },
      fields: [
        {
          name: "tokens",
          type: "array",
          admin: { description: "The line in pieces, each styled as plain text, a comment, a keyword or a string." },
          fields: [
            { name: "text", type: "text", required: true },
            { name: "kind", type: "select", options: ["comment", "keyword", "string"] },
          ],
        },
      ],
    },
  ],
};