import type { Block } from "payload";

/**
 * Past highlights as dated rows, each linking to its recording or story.
 * ArchiveContent in src/v01/content/events.types.ts, rendered by src/v01/sections/events/Archive.
 * Each row's link is its event's recap.
 */
export const EventArchive: Block = {
  slug: "eventArchive",
  interfaceName: "EventArchiveBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "note", type: "text", admin: { description: "Says plainly that these sessions are over. Leave empty to show none." } },
    { name: "status", type: "text", admin: { description: "The label each row wears, for example Past event. Leave empty to show none." } },
    {
      name: "events",
      type: "relationship",
      relationTo: "events",
      hasMany: true,
      required: true,
      minRows: 1,
      admin: { description: "The past events to show, in this order. Each needs a recap link." },
    },
  ],
};
