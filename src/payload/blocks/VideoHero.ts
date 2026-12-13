import type { Block } from "payload";
import { imageFields, linkField, surfaceField } from "../fields";

/**
 * A page opener with a muted looping video behind the headline and a still poster. The poster alone shows
 * for visitors who ask for reduced motion or Data Saver. Rendered by src/v01/sections/generic/VideoHero.
 * Media takes images only, so the video is a web address (an MP4 on a CDN) and the poster is an upload.
 */
export const VideoHero: Block = {
  slug: "videoHero",
  interfaceName: "VideoHeroBlock",
  labels: { singular: "Video hero", plural: "Video heroes" },
  fields: [
    { name: "headline", type: "text", required: true },
    { name: "body", type: "textarea", required: true },
    linkField("cta"),
    { name: "videoUrl", type: "text", required: true, admin: { description: "Address of a short, silent MP4 that loops. Keep it small: it is skipped on Data Saver." } },
    ...imageFields("poster"),
    surfaceField("surface", { required: false, defaultValue: "ink" }),
  ],
};
