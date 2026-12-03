import type { Block } from "payload";
import { linkField } from "../fields";

/** The Sign up page's two closing tiles: SignupPageContent["tiles"], rendered by src/v01/sections/signup/Tiles. */
export const SignupTiles: Block = {
  slug: "signupTiles",
  interfaceName: "SignupTilesBlock",
  fields: [
    {
      name: "tiles",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        {
          name: "lines",
          type: "array",
          required: true,
          minRows: 1,
          admin: { description: "The headline, one row per line." },
          fields: [{ name: "line", type: "text", required: true }],
        },
        linkField("link"),
        { name: "surface", type: "select", required: true, options: ["cobalt", "forest"] },
      ],
    },
  ],
};
