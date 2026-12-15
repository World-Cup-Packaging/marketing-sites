import type { CollectionConfig } from "payload";
import { anyone, superAdminOnly } from "../access";

/** One row per client website. Each website's content is kept apart from every other's. */
export const Tenants: CollectionConfig = {
  slug: "tenants",
  labels: { singular: "Website", plural: "Websites" },
  admin: { useAsTitle: "name", group: "Settings", defaultColumns: ["name", "slug", "siteUrl"] },
  access: {
    // Public so the websites can ask for "content for csi". Only names and codes are stored here.
    read: anyone,
    create: superAdminOnly,
    update: superAdminOnly,
    delete: superAdminOnly,
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "slug",
      label: "Code",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: { description: "Short code the website asks for, e.g. csi. Don't change it once the site is live." },
    },
    { name: "siteUrl", label: "Website address", type: "text", admin: { description: "e.g. https://convertingsystems.com" } },
    {
      name: "quoteEmail",
      label: "Email quote requests to",
      type: "text",
      // Hidden from the public websites (this collection is otherwise public).
      access: { read: ({ req }) => Boolean(req.user) },
      admin: { description: "Where each \"Get a quote\" request is emailed. Separate several addresses with commas. Leave empty to only keep them in the editor's Inbox." },
    },
  ],
};
