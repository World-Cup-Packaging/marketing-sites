import type { CollectionConfig } from "payload";
import { publishedOrSignedIn } from "../access";
import { slug, sortOrder } from "../fields";

export const CaseStudies: CollectionConfig = {
  slug: "case-studies",
  labels: { singular: "Case study", plural: "Case studies" },
  admin: { group: "Content", useAsTitle: "title", defaultColumns: ["title", "industry", "_status"] },
  access: { read: publishedOrSignedIn },
  versions: { drafts: true, maxPerDoc: 25 },
  defaultSort: "sortOrder",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "industry", type: "text", admin: { description: "e.g. Restaurant chain · Dipping sauces" } },
    { name: "body", label: "What we did", type: "textarea" },
    { name: "result", type: "textarea", admin: { description: "The outcome, in numbers if you can." } },
    slug("A short name for this case study, e.g. dipping-sauces."),
    sortOrder,
  ],
};
