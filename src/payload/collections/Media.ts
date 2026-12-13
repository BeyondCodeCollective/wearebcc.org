import type { CollectionAfterReadHook, CollectionConfig } from "payload";
import { adminOnly, readPublishedOrSignedIn, adminOnlyField, createOwnBrand, writeOwnBrand } from "../access";
import { SITES, defaultSite, type Site } from "../sites";

/**
 * A file that was never published has no address on the public site. Signed-in editors and the
 * preview (the Local API call passes context.preview) still get it, so a draft can be reviewed.
 */
const hideDraftUrl: CollectionAfterReadHook = ({ doc, req }) => {
  if (doc?._status !== "draft" || req.user || req.context?.preview) return doc;
  return { ...doc, url: null, thumbnailURL: null, sizes: undefined };
};

/**
 * Photos. Stored in the CMS Blob store when PAYLOAD_READ_WRITE_TOKEN is set, on local disk otherwise.
 * A new upload is a draft until someone publishes it; the public site shows published files only.
 */
export const Media: CollectionConfig = {
  slug: "media",
  access: { read: readPublishedOrSignedIn, create: createOwnBrand, update: writeOwnBrand, delete: adminOnly },
  versions: { drafts: true },
  hooks: { afterRead: [hideDraftUrl] },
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
      // The Vercel Blob adapter adds this column only while PAYLOAD_READ_WRITE_TOKEN is set. Declared here so
      // the schema is the same with or without the token, and migrations generated locally never drop it.
      // Same shape as the adapter's own field, which replaces this one when the adapter is on.
      name: "_objectKey",
      type: "text",
      admin: {
        disableBulkEdit: true,
        disableGroupBy: true,
        disableListColumn: true,
        disableListFilter: true,
        hidden: true,
        readOnly: true,
      },
    },
    {
      name: "alt",
      type: "text",
      admin: { description: "Leave empty only for a decorative image." },
    },
  ],
};
