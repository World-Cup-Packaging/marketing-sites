import type { GlobalConfig } from "payload";
import { loggedIn } from "@/access";

/** Settings that aren't on a page. Only people signed in to the editor can read them. */
export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Quote request emails",
  admin: { group: "Settings" },
  access: { read: loggedIn, update: loggedIn },
  fields: [
    {
      name: "quoteEmail",
      label: "Email quote requests to",
      type: "text",
      admin: { description: "Where each \"Get a quote\" request is emailed. Separate several addresses with commas. Leave empty to only keep them under Quote requests." },
    },
    {
      name: "partsEmail",
      label: "Email parts requests to",
      type: "text",
      admin: { description: "Where requests with \"I need: Parts\" go instead. Separate several addresses with commas. Leave empty to send them to the address above." },
    },
  ],
};
