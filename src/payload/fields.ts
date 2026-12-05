import type { Block, Field } from "payload";
import { adminOnlyField } from "./access";
import { SITES, defaultSite, type Site } from "./sites";

/**
 * A link, the CMS side of LinkRef in src/v01/content/types.ts.
 * Pass required: false for a link the item can go without.
 */
export const linkField = (name: string, { required = true, description }: { required?: boolean; description?: string } = {}): Field => ({
  name,
  type: "group",
  ...(description ? { admin: { description } } : {}),
  fields: [
    { name: "label", type: "text", required },
    { name: "href", type: "text", required },
  ],
});

/** Which site a document belongs to. Both sites share one CMS. */
export const siteField = (description = "The site this is published on."): Field => ({
  name: "site",
  type: "select",
  required: true,
  defaultValue: ({ user }: { user?: { sites?: Site[] | null } | null }) => defaultSite(user),
  options: SITES,
  // An editor can't move a document to a site they don't hold; writeOwnSite only checks the document as it was.
  access: { update: adminOnlyField },
  admin: { position: "sidebar", description },
});

/** A stable, URL-safe key, unique within its site. */
export const slugField = (description?: string): Field => ({
  name: "slug",
  type: "text",
  required: true,
  index: true,
  admin: { position: "sidebar", description },
});

/**
 * Text fields that hold code or data rather than copy (ids, times, crop positions,
 * file paths), so one value serves English and Spanish. Every other text field is copy.
 */
const SHARED_TEXT = new Set(["slug", "eventId", "startsAt", "timeZone", "hideAfter", "anchor", "source", "src", "hidden", "pageHidden", "navCurrent"]);

/**
 * Marks every copy field localized, so each page, block, global and collection item
 * holds English and Spanish side by side. Photos, choices and dates stay shared.
 */
export function localizeCopy(fields: Field[]): Field[] {
  return fields.map((field): Field => {
    switch (field.type) {
      case "text":
      case "textarea":
      case "richText":
        return SHARED_TEXT.has(field.name) || field.name.endsWith("Position") ? field : { ...field, localized: true };
      case "group":
      case "array":
      case "row":
      case "collapsible":
        return { ...field, fields: localizeCopy(field.fields) } as Field;
      case "tabs":
        return { ...field, tabs: field.tabs.map((tab) => ({ ...tab, fields: localizeCopy(tab.fields) })) };
      case "blocks":
        return { ...field, blocks: (field.blocks ?? []).map(localizeBlock) };
      default:
        return field;
    }
  });
}

export const localizeBlock = (block: Block): Block => ({ ...block, fields: localizeCopy(block.fields) });

/** The section's id on the page, for #links. Every block takes one. */
export const anchorField: Field = {
  name: "anchor",
  type: "text",
  admin: { description: "The section's id for links like /en#events. Leave empty for the usual one." },
};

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
export const SURFACES = ["paper", "paper-warm", "ink", "navy", "cobalt", "dark-cobalt", "lemon", "forest", "crimson", "peach"] as const;

/**
 * A surface picker. Pass options to limit it to the surfaces a section was designed for, and
 * required: false with a defaultValue for a section that has always had one fixed surface.
 */
export const surfaceField = (
  name = "surface",
  {
    required = true,
    options = SURFACES,
    defaultValue,
    description,
  }: { required?: boolean; options?: readonly (typeof SURFACES)[number][]; defaultValue?: string; description?: string } = {},
): Field => ({
  name,
  type: "select",
  required,
  options: [...options],
  ...(defaultValue ? { defaultValue } : {}),
  ...(description ? { admin: { description } } : {}),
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

/** A hand-picked list of events, in order. Empty means every published event on this site, soonest first. */
export const eventsField = (description: string): Field => ({
  name: "events",
  type: "relationship",
  relationTo: "events",
  hasMany: true,
  admin: { description },
});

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
    {
      name: "options",
      type: "array",
      required: true,
      minRows: 1,      fields: [{ name: "option", type: "text", required: true }],
    },
  ],
});