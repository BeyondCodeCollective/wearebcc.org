import type { Block, Field } from "payload";
import { imageFields, linkField } from "../fields";

/**
 * The Beyond the Game page as blocks, in page order: btgHero, btgGlance, btgStages, btgPath,
 * btgStory, btgTeam, btgFaq, btgApply. Their content types are in
 * src/v01/content/beyondTheGame.types.ts, rendered by src/v01/sections/beyondTheGame.
 */

/** One row per line of a headline. */
const linesField = (name: string, description = "One row per line."): Field => ({
  name,
  type: "array",
  required: true,
  minRows: 1,
  admin: { description },
  fields: [{ name: "line", type: "text", required: true }],
});

export const BtgHero: Block = {
  slug: "btgHero",
  interfaceName: "BtgHeroBlock",
  fields: [
    {
      name: "breadcrumb",
      type: "array",
      required: true,
      minRows: 1,
      admin: { description: "The links before the current page." },
      fields: [{ name: "label", type: "text", required: true }, { name: "href", type: "text", required: true }],
    },
    { name: "current", type: "text", required: true, admin: { description: "The last breadcrumb item: this page." } },
    { name: "badge", type: "text", required: true },
    linesField("headline", "One row per line of the white part of the headline."),
    { name: "accent", type: "text", required: true, admin: { description: "The lemon part of the headline." } },
    { name: "ledeStrong", type: "text", required: true },
    { name: "ledeRest", type: "text", required: true },
    linkField("primary"),
    linkField("secondary"),
    { name: "thenCaption", type: "text", required: true },
    ...imageFields("thenImage"),
    { name: "nextCaption", type: "text", required: true },
    { name: "nextAccent", type: "text", required: true },
    ...imageFields("nextImage"),
  ],
};

export const BtgGlance: Block = {
  slug: "btgGlance",
  interfaceName: "BtgGlanceBlock",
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
        {
          name: "startsAt",
          type: "text",
          admin: { description: "Leave empty for an item that always shows. Otherwise ISO 8601 with offset: the item hides once it starts." },
        },
        { name: "timeZone", type: "text", defaultValue: "America/New_York" },
        { name: "timeTbd", type: "checkbox", admin: { description: "Only the day is known: stays up until that day ends." } },
        { name: "hideAfter", type: "text", admin: { description: "Overrides the hide time, ISO 8601." } },
      ],
    },
  ],
};

export const BtgStages: Block = {
  slug: "btgStages",
  interfaceName: "BtgStagesBlock",
  fields: [
    linesField("headline"),
    { name: "intro", type: "text", required: true },
    { name: "groupLabel", type: "text", required: true, admin: { description: "Read out by screen readers for the stage buttons." } },
    { name: "startLabel", type: "text", required: true },
    linkField("cta"),
    {
      name: "stages",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "head", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "start", type: "text", required: true },
      ],
    },
  ],
};

export const BtgPath: Block = {
  slug: "btgPath",
  interfaceName: "BtgPathBlock",
  fields: [
    linesField("headline"),
    { name: "intro", type: "text", required: true },
    { name: "diagramLabel", type: "text", required: true, admin: { description: "Spoken description of the wavy path diagram." } },
    {
      name: "steps",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "kicker", type: "text", required: true },
        { name: "title", type: "text", required: true },
        { name: "body", type: "textarea", required: true },
        { name: "upcoming", type: "checkbox", admin: { description: "A step that has not opened yet shows dimmed." } },
      ],
    },
  ],
};

export const BtgStory: Block = {
  slug: "btgStory",
  interfaceName: "BtgStoryBlock",
  fields: [
    { name: "groupLabel", type: "text", required: true },
    { name: "thenLabel", type: "text", required: true },
    { name: "nowLabel", type: "text", required: true },
    {
      name: "learners",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "label", type: "text", required: true },
        { name: "then", type: "text", required: true },
        { name: "now", type: "text", required: true },
        ...imageFields("image"),
        { name: "quote", type: "text" },
        { name: "name", type: "text", required: true },
        { name: "text", type: "textarea", required: true },
        linkField("link"),
      ],
    },
  ],
};

export const BtgTeam: Block = {
  slug: "btgTeam",
  interfaceName: "BtgTeamBlock",
  fields: [
    linesField("headline"),
    { name: "intro", type: "text", required: true },
    {
      name: "people",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", required: true },
        { name: "bio", type: "textarea", required: true },
        ...imageFields("image"),
      ],
    },
  ],
};

export const BtgFaq: Block = {
  slug: "btgFaq",
  interfaceName: "BtgFaqBlock",
  fields: [
    { name: "headline", type: "text", required: true },
    {
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "question", type: "text", required: true },
        { name: "answer", type: "textarea", admin: { description: "A question with no answer shows as a plain row that does not open." } },
        { name: "open", type: "checkbox", admin: { description: "Opens with the page." } },
      ],
    },
  ],
};

export const BtgApply: Block = {
  slug: "btgApply",
  interfaceName: "BtgApplyBlock",
  fields: [
    linesField("headline"),
    { name: "body", type: "textarea", required: true },
    {
      name: "aside",
      type: "group",
      fields: [
        { name: "title", type: "text", required: true },
        { name: "meta", type: "text", required: true },
        linkField("cta"),
        { name: "ctaExternal", type: "checkbox" },
      ],
    },
    {
      name: "sponsor",
      type: "group",
      fields: [
        { name: "strong", type: "text", required: true },
        { name: "rest", type: "text", required: true },
        linkField("link"),
      ],
    },
  ],
};

export const BTG_BLOCKS: Block[] = [BtgHero, BtgGlance, BtgStages, BtgPath, BtgStory, BtgTeam, BtgFaq, BtgApply];
