import type { SiteConfig } from "@sites/ui";

// Everything specific to Converting Systems Inc.: name, colors, menu and contact details.
export const site: SiteConfig = {
  company: "csi",
  name: "Converting Systems",
  legalName: "Converting Systems Inc.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.convertingsystems.com",
  description:
    "American-made plastics machinery: new winders, coreless winders, bag machines and separators, rebuilds of older equipment, and hard-to-find parts through CSI-Parts. Schaumburg, Illinois.",
  logo: (
    // CSI's refreshed logo (penguin tile + CSI wordmark), Steve's pick on 2026-12-12. The older two-penguin
    // logo is kept as /brand/csi-logo-classic.svg. Dark-background and one-color versions are in /brand too.
    <img src="/brand/csi-logo.svg" alt="Converting Systems Inc." width={200} height={56} style={{ height: 56, width: "auto" }} />
  ),
  nav: [
    { label: "New machines", href: "/machines" },
    { label: "Rebuilds", href: "/rebuilds" },
    { label: "CSI-Parts", href: "/#parts" },
    { label: "Case studies", href: "/#cases" },
    { label: "About", href: "/#about" },
  ],
  phone: "847-519-0232",
  phoneHref: "tel:+18475190232",
  email: "sales@convertingsystems.com",
  address: { street: "1045 E. Remington Rd.", city: "Schaumburg", region: "IL", zip: "60173" },
  theme: {
    // CSI blue (#006699) comes from their logo and brochures.
    "--ink": "#0f2433",
    "--ink-deep": "#0a1a26",
    "--ink-mid": "#1b3a50",
    "--accent": "#006699",
    "--accent-strong": "#006699",
    "--accent-ink": "#ffffff",
    "--accent-text": "#006699",
    "--accent-on-dark": "#7cc4e8",
    "--tint": "#eef5f9",
    "--photo": "#e3eef5",
    "--muted": "#44566a",
    "--line": "#e1e9f0",
    "--line-strong": "#a3b6c6",
    "--on-dark-muted": "#d0dce7",
  },
  quoteFields: [
    { name: "need", label: "I need", type: "select", options: ["A new machine", "A rebuild or upgrade", "Parts", "Not sure"] },
    { name: "machine", label: "Machine type", type: "select", options: ["Winder", "Coreless winder", "Bag machine", "Separator", "Other"] },
    { name: "current", label: "Current make and model (optional)", type: "text" },
    { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
    { name: "company", label: "Company", type: "text", autoComplete: "organization" },
    { name: "contact", label: "Phone or email", type: "text", required: true },
    { name: "message", label: "Anything else? (optional)", type: "textarea" },
  ],
};
