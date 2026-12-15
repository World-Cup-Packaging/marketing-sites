import type { CollectionConfig } from "payload";
import { isSuperAdmin, loggedIn } from "../access";

/**
 * People who can sign in to the editor. Super admins see every website.
 * Everyone else sees only the websites listed under "Websites" on their account
 * (that list is added by the multi-tenant plugin).
 */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Person", plural: "People" },
  auth: true,
  admin: { useAsTitle: "email", group: "Settings", defaultColumns: ["name", "email", "roles"] },
  access: {
    read: loggedIn,
    create: ({ req }) => isSuperAdmin(req.user),
    // People can change their own name and password; only a super admin can change others.
    update: ({ req, id }) => isSuperAdmin(req.user) || (req.user != null && req.user.id === id),
    delete: ({ req }) => isSuperAdmin(req.user),
    admin: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: "name", type: "text" },
    {
      name: "roles",
      type: "select",
      hasMany: true,
      defaultValue: ["editor"],
      options: [
        { label: "Super admin (every website, can add people)", value: "super-admin" },
        { label: "Editor (only their websites)", value: "editor" },
      ],
      access: { update: ({ req }) => isSuperAdmin(req.user) },
      admin: { position: "sidebar" },
    },
  ],
  hooks: {
    beforeChange: [
      // The very first account made on a new editor runs the platform.
      async ({ data, operation, req }) => {
        if (operation === "create") {
          const { totalDocs } = await req.payload.count({ collection: "users", req });
          if (totalDocs === 0) data.roles = ["super-admin"];
        }
        return data;
      },
    ],
  },
};
