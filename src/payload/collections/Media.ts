import type { CollectionConfig } from "payload";
import { adminOnly, adminOnlyField, createOwnBrand, writeOwnBrand } from "../access";
import { SITES, defaultSite, type Site } from "../sites";

/** Photos. Stored in the CMS Blob store when PAYLOAD_READ_WRITE_TOKEN is set, on local disk otherwise. */
export const Media: CollectionConfig = {
  slug: "media",
  access: { read: () => true, create: createOwnBrand, update: writeOwnBrand, delete: adminOnly },
  upload: { mimeTypes: ["image/*"] },
  admin: { defaultColumns: ["filename", "alt", "brand"] },
  fields: [
    {
      name: "brand",
      type: "select",
      required: true,
      defaultValue: ({ user }: { user?: { sites?: Site[] | null } | null }) => defaultSite(user),
      options: [...SITES, { label: "Both", value: "shared" }],
      // An editor can't hand a file to a site they don't hold; writeOwnBrand only checks the file as it was.
      access: { update: adminOnlyField },
      admin: { position: "sidebar", description: "Whose photo or logo this is. Shared files can go on either site." },
    },
    {
      name: "source",
      type: "text",
      index: true,
      admin: { readOnly: true, description: "The repo file a seeded upload came from." },
    },
    {
      name: "alt",
      type: "text",
      admin: { description: "Leave empty only for a decorative image." },
    },
  ],
};
