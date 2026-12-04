import type { Block } from "payload";
import { imageFields } from "../fields";

/** A full-width still that opens the film on YouTube: the "video" content of DonatePageContent, rendered by src/v01/sections/donate/FilmLink. */
export const DonateFilm: Block = {
  slug: "donateFilm",
  interfaceName: "DonateFilmBlock",
  fields: [
    { name: "href", type: "text", required: true },
    { name: "ariaLabel", type: "text", required: true },
    ...imageFields("image"),
    {
      name: "headline",
      type: "array",
      required: true,
      minRows: 1,
      fields: [{ name: "line", type: "text", required: true }],
    },
    { name: "label", type: "text", required: true },
  ],
};
