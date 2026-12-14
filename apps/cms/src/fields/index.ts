import type { Field } from "payload";

/** A list where each row is one line of text, e.g. a feature or an item still to come. */
export const lines = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: "array",
  labels: { singular: "Line", plural: "Lines" },
  admin: { description, initCollapsed: false },
  fields: [{ name: "text", label: false, type: "text", required: true }],
});

/** A text box for several paragraphs. A blank line starts a new paragraph. */
export const paragraphs = (name: string, label: string, description = "Leave a blank line between paragraphs."): Field => ({
  name,
  label,
  type: "textarea",
  admin: { description, rows: 6 },
});

/** One photo or file from the "Photos & files" library. */
export const media = (name: string, label: string, required = false, description?: string): Field => ({
  name,
  label,
  type: "upload",
  relationTo: "media",
  required,
  admin: { description },
});

/** A list of photos, each with an optional caption. */
export const photoList = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: "array",
  labels: { singular: "Photo", plural: "Photos" },
  admin: { description },
  fields: [
    { type: "row", fields: [media("image", "Photo", true), { name: "caption", type: "text", admin: { description: "Optional, shown under the photo." } }] },
  ],
});

/** A label/value table, e.g. specifications. */
export const specTable = (name: string, label: string): Field => ({
  name,
  label,
  type: "array",
  labels: { singular: "Row", plural: "Rows" },
  fields: [{ type: "row", fields: [{ name: "label", type: "text", required: true }, { name: "value", type: "text", required: true }] }],
});

/** A button or link. */
export const link = (name: string, label: string, withExternal = true): Field => ({
  name,
  label,
  type: "group",
  fields: [
    {
      type: "row",
      fields: [
        { name: "label", label: "Button text", type: "text" },
        { name: "href", label: "Goes to", type: "text", admin: { description: "A page on the site (e.g. /contact) or a full web address." } },
        ...(withExternal ? [{ name: "external", label: "Opens another website", type: "checkbox" } as Field] : []),
      ],
    },
  ],
});

/** Sort order: lower numbers show first. */
export const sortOrder: Field = {
  name: "sortOrder",
  label: "Order",
  type: "number",
  defaultValue: 100,
  admin: { position: "sidebar", description: "Lower numbers show first." },
};

/** The web address part, e.g. dual-turret-winder-2401. */
export const slug = (description = "The end of the web address, e.g. dual-turret-winder-2401. Lowercase, dashes, no spaces. Changing it changes the page's address."): Field => ({
  name: "slug",
  label: "Web address",
  type: "text",
  required: true,
  index: true,
  admin: { position: "sidebar", description },
  validate: (v: unknown) => (typeof v === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v)) || "Use lowercase letters, numbers and dashes only.",
});
