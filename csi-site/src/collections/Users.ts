import type { CollectionConfig } from "payload";
import { adminField, adminOnly, isAdmin, loggedIn } from "@/access";
import { resetPasswordEmail, resetPasswordSubject, resetPasswordURL } from "@/lib/reset-password-email";
import { tpSignInEndpoints } from "@/lib/tp-signin";

/** The people who can sign in to the editor (<site>/admin). Site visitors never have accounts. */
export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: "Person", plural: "People" },
  admin: {
    useAsTitle: "email",
    group: "Settings",
    defaultColumns: ["name", "email", "role"],
    description: "People normally get in with their Transparency Plus sign-in, which adds them here by itself.",
  },
  auth: {
    // program keys: the Transparency Plus AI connection (sites.transparency.plus/mcp) uses one, kept only on our server
    useAPIKey: true,
    // locked for 10 minutes after 5 wrong passwords
    maxLoginAttempts: 5,
    lockTime: 10 * 60 * 1000,
    // the "Forgot password?" email, branded like our other emails (link works for 1 hour)
    forgotPassword: {
      expiration: 60 * 60 * 1000,
      generateEmailSubject: resetPasswordSubject,
      generateEmailHTML: ({ req, token, user } = {}) =>
        resetPasswordEmail({ url: resetPasswordURL(req, token || ""), name: user?.name, minutes: 60 }),
    },
  },
  access: {
    read: loggedIn,
    create: adminOnly,
    // people can change their own name and password; only an admin can change others
    update: ({ req, id }) => isAdmin(req.user) || (req.user != null && req.user.id === id),
    delete: adminOnly,
    unlock: adminOnly,
  },
  // "Sign in with Transparency Plus": /api/users/sso/start and /sso/callback (src/lib/tp-signin.ts)
  endpoints: tpSignInEndpoints,
  fields: [
    { name: "name", type: "text" },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin (edits the website, adds and removes people)", value: "admin" },
        { label: "Editor (edits the website)", value: "editor" },
      ],
      access: { create: adminField, update: adminField },
      admin: { position: "sidebar" },
    },
  ],
  hooks: {
    beforeChange: [
      // the very first account runs the editor
      async ({ data, operation, req }) => {
        if (operation === "create" && (await req.payload.count({ collection: "users", req })).totalDocs === 0) data.role = "admin";
        return data;
      },
    ],
  },
};
