import type { CollectionConfig } from "payload";
import { anyone } from "../access";

/** Photos and PDFs (spec sheets), kept per website. */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo or file", plural: "Photos & files" },
  admin: { group: "Content", useAsTitle: "alt", defaultColumns: ["filename", "alt", "updatedAt"] },
  access: { read: anyone },
  upload: {
    mimeTypes: ["image/*", "application/pdf"],
    // Big phone photos are shrunk to a sensible web size on upload.
    resizeOptions: { width: 2400, height: 2400, fit: "inside", withoutEnlargement: true },
    adminThumbnail: ({ doc }) => (typeof doc.url === "string" && !String(doc.mimeType).includes("pdf") ? doc.url : null),
  },
  fields: [
    {
      name: "alt",
      label: "Description",
      type: "text",
      required: true,
      admin: { description: "What the photo shows, for search engines and screen readers (e.g. \"CSI 1801 bag machine, front\"). For a PDF, its title." },
    },
  ],
};
