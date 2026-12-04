import type { Block } from "payload";
import { eventsField } from "../fields";

/**
 * The Events page opener: breadcrumb, headline, help lines and the flyer board.
 * EventsHeroContent in src/v01/content/events.types.ts, rendered by src/v01/sections/events/Hero.
 * Each flyer's tone, tilt and text are on its event, under "On the Events page".
 */
export const EventsHero: Block = {
  slug: "eventsHero",
  interfaceName: "EventsHeroBlock",
  fields: [
    { name: "breadcrumbLabel", type: "text", required: true },
    {
      name: "breadcrumb",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "Leave the last item's link empty: it is this page." },
      fields: [
        { name: "label", type: "text", required: true },
        { name: "href", type: "text" },
      ],
    },
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "text", required: true },
    { name: "note", type: "text", required: true },
    { name: "boardLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the flyer board." } },
    eventsField("The events on the board, in this order. Leave empty for every event on this site, soonest first. The board shows the next three; past events and hidden flyers leave it."),
  ],
};
