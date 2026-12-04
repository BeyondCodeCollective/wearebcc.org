import type { Block } from "payload";
import { eventsField, imageFields } from "../fields";

/**
 * The Events page's full list of upcoming sessions, with filter chips.
 * EventListContent in src/v01/content/events.types.ts, rendered by src/v01/sections/events/EventList.
 * The chips match on tags, so their ids are code and stay in src/v01/content/home.ts.
 */
export const SessionList: Block = {
  slug: "sessionList",
  interfaceName: "SessionListBlock",
  fields: [
    { name: "filterLabel", type: "text", required: true },
    eventsField("The events to list, in this order. Leave empty for every event on this site, soonest first. Past events hide themselves."),
    {
      name: "empty",
      type: "group",
      fields: [
        { name: "text", type: "text", required: true },
        { name: "reset", type: "text", required: true },
      ],
    },
    ...imageFields("sticker"),
  ],
};
