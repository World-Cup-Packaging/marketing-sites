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
    // CSI's original penguin + bold CSI wordmark (option 8 on the logo concepts page), Steve's pick on 2026-12-14.
    // Other versions in /brand: csi-logo-dark/black (same logo), csi-logo-tile* (option 3), csi-logo-classic* (the old logo).
    <img src="/brand/csi-logo.svg" alt="Converting Systems Inc." width={184} height={64} style={{ height: 64, width: "auto" }} />
  ),
  // Menu follows Carrie's "Landing Pages" list (Master spreadsheet, Dec 2026).
  nav: [
    { label: "New machines", href: "/machines", children: [
      { label: "Winders", href: "/machines/winders", children: [
        { label: "Dual turret winders", href: "/machines/dual-turret-winders" },
        { label: "Single turret winders", href: "/machines/single-turret-winders" },
        { label: "Cantilevered torque winders", href: "/machines/cantilevered-torque-winders" },
        { label: "Coreless winders", href: "/machines/coreless-winder-825" },
        { label: "Budget winders", href: "/machines/budget-winders" },
        { label: "Unwinders", href: "/machines/unwinders" },
      ] },
      { label: "Bag machines", href: "/machines/bag-machines" },
      { label: "Separators", href: "/machines/bag-separator" },
    ] },
    { label: "Rebuilds", href: "/rebuilds", children: [
      { label: "Winders", href: "/rebuilds/winders" },
      { label: "Bag machines", href: "/rebuilds/bag-machines" },
      { label: "Separators", href: "/rebuilds/separators" },
      { label: "Controls only", href: "/rebuilds/controls" },
      { label: "Loaner Program", href: "/rebuilds/loaner-program" },
    ] },
    { label: "Add-ons", href: "/add-ons", children: [
      { label: "Safety upgrades", href: "/add-ons/safety-upgrades" },
      { label: "Edge trimmers", href: "/add-ons/edge-trimmers" },
      { label: "Slit sealers", href: "/add-ons/slit-sealers" },
    ] },
    { label: "Service", href: "/service", children: [
      { label: "Start-ups", href: "/service/start-ups" },
      { label: "Post-sales support", href: "/service/post-sales-support" },
    ] },
    { label: "CSI-Parts", href: "/parts" },
    { label: "Case studies", href: "/case-studies", children: [
      { label: "Cantilevered Torque Winder", href: "/case-studies/cantilevered-torque-winder" },
      { label: "Safety upgrades", href: "/case-studies/safety-upgrades" },
    ] },
    { label: "Industries", href: "/industries", children: [
      { label: "Blown film", href: "/industries/blown-film" },
      { label: "Paper", href: "/industries/paper" },
      { label: "Non-woven", href: "/industries/non-woven" },
    ] },
    { label: "About", href: "/about" },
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
    { name: "need", label: "I need", type: "select", options: ["A new machine", "A rebuild or upgrade", "A loaner while we rebuild", "An add-on or safety upgrade", "Parts", "Service or support", "Not sure"] },
    { name: "machine", label: "Machine type", type: "select", options: ["Not sure yet", "Dual turret winder", "Single turret winder", "Cantilevered torque winder", "Budget winder", "Coreless winder", "Unwinder", "Bag machine", "Separator", "Other"] },
    { name: "current", label: "Current make and model (optional)", type: "text" },
    { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
    { name: "company", label: "Company", type: "text", autoComplete: "organization" },
    { name: "contact", label: "Phone or email", type: "text", required: true },
    { name: "message", label: "Anything else? (optional)", type: "textarea" },
  ],
};
