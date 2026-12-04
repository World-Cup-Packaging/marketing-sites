import type { SiteConfig } from "@sites/ui";

// Everything specific to World Contract Packagers: name, colors, menu and contact details.
export const site: SiteConfig = {
  company: "wcp",
  name: "World Contract Packagers",
  legalName: "World Contract Packagers, Inc.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.worldcontractpack.com",
  description:
    "Food co-packer specializing in portion cup filling. Cups from 1/3 to 80 oz, foil and film sealing, labeling, multi-packs, cold storage and fulfillment in South Beloit, Illinois.",
  logo: (
    <>
      {/* Placeholder mark in the globe blue of the current logo. Replace with the real logo file. */}
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="#a7b9d1" />
        <path d="M10 17h20l-2 12H12z" fill="#f2b632" />
        <rect x="8.5" y="13" width="23" height="4" rx="1.5" fill="#1b2a44" />
      </svg>
      <span className="brand-name"><b>WORLD CONTRACT</b><span>PACKAGERS</span></span>
    </>
  ),
  nav: [
    { label: "Services", href: "/services" },
    { label: "How it works", href: "/#how" },
    { label: "Food safety", href: "/#quality" },
    { label: "Our plant", href: "/#plant" },
  ],
  phone: "815-624-6501",
  phoneHref: "tel:+18156246501",
  email: "info@worldcontractpack.com",
  address: { street: "14392 De La Tour Drive", city: "South Beloit", region: "IL", zip: "61080" },
  theme: {
    "--ink": "#1b2a44",
    "--ink-deep": "#111c30",
    "--ink-mid": "#2a3d5c",
    "--accent": "#f2b632",
    "--accent-strong": "#f2b632",
    "--accent-ink": "#1b2a44",
    "--accent-text": "#8a5a00",
    "--accent-on-dark": "#f2b632",
    "--tint": "#f1f4f8",
    "--photo": "#e8edf4",
    "--muted": "#485a72",
    "--line": "#e1e6ee",
    "--line-strong": "#a6b4c6",
    "--on-dark-muted": "#d5deea",
  },
  sister: {
    title: "Want to bring filling in-house?",
    text: "Our sister company World Cup Packaging builds the machines we run.",
    label: "worldcuppack.com",
    href: "https://worldcuppack.com",
  },
  quoteFields: [
    { name: "product", label: "Your product", type: "text", placeholder: "e.g. ranch dressing" },
    { name: "container", label: "Container and size", type: "text", placeholder: "e.g. 2 oz portion cup" },
    { name: "run", label: "Run size", type: "select", options: ["Test or trade-show run", "Up to 100,000 units", "100,000 to 1 million", "Over 1 million", "Not sure"] },
    { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
    { name: "company", label: "Company", type: "text", autoComplete: "organization" },
    { name: "contact", label: "Phone or email", type: "text", required: true },
    { name: "message", label: "Timing and anything else (optional)", type: "textarea" },
  ],
};
