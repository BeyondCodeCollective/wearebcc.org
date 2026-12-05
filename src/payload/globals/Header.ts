import type { GlobalConfig } from "payload";
import { adminOnly, readPublishedOrSignedIn } from "../access";
import { linkField, localizeCopy } from "../fields";
import { revalidateAll } from "../sites";

/**
 * The header on every v0.1 page: the CMS side of HeaderContent. What depends on
 * the page (the current nav item, where the logo and language switch go) is set in code.
 */
export const Header: GlobalConfig = {
  slug: "header",
  access: { read: readPublishedOrSignedIn, readVersions: adminOnly, update: adminOnly },
  versions: { drafts: true },
  hooks: { afterChange: [async () => revalidateAll()] },
  fields: localizeCopy([
    { name: "strip", type: "array", admin: { description: "The lines in the top strip." }, fields: [{ name: "text", type: "text", required: true }] },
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
