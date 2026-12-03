import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** The Code Along page opener: CodeAlongHeroContent in src/v01/content/codeAlong.types.ts, rendered by src/v01/sections/codeAlong/Hero. */
export const CodeAlongHero: Block = {
  slug: "codeAlongHero",
  interfaceName: "CodeAlongHeroBlock",
  fields: [
    { name: "breadcrumbLabel", type: "text", required: true },
    {
      name: "breadcrumb",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Leave the last item's link empty: it is this page." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
    { name: "badge", type: "text", required: true },
    ...imageFields("logo"),
    { name: "logoSize", type: "number", required: true, defaultValue: 240, admin: { description: "Rendered width in px." } },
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
    { name: "credit", type: "text", required: true },
    { name: "creditEmphasis", type: "text", required: true, admin: { description: "The phrase in the credit that is set loudest." } },
    {
      name: "lede",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per paragraph." },
      fields: [{ name: "paragraph", type: "text", required: true }],
    },
    linkField("primaryCta"),
    linkField("secondaryCta"),
    ...imageFields("still"),
  ],
};