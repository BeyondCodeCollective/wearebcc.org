import type { Block, Field } from "payload";
import { imageFields, linkField, surfaceField } from "../fields";

/**
 * The Impact page as blocks, in page order: impactHero, impactNetwork, impactStories, impactQuotes,
 * then the shared report block, then impactPartners. Their content types are in
 * src/v01/content/impact.types.ts, rendered by src/v01/sections/impact.
 */

const lines = (name: string, description = "One row per line."): Field => ({
  name,
  type: "array",
  required: true,
  minRows: 1,
  admin: { description },
  fields: [{ name: "line", type: "text", required: true }],
});

const stat = (name: string): Field => ({
  name,
  type: "group",
  fields: [
    { name: "value", type: "text", required: true },
    { name: "label", type: "text", required: true },
  ],
});

export const ImpactHero: Block = {
  slug: "impactHero",
  interfaceName: "ImpactHeroBlock",
  fields: [
    { name: "homeLabel", type: "text", required: true, admin: { description: "The breadcrumb's first item." } },
    { name: "homeHref", type: "text", required: true },
    { name: "current", type: "text", required: true, admin: { description: "The last breadcrumb item: this page." } },
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "One row per line of the h1." },
      fields: [
        { name: "text", type: "text", required: true },
        { name: "accent", type: "checkbox", admin: { description: "Shown in the accent color." } },
      ],
    },
    { name: "lede", type: "textarea", required: true },
  ],
};

export const ImpactNetwork: Block = {
  slug: "impactNetwork",
  interfaceName: "ImpactNetworkBlock",
  fields: [
    { name: "ariaLabel", type: "text", required: true, admin: { description: "Read out for the diagram as a whole." } },
    stat("hub"),
    stat("passed"),
    stat("reach"),
    {
      name: "captions",
      type: "array",
      required: true,
      minRows: 3,
      maxRows: 3,
      admin: { description: "Exactly three, in order: hub, passed on, reach." },
      fields: [
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "tone", type: "select", required: true, options: ["cobalt", "forest", "ink"] },
      ],
    },
  ],
};

export const ImpactStories: Block = {
  slug: "impactStories",
  interfaceName: "ImpactStoriesBlock",
  fields: [
    lines("headline", "One row per line of the h2."),
    { name: "lede", type: "textarea", required: true },
    {
      name: "stories",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        surfaceField("surface"),
        ...imageFields("image"),
        { name: "imageSide", type: "select", required: true, options: ["left", "right"], admin: { description: "Which side the photo sits on at desktop widths." } },
        { name: "meta", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "stats", type: "text" },
        linkField("link"),
      ],
    },
  ],
};

export const ImpactQuotes: Block = {
  slug: "impactQuotes",
  interfaceName: "ImpactQuotesBlock",
  fields: [
    { name: "groupLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the quotes." } },
    { name: "dotsLabel", type: "text", required: true },
    { name: "dotLabel", type: "text", required: true, admin: { description: "Builds the label for dot number n, counted from 1." } },
    {
      name: "slides",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "quote", type: "textarea", required: true },
        { name: "caption", type: "text", required: true },
      ],
    },
  ],
};

export const ImpactPartners: Block = {
  slug: "impactPartners",
  interfaceName: "ImpactPartnersBlock",
  fields: [
    lines("headline", "One row per line of the h2."),
    { name: "asideTitle", type: "text", required: true },
    { name: "asideNote", type: "text", required: true },
    {
      name: "partners",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "A logo tile when a logo is chosen, a name tile otherwise." },
      fields: [
        { name: "logo", type: "upload", relationTo: "media" },
        { name: "maxHeight", type: "number", admin: { description: "Cap on the logo's height in px." } },
        { name: "name", type: "text", admin: { description: "Used when there is no logo." } },
      ],
    },
  ],
};

export const IMPACT_BLOCKS = [ImpactHero, ImpactNetwork, ImpactStories, ImpactQuotes, ImpactPartners];
