import type { CollectionConfig } from "payload";
import { publishedOrSignedIn } from "../access";
import { link, media } from "../fields";

/** The homepage's rotating banner. One per website (the multi-tenant plugin treats it like a single settings page). */
export const Banners: CollectionConfig = {
  slug: "banners",
  labels: { singular: "Homepage banner", plural: "Homepage banner" },
  admin: { group: "Content", description: "The rotating slides at the top of the homepage. The first slide is the page's main headline." },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  fields: [
    {
      name: "slides",
      type: "array",
      labels: { singular: "Slide", plural: "Slides" },
      admin: { description: "Drag to reorder." },
      fields: [
        { name: "eyebrow", label: "Small label", type: "text" },
        { name: "title", type: "text", required: true },
        { name: "body", label: "Text", type: "textarea" },
        link("cta", "Main button"),
        link("cta2", "Second button (optional)", false),
        { type: "row", fields: [media("image", "Photo"), { name: "imageContain", label: "Show the whole photo (for logos and cut-outs)", type: "checkbox" }] },
        {
          type: "row",
          fields: [
            { name: "badgeBig", label: "Or, instead of a photo: big text", type: "text", admin: { description: "e.g. May 3–7, 2027" } },
            { name: "badgeSmall", label: "Small text under it", type: "text" },
          ],
        },
      ],
    },
  ],
};
