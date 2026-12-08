import type { CollectionConfig } from "payload";
import { readPublishedOrOwnSite, readVersionsOwnSite, createOwnSite, writeOwnSite } from "../access";
import { linkField, localizeCopy, siteField } from "../fields";
import { revalidateHooks } from "../sites";

/** The footer on every v0.1 page: the CMS side of FooterContent, one document per site. */
export const Footers: CollectionConfig = {
  slug: "footers",
  admin: { useAsTitle: "site", defaultColumns: ["site", "updatedAt"] },
  indexes: [{ fields: ["site"], unique: true }],
  access: { read: readPublishedOrOwnSite, readVersions: readVersionsOwnSite, create: createOwnSite, update: writeOwnSite, delete: writeOwnSite },
  versions: { drafts: true },
  hooks: revalidateHooks(),
  fields: localizeCopy([
    siteField("The site this footer belongs to. There is one per site."),
    { name: "logo", type: "upload", relationTo: "media", required: true, admin: { description: "Its alt text comes from the Media item." } },
    { name: "tagline", type: "text", required: true },
    { name: "navLabel", type: "text", required: true },
    {
      name: "columns",
      type: "array",
      fields: [
        { name: "title", type: "text", required: true },
        {
          name: "links",
          type: "array",
          fields: [
            { name: "label", type: "text", required: true },
            { name: "href", type: "text", required: true },
            { name: "external", type: "checkbox", admin: { description: "Leaves the site." } },
          ],
        },
      ],
    },
    {
      name: "contact",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        linkField("phone"),
        linkField("email"),
        { name: "address", type: "array", fields: [{ name: "line", type: "text", required: true }] },
      ],
    },
    { name: "legal", type: "array", fields: [{ name: "line", type: "text", required: true }] },
  ]),
};
