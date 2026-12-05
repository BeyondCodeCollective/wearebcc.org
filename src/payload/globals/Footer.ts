import type { GlobalConfig } from "payload";
import { adminOnly, readPublishedOrSignedIn } from "../access";
import { linkField, localizeCopy } from "../fields";
import { revalidateAll } from "../sites";

/** The footer on every v0.1 page: the CMS side of FooterContent. */
export const Footer: GlobalConfig = {
  slug: "footer",
  access: { read: readPublishedOrSignedIn, readVersions: adminOnly, update: adminOnly },
  versions: { drafts: true },
  hooks: { afterChange: [async () => revalidateAll()] },
  fields: localizeCopy([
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
