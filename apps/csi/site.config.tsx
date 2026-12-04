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
    <>
      {/* Placeholder penguin mark. Replace with the real CSI penguin logo file. */}
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="#0e1d2b" />
        <ellipse cx="20" cy="23" rx="9" ry="12" fill="#fff" />
        <circle cx="17" cy="15" r="1.6" fill="#0e1d2b" />
        <circle cx="23" cy="15" r="1.6" fill="#0e1d2b" />
        <path d="M18 18.5h4l-2 3z" fill="#8fd3f4" />
      </svg>
      <span className="brand-name"><b>CONVERTING SYSTEMS</b><span>INC. · CSI-PARTS</span></span>
    </>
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
  email: "info@convertingsystems.com",
  address: { street: "1045 E. Remington Rd.", city: "Schaumburg", region: "IL", zip: "60173" },
  theme: {
    "--ink": "#0e1d2b",
    "--ink-deep": "#08131d",
    "--ink-mid": "#17304a",
    "--accent": "#8fd3f4",
    "--accent-strong": "#8fd3f4",
    "--accent-ink": "#0e1d2b",
    "--accent-text": "#1d6a99",
    "--accent-on-dark": "#8fd3f4",
    "--tint": "#eef5fa",
    "--photo": "#e3eef6",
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
