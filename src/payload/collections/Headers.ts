import type { CollectionConfig } from "payload";
import { readPublishedOrOwnSite, readVersionsOwnSite, createOwnSite, writeOwnSite } from "../access";
import { linkField, localizeCopy, siteField } from "../fields";
import { revalidateHooks } from "../sites";

/**
 * The header on every v0.1 page: the CMS side of HeaderContent, one document per site. What depends on
 * the page (the current nav item, where the logo and language switch go) is set in code.
 */
export const Headers: CollectionConfig = {
  slug: "headers",
  admin: { useAsTitle: "site", defaultColumns: ["site", "updatedAt"] },
  indexes: [{ fields: ["site"], unique: true }],
  access: { read: readPublishedOrOwnSite, readVersions: readVersionsOwnSite, create: createOwnSite, update: writeOwnSite, delete: writeOwnSite },
  versions: { drafts: true },
  hooks: revalidateHooks(),
  fields: localizeCopy([
    siteField("The site this header belongs to. There is one per site."),
    { name: "strip", type: "array", admin: { description: "Retired: the tagline bar was removed from the site. Not shown anywhere." }, fields: [{ name: "text", type: "text", required: true }] },
    { name: "logo", type: "upload", relationTo: "media", required: true },
    { name: "homeLabel", type: "text", required: true, admin: { description: "What a screen reader says for the logo link." } },
    { name: "navLabel", type: "text", required: true },
    { name: "menuLabel", type: "text", required: true },
    {
      name: "nav",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text", required: true },
        {
          name: "children",
          type: "array",
          admin: { description: "The items in this menu. Leave empty for a plain link." },
          fields: [
            { name: "title", type: "text", required: true },
            { name: "description", type: "text", required: true },
            { name: "href", type: "text", required: true },
          ],
        },
      ],
    },
    linkField("cta"),
    linkField("donate"),
    { name: "campaign", type: "text", required: true, admin: { description: "The line beside Donate in the yellow bar." } },
    { name: "languagesLabel", type: "text", required: true },
    { name: "quickLinks", type: "array", admin: { description: "Shown first in the open phone menu." }, fields: [
          { name: "label", type: "text", required: true },
          { name: "href", type: "text", required: true },
        ] },
  ]),
};
