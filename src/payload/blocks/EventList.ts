import type { Block } from "payload";
import { imageFields, linkField, timedFields } from "../fields";

const TAGS = ["virtual", "in-person", "linkedin-live", "open", "invite-only"];

/**
 * Upcoming events with filter chips: EventsContent, rendered by src/v01/sections/Events.
 * The chips match on tags, so their ids are code and stay in src/v01/content/home.ts.
 */
export const EventList: Block = {
  slug: "eventList",
  interfaceName: "EventListBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "note", type: "text", required: true },
    { name: "filterLabel", type: "text", required: true },
    {
      name: "events",
      type: "array",
      fields: [
        { name: "eventId", type: "text", required: true, admin: { description: "Stable id, for example older-adult-ai-lab-2026-12-02." } },
        { name: "title", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        ...timedFields,
        { name: "tags", type: "select", hasMany: true, options: TAGS },
        { name: "meta", type: "array", fields: [{ name: "text", type: "text", required: true }] },
        {
          name: "facts",
          type: "array",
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
        linkField("signup"),
        { name: "hidden", type: "text", admin: { description: "Fill in to keep the event off the page, and say why." } },
      ],
    },
    {
      name: "empty",
      type: "group",
      fields: [
        { name: "text", type: "text", required: true },
        { name: "reset", type: "text", required: true },
      ],
    },
    linkField("calendar"),
  ],
};
