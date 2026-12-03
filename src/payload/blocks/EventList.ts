import type { Block } from "payload";
import { linkField } from "../fields";

/**
 * Upcoming events with filter chips: EventsContent, rendered by src/v01/sections/Events.
 * The events themselves live in the Events collection. The chips match on tags,
 * so their ids are code and stay in src/v01/content/home.ts.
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
      type: "relationship",
      relationTo: "events",
      hasMany: true,
      admin: {
        description: "The events to show, in this order. Leave empty to show every event on this site, soonest first. Past events hide themselves.",
      },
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
