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
