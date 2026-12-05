import type { CollectionConfig } from "payload";
import { readPublishedOrOwnSite, readVersionsOwnSite, createOwnSite, writeOwnSite } from "../access";
import { imageFields, localizeCopy, siteField, slugField } from "../fields";
import { previewUrl } from "../preview";
import { revalidateHooks } from "../sites";

/**
 * One post: the CMS side of NewsPost in src/lib/news.ts. A draft keeps the post off
 * every listing; publishing puts it on News.
 */
export const News: CollectionConfig = {
  slug: "news",
  labels: { singular: "Post", plural: "News" },
  admin: { useAsTitle: "title", defaultColumns: ["title", "date", "category", "site"], livePreview: { url: ({ data, locale }) => previewUrl("news", data, locale?.code) }, preview: (data, { locale }) => previewUrl("news", data, locale) },
  defaultSort: "-date",
  access: { read: readPublishedOrOwnSite, readVersions: readVersionsOwnSite, create: createOwnSite, update: writeOwnSite, delete: writeOwnSite },
  indexes: [{ fields: ["site", "slug"], unique: true }],
  versions: { drafts: { autosave: { interval: 375 } } },
  hooks: revalidateHooks((doc) => ["/news", `/news/${doc.slug}`]),
  fields: localizeCopy([
    siteField(),
    slugField("The path after /news/."),
    { name: "title", type: "text", required: true },
    { name: "date", type: "date", required: true, admin: { position: "sidebar", date: { pickerAppearance: "dayOnly" } } },
    { name: "category", type: "text", required: true },
    { name: "excerpt", type: "textarea", required: true },
    ...imageFields("image"),
    { name: "imageAlt", type: "text", admin: { description: "This post's alt text for the photo. Leave empty to use the photo's own." } },
    { name: "author", type: "text", admin: { description: "Leave empty for posts written as the organization." } },
    { name: "body", type: "richText", required: true },
    {
      name: "links",
      type: "array",
      admin: { description: "Shown under the story, in this order." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "description", type: "text" },
        { name: "href", type: "text", required: true },
      ],
    },
    {
      name: "video",
      type: "group",
      admin: { description: "A short film that plays in the card under the story." },
      fields: [
        { name: "src", type: "text", admin: { description: "The film's path, for example /videos/post.mp4." } },
        { name: "poster", type: "upload", relationTo: "media" },
        { name: "headline", type: "array", maxRows: 2, fields: [{ name: "line", type: "text", required: true }] },
        { name: "body", type: "textarea" },
        { name: "duration", type: "text", admin: { description: "Running time as shown, for example 0:47." } },
      ],
    },
  ]),
};
