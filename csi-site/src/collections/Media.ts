import type { CollectionConfig } from "payload";
import { anyone } from "@/access";

/** Photos and PDFs (spec sheets). Kept in Supabase Storage on the live site, in ./media on your own computer. */
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Photo or file", plural: "Photos & files" },
  admin: { group: "Content", useAsTitle: "alt", defaultColumns: ["filename", "alt", "updatedAt"] },
  access: { read: anyone },
  upload: {
    // With Supabase Storage on, never look at this computer's ./media: a test photo there with the same name would make
    // the editor rename the live file (csi-bag-machine-1801.pdf became ...-1802.pdf).
    staticDir: process.env.S3_BUCKET ? "media-in-storage" : "media",
    mimeTypes: ["image/*", "application/pdf"],
    // Files keep their name, so browsers and Vercel's network may hold on to them (a replaced file gets a new name).
    modifyResponseHeaders: ({ headers }) => {
      headers.set("Cache-Control", "public, max-age=86400, s-maxage=2592000");
      return headers;
    },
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
