import type { CollectionConfig } from "payload";
import { readPublishedOrOwnSite, readVersionsOwnSite, createOwnSite, writeOwnSite } from "../access";
import { imageFields, linkField, localizeCopy, siteField, slugField } from "../fields";
import { revalidateHooks } from "../sites";

/** One program: the CMS side of Program in src/v01/content/types.ts, plus its line in the Programs menu. */
export const Programs: CollectionConfig = {
  slug: "programs",
  admin: { useAsTitle: "title", defaultColumns: ["title", "site", "slug"] },
  access: { read: readPublishedOrOwnSite, readVersions: readVersionsOwnSite, create: createOwnSite, update: writeOwnSite, delete: writeOwnSite },
  indexes: [{ fields: ["site", "slug"], unique: true }],
  versions: { drafts: true },
  hooks: revalidateHooks(),
  fields: [
    ...localizeCopy([
    siteField(),
    slugField("For example beyond-ready."),
    { name: "title", type: "text", required: true },
    { name: "navDescription", type: "text", admin: { description: "The line under its name in the Programs menu." } },
    { name: "description", type: "textarea", required: true },
    {
      name: "tags",
      type: "array",
      fields: [
        { name: "label", type: "text", required: true },
        { name: "hideAfter", type: "text", admin: { description: "ISO 8601. The tag hides after this, for example [Starts Jan]." } },
      ],
    },
    linkField("cta"),
    ...imageFields("image"),
    ]),
    // Shared across languages: the program finder filters on these.
    { name: "city", type: "text", admin: { description: "The city the program runs in, for example Atlanta. Leave empty for a program offered everywhere or online." } },
    {
      name: "ageGroup",
      type: "select",
      options: [
        { label: "Inspire (ages 7-13)", value: "inspire" },
        { label: "Educate (ages 14-18)", value: "educate" },
        { label: "Launch (ages 18+)", value: "launch" },
      ],
      admin: { description: "Which age group the program serves, for the program finder." },
    },
  ],
};
