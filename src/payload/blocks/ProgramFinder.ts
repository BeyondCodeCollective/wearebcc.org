import type { Block } from "payload";
import { linkField } from "../fields";

/**
 * A finder over this site's published Programs: filter by city and age group, then list the matches.
 * It reads the Programs collection of the page's own site, so a bcc program never shows on bgc.
 * A program with no city is offered everywhere (online, or open to every city).
 * Rendered by src/v01/sections/generic/ProgramFinder.
 */
export const ProgramFinder: Block = {
  slug: "programFinder",
  interfaceName: "ProgramFinderBlock",
  labels: { singular: "Program finder", plural: "Program finders" },
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "textarea" },
    { name: "locationLabel", type: "text", required: true, defaultValue: "Location" },
    { name: "allCitiesLabel", type: "text", required: true, defaultValue: "Select a city" },
    { name: "ageLabel", type: "text", required: true, defaultValue: "Age group" },
    { name: "allAgesLabel", type: "text", required: true, defaultValue: "Select an age group" },
    { name: "resultsLabel", type: "text", required: true, defaultValue: "programs", admin: { description: 'Said before the count, for example "Programs: 3".' } },
    { name: "clearLabel", type: "text", required: true, defaultValue: "Clear filters" },
    { name: "emptyTitle", type: "text", required: true, defaultValue: "No programs match yet" },
    { name: "emptyBody", type: "textarea", required: true, defaultValue: "Try another city or age group, or clear the filters to see every program." },
    linkField("emptyCta", { required: false, description: "Optional button under the empty state." }),
    {
      name: "ageGroups",
      type: "array",
      required: true,
      minRows: 1,
      maxRows: 3,
      admin: { description: "The age group choices, in order. Each program picks one of these." },
      fields: [
        { name: "key", type: "select", required: true, options: [{ label: "Inspire", value: "inspire" }, { label: "Educate", value: "educate" }, { label: "Launch", value: "launch" }] },
        { name: "label", type: "text", required: true },
      ],
    },
  ],
};

/** A picture of the map with a pin per city. No third-party map: the picture and the pins are the site's own. */
export const CityMap: Block = {
  slug: "cityMap",
  interfaceName: "CityMapBlock",
  labels: { singular: "City map", plural: "City maps" },
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "textarea" },
    { name: "image", type: "upload", relationTo: "media", required: true },
    {
      name: "cities",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "description", type: "textarea", required: true },
        { name: "x", type: "number", required: true, min: 0, max: 100, admin: { description: "Pin position from the left of the picture, 0 to 100." } },
        { name: "y", type: "number", required: true, min: 0, max: 100, admin: { description: "Pin position from the top of the picture, 0 to 100." } },
      ],
    },
  ],
};
