import type { CollectionConfig } from "payload";
import { publishedOrSignedIn } from "../access";
import { lines, media, paragraphs, photoList, seo, slug, sortOrder } from "../fields";

/** Machine type pages, e.g. Dual Turret Winders, that list several machines. */
export const MachineTypes: CollectionConfig = {
  slug: "machine-types",
  labels: { singular: "Machine type", plural: "Machine types" },
  admin: { group: "Content", useAsTitle: "name", defaultColumns: ["name", "slug", "_status"] },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  defaultSort: "sortOrder",
  fields: [
    { name: "name", type: "text", required: true },
    { name: "eyebrow", label: "Small label above the title", type: "text" },
    { name: "summary", type: "textarea" },
    slug("The end of the web address, e.g. dual-turret-winders (shows at /machines/dual-turret-winders)."),
    sortOrder,
    paragraphs("intro", "Introduction"),
    { name: "models", label: "Machines on this page", type: "relationship", relationTo: "machines", hasMany: true },
    lines("also", "Also built (by name)", "Models without their own page yet, by name."),
    {
      name: "subcategories",
      label: "Sub-type cards",
      type: "array",
      labels: { singular: "Card", plural: "Cards" },
      fields: [
        { type: "row", fields: [{ name: "title", type: "text", required: true }, { name: "href", label: "Links to", type: "text", required: true }] },
        { name: "body", type: "textarea" },
        media("image", "Photo"),
      ],
    },
    media("image", "Main photo"),
    photoList("gallery", "More photos", "Optional. Shown as a gallery on the type page; the first photo is the big one."),
    lines("needs", "Still to come", "Shown in a dashed box until the real content is in."),
    seo,
  ],
};
