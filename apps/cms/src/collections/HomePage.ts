import type { CollectionConfig, Field } from "payload";
import { publishedOrSignedIn } from "../access";
import { link, media } from "../fields";

const text = (name: string, label: string, description?: string): Field => ({ name, label, type: "text", admin: { description } });
const box = (name: string, label: string, description?: string): Field => ({ name, label, type: "textarea", admin: { description } });
const links = (name: string, label: string, description?: string): Field => ({
  name,
  label,
  type: "array",
  labels: { singular: "Link", plural: "Links" },
  admin: { description },
  fields: [{ type: "row", fields: [{ name: "label", label: "Text", type: "text", required: true }, { name: "href", label: "Goes to", type: "text", required: true }] }],
});

/** The homepage sections under the banner. One per website. */
export const HomePage: CollectionConfig = {
  slug: "home-page",
  labels: { singular: "Homepage", plural: "Homepage" },
  admin: {
    group: "Content",
    description: "Everything on the homepage under the rotating banner (the banner has its own page). Empty a section's heading to hide that section.",
  },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Fact strip",
          description: "The row of short facts right under the banner.",
          fields: [
            {
              name: "facts",
              label: "Facts",
              type: "array",
              labels: { singular: "Fact", plural: "Facts" },
              admin: { description: "Four works best. Drag to reorder." },
              fields: [{ type: "row", fields: [{ name: "big", label: "Big text", type: "text", required: true }, { name: "small", label: "Small text", type: "text" }] }],
            },
          ],
        },
        {
          label: "What we do",
          fields: [
            {
              name: "intro",
              label: false,
              type: "group",
              fields: [
                text("eyebrow", "Small label"),
                text("heading", "Heading"),
                box("body", "Text"),
                {
                  name: "cards",
                  label: "Cards",
                  type: "array",
                  labels: { singular: "Card", plural: "Cards" },
                  admin: { description: "Three works best. Each card is a link." },
                  fields: [
                    { type: "row", fields: [{ name: "title", type: "text", required: true }, { name: "href", label: "Goes to", type: "text", required: true, admin: { description: "e.g. /machines" } }] },
                    { name: "body", label: "Text", type: "textarea" },
                    { name: "linkLabel", label: "Link text", type: "text", admin: { description: "e.g. See new machines" } },
                    { type: "row", fields: [media("image", "Photo"), { name: "contain", label: "Show the whole picture on white (for logos)", type: "checkbox" }] },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Rebuilds",
          fields: [
            {
              name: "rebuild",
              label: false,
              type: "group",
              fields: [
                text("eyebrow", "Small label"),
                text("heading", "Heading"),
                box("body", "Text"),
                link("button", "Button", false),
                { type: "row", fields: [media("before", "Before photo"), media("after", "After photo")] },
                text("caption", "Caption under the photos"),
              ],
            },
          ],
        },
        {
          label: "Case studies",
          description: "The case studies themselves are under Case studies. This is the heading around them.",
          fields: [
            {
              name: "cases",
              label: false,
              type: "group",
              fields: [
                text("eyebrow", "Small label"),
                text("heading", "Heading"),
                box("emptyText", "Text shown while there are no case studies"),
                text("industriesLabel", "Label before the industry links", "e.g. Industries we serve:"),
                links("industries", "Industry links"),
              ],
            },
          ],
        },
        {
          label: "Service",
          fields: [
            {
              name: "service",
              label: false,
              type: "group",
              fields: [
                media("image", "Photo"),
                text("eyebrow", "Small label"),
                text("heading", "Heading"),
                box("body", "Text"),
                links("buttons", "Buttons", "The first button is the solid one."),
              ],
            },
          ],
        },
        {
          label: "Quote form",
          fields: [
            {
              name: "quote",
              label: false,
              type: "group",
              fields: [text("title", "Heading above the form"), box("body", "Text")],
            },
          ],
        },
      ],
    },
  ],
};
