import type { Block } from "payload";

/** Key facts in a row, each able to hide once a date has passed: BeyondTheGameGlanceContent, rendered by src/v01/sections/beyondTheGame/Glance. */
export const GameGlance: Block = {
  slug: "gameGlance",
  interfaceName: "GameGlanceBlock",
  fields: [
    { name: "label", type: "text", required: true },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "value", type: "text", required: true },
        { name: "note", type: "text" },
        { name: "startsAt", type: "text", admin: { description: "Optional. ISO 8601 with offset: the fact hides once this has started." } },
        { name: "timeZone", type: "text", defaultValue: "America/New_York" },
        { name: "timeTbd", type: "checkbox", admin: { description: "Only the day is known: stays up until that day ends." } },
        { name: "hideAfter", type: "text", admin: { description: "Overrides the hide time, ISO 8601." } },
      ],
    },
  ],
};
