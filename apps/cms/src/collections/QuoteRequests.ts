import type { CollectionConfig } from "payload";
import { loggedIn, superAdminOnly } from "../access";

/**
 * Every "Get a quote" form sent from a website. The websites hand them to the
 * editor (see endpoints/quoteIntake.ts); nobody can add one from the outside.
 * Editors only see their own website's requests (multi-tenant plugin).
 */
export const QuoteRequests: CollectionConfig = {
  slug: "quote-requests",
  labels: { singular: "Quote request", plural: "Quote requests" },
  admin: {
    group: "Inbox",
    useAsTitle: "name",
    defaultColumns: ["name", "companyName", "need", "status", "createdAt"],
    description: "Sent from the website's \"Get a quote\" form. Each one is also emailed to the address set under Settings > Websites.",
  },
  defaultSort: "-createdAt",
  access: {
    read: loggedIn,
    create: () => false,
    update: loggedIn,
    delete: superAdminOnly,
  },
  fields: [
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      required: true,
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Quoted", value: "quoted" },
        { label: "Won", value: "won" },
        { label: "Lost", value: "lost" },
        { label: "Spam", value: "spam" },
      ],
      admin: { position: "sidebar" },
    },
    { name: "notes", label: "Our notes", type: "textarea", admin: { position: "sidebar", description: "Only you see these." } },
    { name: "name", type: "text", required: true, admin: { readOnly: true } },
    { name: "companyName", label: "Company", type: "text", admin: { readOnly: true } },
    { name: "contact", label: "Phone or email", type: "text", required: true, admin: { readOnly: true } },
    { name: "need", label: "I need", type: "text", admin: { readOnly: true } },
    { name: "answers", label: "Other answers", type: "json", admin: { readOnly: true } },
    { name: "message", type: "textarea", admin: { readOnly: true } },
    { name: "page", label: "Sent from page", type: "text", admin: { readOnly: true } },
    {
      type: "collapsible",
      label: "Delivery details",
      admin: { initCollapsed: true },
      fields: [
        { name: "emailedTo", label: "Emailed to", type: "text", admin: { readOnly: true } },
        { name: "emailProblem", label: "Email problem", type: "text", admin: { readOnly: true, description: "Empty when the email went out fine." } },
        { name: "spamReason", label: "Why it was marked spam", type: "text", admin: { readOnly: true } },
        { name: "ipHash", label: "Sender fingerprint", type: "text", index: true, admin: { readOnly: true, description: "A scrambled code for the sender's connection, used to stop floods. Not their real address." } },
      ],
    },
  ],
};
