import type { Block } from "payload";

const HEX = /^#[0-9a-f]{6}$/i;

/**
 * A thin striped band between sections, in repeating colour stripes. Decorative, so screen readers skip it.
 * GFX1000's threadband block, from the BGC identity. Rendered by src/v01/sections/generic/ThreadBand.
 */
export const ThreadBand: Block = {
  slug: "threadBand",
  interfaceName: "ThreadBandBlock",
  fields: [
    {
      name: "colors",
      type: "array",
      required: true,
      minRows: 2,
      maxRows: 6,
      defaultValue: [{ color: "#FF9200" }, { color: "#FFEF00" }],
      fields: [
        {
          name: "color",
          type: "text",
          required: true,
          validate: (value: unknown) => (typeof value === "string" && HEX.test(value)) || "Use a hex colour like #FF9200.",
        },
      ],
    },
  ],
};
