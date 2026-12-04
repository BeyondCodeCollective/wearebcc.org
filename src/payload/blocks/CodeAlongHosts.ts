import type { Block } from "payload";

/** The season's hosts and guests: HostsContent, rendered by src/v01/sections/codeAlong/Hosts. */
export const CodeAlongHosts: Block = {
  slug: "codeAlongHosts",
  interfaceName: "CodeAlongHostsBlock",
  fields: [
    { name: "badge", type: "text", required: true },
    { name: "headline", type: "text", required: true },
    { name: "lede", type: "text", required: true },
    {
      name: "hosts",
      type: "array",
      required: true,
      minRows: 1,
      fields: [
        { name: "name", type: "text", required: true },
        { name: "role", type: "text", required: true },
        { name: "image", type: "upload", relationTo: "media" },
      ],
    },
  ],
};