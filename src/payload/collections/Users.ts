import type { CollectionConfig } from "payload";
import { adminOnly, adminOnlyField, adminOrSelf } from "../access";
import { SITES } from "../sites";

/**
 * Editors who can sign in to /cms. An admin manages everything. An editor works on the sites
 * listed on their account and can change their own name and password, but not their role or sites.
 * The first account created (on an empty database) is always an admin.
 */
export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: { useAsTitle: "email", defaultColumns: ["email", "role", "sites"] },
  access: {
    admin: ({ req }) => Boolean(req.user),
    read: adminOrSelf,
    create: adminOnly,
    update: adminOrSelf,
    delete: adminOnly,
  },
  hooks: {
    beforeValidate: [
      async ({ data, operation, req }) => {
        if (operation !== "create" || !data) return data;
        const { totalDocs } = await req.payload.count({ collection: "users", req });
        return totalDocs === 0 ? { ...data, role: "admin" } : data;
      },
    ],
  },
  fields: [
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
      access: { create: adminOnlyField, update: adminOnlyField },
      admin: { position: "sidebar", description: "Admins manage users, the header, the footer and every site. Editors work on their sites only." },
    },
    {
      name: "sites",
      type: "select",
      hasMany: true,
      options: SITES,
      access: { create: adminOnlyField, update: adminOnlyField },
      admin: { position: "sidebar", description: "The sites an editor can work on. Admins can work on every site." },
    },
  ],
};
