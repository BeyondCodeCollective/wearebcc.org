import type { CollectionConfig } from "payload";
import { readPublishedOrOwnSite, readVersionsOwnSite, createOwnSite, writeOwnSite } from "../access";
import { imageFields, linkField, localizeCopy, siteField, timedFields } from "../fields";
import { THIS_SITE, revalidate } from "../sites";

/** What the filter chips match on. The chips themselves are in src/v01/content/home.ts. */
export const EVENT_TAGS = ["virtual", "in-person", "linkedin-live", "open", "invite-only"];

/**
 * One session: the CMS side of HomeEvent (Home's event list) and SessionEvent (the Events page).
 * Home and Events read the same item, so the two pages can never disagree on a date or link.
 */
export const Events: CollectionConfig = {
  slug: "events",
  admin: { useAsTitle: "title", defaultColumns: ["title", "startsAt", "site", "eventId"] },
  defaultSort: "startsAt",
  access: { read: readPublishedOrOwnSite, readVersions: readVersionsOwnSite, create: createOwnSite, update: writeOwnSite, delete: writeOwnSite },
  indexes: [{ fields: ["site", "eventId"], unique: true }],
  versions: { drafts: true },
  hooks: {
    afterChange: [
      async ({ doc }) => {
        if (doc.site !== THIS_SITE || doc._status !== "published") return;
        await revalidate(["", "/events"]);
      },
    ],
  },
  fields: localizeCopy([
    siteField(),
    {
      name: "eventId",
      type: "text",
      required: true,
      index: true,
      admin: { position: "sidebar", description: "Stable id, for example older-adult-ai-lab-2026-12-02. Sign-up links use it." },
    },
    { name: "title", type: "text", required: true },
    { name: "description", type: "textarea", required: true },
    ...timedFields,
    { name: "tags", type: "select", hasMany: true, options: EVENT_TAGS },
    {
      name: "meta",
      type: "array",
      admin: { description: "The bracketed labels, for example [Virtual]. Shown only when there are no facts." },
      fields: [{ name: "text", type: "text", required: true }],
    },
    {
      name: "facts",
      type: "array",
      admin: { description: "Plain answers to when, where and who it is for." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "value", type: "text", required: true },
      ],
    },
    {
      name: "dateLabel",
      type: "group",
      admin: { description: "Replaces the weekday and date drawn from startsAt. Leave both empty to use the date." },
      fields: [
        { name: "eyebrow", type: "text" },
        { name: "value", type: "text" },
      ],
    },
    ...imageFields("image"),
    linkField("signup", { required: false, description: "Leave empty for a past event: its link is the recap." }),
    { name: "hidden", type: "text", admin: { description: "Fill in to keep the event off Home's list, and say why." } },
    {
      type: "collapsible",
      label: "On the Events page",
      admin: { initCollapsed: true },
      fields: [
        {
          name: "pageDescription",
          type: "textarea",
          admin: { description: "The Events page's description, when it differs from Home's." },
        },
        {
          name: "descriptionTail",
          type: "group",
          admin: { description: "Text after the description, with an underlined lead-in." },
          fields: [
            { name: "lead", type: "text" },
            { name: "rest", type: "text" },
          ],
        },
        {
          name: "flyer",
          type: "group",
          admin: { description: "The flyer pinned to the board." },
          fields: [
            { name: "tone", type: "select", options: ["green", "cobalt", "lemon", "crimson", "peach"] },
            { name: "tilt", type: "number", admin: { description: "Degrees, for example -1.5." } },
            { name: "text", type: "textarea" },
            { name: "hidden", type: "text", admin: { description: "Fill in to keep the flyer off the board, and say why." } },
          ],
        },
        {
          name: "pageHidden",
          type: "text",
          admin: { description: "Fill in to keep the event off the Events page's lists, and say why." },
        },
        linkField("recap", { required: false, description: "Where a past event's row links: the recording or the story." }),
      ],
    },
  ]),
};
