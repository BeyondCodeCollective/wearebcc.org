import type { Block } from "payload";
import { linkField } from "../fields";

/**
 * The Donate opener on cobalt: breadcrumb, pitch and the trust line.
 * The "give" content of DonatePageContent in src/v01/content/donate.types.ts, rendered by src/v01/sections/donate/GiveHero.
 * The Donorbox form, its campaign and the fallback link's address are code, from src/v01/content/donate.ts.
 */
export const DonateGive: Block = {
  slug: "donateGive",
  interfaceName: "DonateGiveBlock",
  fields: [
    { name: "breadcrumbAriaLabel", type: "text", required: true },
    linkField("breadcrumbHome"),
    { name: "breadcrumbCurrent", type: "text", required: true },
    { name: "headlineFirst", type: "text", required: true },
    { name: "headlineAccent", type: "text", required: true, admin: { description: "The second line, set in the accent colour." } },
    { name: "tagline", type: "text", required: true },
    {
      name: "body",
      type: "array",
      required: true,
      minRows: 1,
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "trust", type: "textarea", required: true },
    linkField("otherWays"),
    { name: "fallbackLabel", type: "text", required: true, admin: { description: "The link to Donorbox's own page. Its address is code." } },
    { name: "donorboxAriaLabel", type: "text", required: true },
  ],
};
