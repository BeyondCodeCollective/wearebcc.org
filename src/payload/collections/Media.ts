import type { CollectionConfig } from "payload";

/** Photos. Stored in the CMS Blob store when PAYLOAD_BLOB_READ_WRITE_TOKEN is set, on local disk otherwise. */
export const Media: CollectionConfig = {
  slug: "media",
  access: { read: () => true },
  upload: { mimeTypes: ["image/*"] },
  fields: [
    {
      name: "alt",
      type: "text",
      admin: { description: "Leave empty only for a decorative image." },
    },
  ],
};
