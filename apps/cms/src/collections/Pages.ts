import type { CollectionConfig } from "payload";
import { publishedOrSignedIn } from "../access";
import { lines, media, paragraphs, photoList, seo, sortOrder } from "../fields";

/** Text pages: rebuild services, add-ons, service, industries, about and so on. */
export const Pages: CollectionConfig = {
  slug: "pages",
  labels: { singular: "Page", plural: "Pages" },
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "path", "_status", "updatedAt"],
    description: "The website's text pages. Click one to edit it, then press Publish.",
  },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  defaultSort: "sortOrder",
  fields: [
    {
      type: "row",
      fields: [
        { name: "title", type: "text", required: true },
        {
          name: "path",
          label: "Web address",
          type: "text",
          required: true,
          index: true,
          admin: { description: "The page's address after the domain, e.g. rebuilds/winders or about." },
          validate: (v: unknown) => (typeof v === "string" && /^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(v)) || "Like about or rebuilds/winders: lowercase, dashes, at most one /.",
        },
      ],
    },
    sortOrder,
    { name: "eyebrow", label: "Small label above the title", type: "text" },
    { name: "summary", label: "Summary", type: "textarea", admin: { description: "One or two sentences under the title. Also what Google shows." } },
    {
      type: "tabs",
      tabs: [
        {
          label: "Sections",
          fields: [
            {
              name: "blocks",
              label: "Sections",
              type: "array",
              labels: { singular: "Section", plural: "Sections" },
              admin: { description: "The page's sections, top to bottom. Drag to reorder." },
              fields: [
                { name: "heading", type: "text" },
                paragraphs("body", "Text"),
                lines("list", "Checklist", "Shown as a list with check marks."),
                {
                  name: "cards",
                  type: "array",
                  labels: { singular: "Card", plural: "Cards" },
                  fields: [
                    { type: "row", fields: [{ name: "title", type: "text", required: true }, { name: "href", label: "Links to", type: "text" }] },
                    { name: "body", type: "textarea" },
                    media("image", "Photo"),
                  ],
                },
                {
                  name: "beforeAfter",
                  label: "Before and after photos",
                  type: "array",
                  labels: { singular: "Pair", plural: "Pairs" },
                  fields: [
                    { type: "row", fields: [media("before", "Before", true), media("after", "After", true)] },
                    { name: "caption", type: "text" },
                  ],
                },
                { name: "tint", label: "Light grey background", type: "checkbox" },
              ],
            },
          ],
        },
        {
          label: "Photos, files & buttons",
          fields: [
            photoList("gallery", "Photo gallery", "Shown at the top of the page. The first photo is the big one."),
            {
              name: "sheets",
              label: "PDF downloads",
              type: "array",
              labels: { singular: "PDF", plural: "PDFs" },
              fields: [{ type: "row", fields: [media("file", "PDF", true), { name: "title", type: "text", required: true }] }],
            },
            {
              name: "links",
              label: "Extra buttons",
              type: "array",
              labels: { singular: "Button", plural: "Buttons" },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "label", label: "Button text", type: "text", required: true },
                    { name: "href", label: "Goes to", type: "text", required: true },
                    { name: "external", label: "Opens another website", type: "checkbox" },
                  ],
                },
              ],
            },
            { name: "cta", label: "Closing call to action", type: "group", fields: [{ name: "title", type: "text" }, { name: "body", type: "textarea" }] },
          ],
        },
        { label: "Search & sharing", fields: [seo] },
        {
          label: "Still to come",
          fields: [lines("needs", "Still to come", "Shown on the page in a dashed box (\"Still to come from CSI\") until the real content is in. Remove a line once it's done.")],
        },
      ],
    },
  ],
};
