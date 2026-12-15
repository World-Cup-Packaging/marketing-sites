import type { CollectionConfig, Field } from "payload";
import { publishedOrSignedIn } from "../access";
import { lines, media, paragraphs, photoList, seo } from "../fields";

const text = (name: string, label: string, description?: string): Field => ({ name, label, type: "text", admin: { description } });
const box = (name: string, label: string, description?: string): Field => ({ name, label, type: "textarea", admin: { description } });
const titleBody = (name: string, label: string, singular: string, plural: string, description?: string, extra: Field[] = []): Field => ({
  name,
  label,
  type: "array",
  labels: { singular, plural },
  admin: { description },
  fields: [{ name: "title", type: "text", required: true }, { name: "body", label: "Text", type: "textarea" }, ...extra],
});
const pdf = (name: string): Field => ({
  name,
  label: "PDF download",
  type: "group",
  fields: [{ type: "row", fields: [media("file", "PDF"), { name: "title", label: "PDF title", type: "text" }] }],
});
const sectionHeading = (body = true): Field[] => [text("eyebrow", "Small label"), text("heading", "Heading"), ...(body ? [box("body", "Text")] : [])];

/** The rebuilds overview page (/rebuilds). One per website. */
export const RebuildsPage: CollectionConfig = {
  slug: "rebuilds-page",
  labels: { singular: "Rebuilds overview page", plural: "Rebuilds overview page" },
  admin: {
    group: "Content",
    description: "The main Rebuilds page (/rebuilds). The rebuild pages under it (winders, bag machines...) are under Pages. Empty a section to hide it.",
  },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Top",
          fields: [
            { name: "title", label: "Big headline", type: "text", required: true },
            box("summary", "Text under the headline"),
            titleBody("steps", "How a rebuild works (numbered steps)", "Step", "Steps"),
            text("cardsHeading", "Heading above the service cards"),
            titleBody("subpages", "Service cards", "Card", "Cards", "Each card links to a rebuild page.", [{ name: "href", label: "Goes to", type: "text", required: true, admin: { description: "e.g. /rebuilds/winders" } }]),
          ],
        },
        {
          label: "Before and after",
          fields: [
            {
              name: "beforeAfter",
              label: false,
              type: "group",
              fields: [
                ...sectionHeading(),
                {
                  name: "sets",
                  label: "Machines",
                  type: "array",
                  labels: { singular: "Machine", plural: "Machines" },
                  fields: [
                    { name: "title", label: "Machine", type: "text", required: true },
                    {
                      name: "views",
                      label: "Photo pairs",
                      type: "array",
                      labels: { singular: "Pair", plural: "Pairs" },
                      fields: [
                        { name: "label", label: "View", type: "text", admin: { description: "e.g. Front or Rear. Shown when there's more than one pair." } },
                        { type: "row", fields: [media("before", "Before", true), media("after", "After", true)] },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "What we rebuild",
          fields: [
            {
              name: "services",
              label: false,
              type: "group",
              fields: [
                ...sectionHeading(false),
                titleBody("items", "Boxes", "Box", "Boxes", undefined, [box("note", "Grey note under the text"), pdf("sheet")]),
              ],
            },
          ],
        },
        {
          label: "Loaner program",
          fields: [
            {
              name: "loaner",
              label: false,
              type: "group",
              fields: [...sectionHeading(), titleBody("facts", "Facts beside it", "Fact", "Facts")],
            },
          ],
        },
        {
          label: "Featured rebuild",
          fields: [
            {
              name: "featured",
              label: false,
              type: "group",
              fields: [
                ...sectionHeading(false),
                paragraphs("body", "Text"),
                box("note", "Note in the box", "To add a link, write [link text](/web-address), e.g. [Model 3011D](/machines/dual-turret-winder-3011d)."),
                photoList("gallery", "Photos", "The first photo is the big one."),
                pdf("sheet"),
                {
                  name: "columns",
                  label: "Checklists",
                  type: "array",
                  labels: { singular: "Checklist", plural: "Checklists" },
                  admin: { description: "e.g. Electrical, Mechanical, Safety, Options." },
                  fields: [{ name: "title", type: "text", required: true }, lines("items", "Items")],
                },
              ],
            },
          ],
        },
        {
          label: "Closing",
          fields: [
            {
              name: "cta",
              label: "Closing call to action",
              type: "group",
              fields: [text("title", "Heading"), box("body", "Text"), text("button", "Button text", "The button opens the quote form, filled in with \"A rebuild or upgrade\".")],
            },
          ],
        },
        { label: "Search & sharing", fields: [seo] },
      ],
    },
  ],
};
