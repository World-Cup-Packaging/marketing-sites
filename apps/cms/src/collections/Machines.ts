import type { CollectionConfig } from "payload";
import { publishedOrSignedIn } from "../access";
import { lines, media, paragraphs, photoList, seo, slug, sortOrder, specTable } from "../fields";

/** Machines (CSI's winders and bag machines, World Cup's fillers): each gets its own page. */
export const Machines: CollectionConfig = {
  slug: "machines",
  labels: { singular: "Machine", plural: "Machines" },
  admin: {
    group: "Content",
    useAsTitle: "name",
    defaultColumns: ["name", "model", "family", "_status", "sortOrder"],
    description: "Each machine has its own page with photos, specs and a spec sheet. No prices: everything is quoted.",
  },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  defaultSort: "sortOrder",
  fields: [
    { type: "row", fields: [{ name: "name", type: "text", required: true }, { name: "model", type: "text", admin: { description: "e.g. Model 2401" } }] },
    {
      type: "row",
      fields: [
        { name: "family", label: "Group", type: "text", required: true, admin: { description: "Machines with the same group are listed together, e.g. Winders." } },
        { name: "type", label: "Machine type", type: "text", admin: { description: "e.g. Dual turret winder" } },
      ],
    },
    { name: "summary", type: "textarea", admin: { description: "One or two sentences for the cards and Google." } },
    slug(),
    sortOrder,
    {
      type: "tabs",
      tabs: [
        {
          label: "Photos & spec sheet",
          fields: [
            photoList("images", "Photos", "The first photo shows on cards. A machine needs at least one photo to appear on the site."),
            { name: "sheet", label: "Spec sheet", type: "group", fields: [{ type: "row", fields: [media("file", "PDF"), { name: "title", type: "text" }] }] },
          ],
        },
        {
          label: "Description",
          fields: [
            paragraphs("intro", "About this machine"),
            { name: "offeredAs", label: "How it's offered", type: "textarea", admin: { description: "e.g. new, or as a rebuild of an older machine." } },
            {
              name: "keySpecs",
              label: "Big numbers",
              type: "array",
              maxRows: 4,
              labels: { singular: "Number", plural: "Numbers" },
              admin: { description: "Up to 4 headline figures, e.g. 30\" / Roll diameter." },
              fields: [{ type: "row", fields: [{ name: "big", type: "text", required: true }, { name: "small", type: "text", required: true }] }],
            },
          ],
        },
        {
          label: "Specs & features",
          fields: [
            specTable("specs", "Specifications"),
            specTable("footprint", "Footprint"),
            { name: "footprintNote", label: "Footprint note", type: "text" },
            lines("standard", "Standard features"),
            lines("options", "Options"),
            lines("safety", "Safety"),
          ],
        },
        { label: "Search & sharing", fields: [seo] },
        {
          label: "Related",
          fields: [{ name: "related", label: "Related machines", type: "relationship", relationTo: "machines", hasMany: true }],
        },
      ],
    },
  ],
};
