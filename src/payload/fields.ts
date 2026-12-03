import type { Field } from "payload";

/** A link, the CMS side of LinkRef in src/v01/content/types.ts. */
export const linkField = (name: string): Field => ({
  name,
  type: "group",
  fields: [
    { name: "label", type: "text", required: true },
    { name: "href", type: "text", required: true },
  ],
});

/**
 * A photo, the CMS side of ImageRef. The file and its alt text live on the Media
 * document; the crop's focal point belongs to where the photo is used.
 */
export const imageFields = (name: string): Field[] => [
  { name, type: "upload", relationTo: "media" },
  {
    name: `${name}Position`,
    type: "text",
    admin: { description: "CSS object-position, for example center 40%." },
  },
];

/** The v0.1 surface colours, the CMS side of Surface. */
export const surfaceField = (name = "surface"): Field => ({
  name,
  type: "select",
  required: true,
  options: ["paper", "paper-warm", "ink", "navy", "cobalt", "lemon", "forest", "crimson", "peach"],
});

/** When a timed item shows and hides: the CMS side of Timed. */
export const timedFields: Field[] = [
  {
    name: "startsAt",
    type: "text",
    required: true,
    admin: { description: "ISO 8601 with offset, for example 2026-12-14T12:00:00-05:00. The item hides once it starts." },
  },
  { name: "timeZone", type: "text", required: true, defaultValue: "America/New_York" },
  { name: "timeTbd", type: "checkbox", admin: { description: "Only the day is known: stays up until that day ends." } },
  { name: "hideAfter", type: "text", admin: { description: "Overrides the hide time, ISO 8601." } },
];

/** A label and placeholder pair for one form field. */
export const inputField = (name: string): Field => ({
  name,
  type: "group",
  fields: [
    { name: "label", type: "text", required: true },
    { name: "placeholder", type: "text", required: true },
  ],
});

/** A label and a list of options for one select. */
export const optionsField = (name: string): Field => ({
  name,
  type: "group",
  fields: [
    { name: "label", type: "text", required: true },
    { name: "options", type: "array", required: true, minRows: 1, fields: [{ name: "option", type: "text", required: true }] },
  ],
});
