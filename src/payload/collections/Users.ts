import type { CollectionConfig } from "payload";

/** Editors who can sign in to /cms. */
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email" },
  fields: [],
};
