import type { CollectionConfig, Field } from "payload";
import { publishedOrSignedIn } from "../access";

const labelAndAddress: Field = {
  type: "row",
  fields: [
    { name: "label", label: "Menu text", type: "text", required: true },
    { name: "href", label: "Goes to", type: "text", required: true, admin: { description: "A page on the site, e.g. /rebuilds/winders" } },
  ],
};

/** The website's main menu. One per website. */
export const Menus: CollectionConfig = {
  slug: "menus",
  labels: { singular: "Menu", plural: "Menu" },
  admin: {
    group: "Content",
    description: "The menu at the top of every page. The top row also shows in the footer. Drag to reorder.",
  },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  fields: [
    {
      name: "items",
      label: "Menu",
      type: "array",
      labels: { singular: "Menu item", plural: "Menu items" },
      fields: [
        labelAndAddress,
        {
          name: "dropdown",
          label: "Drop-down items",
          type: "array",
          labels: { singular: "Drop-down item", plural: "Drop-down items" },
          admin: { initCollapsed: true },
          fields: [
            labelAndAddress,
            {
              name: "subitems",
              label: "Items under this one",
              type: "array",
              labels: { singular: "Item", plural: "Items" },
              admin: { initCollapsed: true },
              fields: [labelAndAddress],
            },
          ],
        },
      ],
    },
  ],
};
