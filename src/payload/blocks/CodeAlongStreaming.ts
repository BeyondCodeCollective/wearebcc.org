import type { Block } from "payload";
import { imageFields, linkField } from "../fields";

/** The now-streaming episode card: NowStreamingContent, rendered by src/v01/sections/codeAlong/NowStreaming. */
export const CodeAlongStreaming: Block = {
  slug: "codeAlongStreaming",
  interfaceName: "CodeAlongStreamingBlock",
  fields: [
    { name: "badge", type: "text", required: true },
    { name: "headline", type: "text", required: true },
    { name: "playLabel", type: "text", required: true },
    { name: "playHref", type: "text", required: true },
    ...imageFields("image"),
    linkField("cta"),
  ],
};