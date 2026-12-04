import type { SiteConfig } from "@sites/ui";

// Everything specific to World Cup Packaging: name, colors, menu and contact details.
export const site: SiteConfig = {
  company: "worldcup",
  name: "World Cup Packaging",
  legalName: "World Cup Packaging, Inc.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://worldcuppack.com",
  description:
    "American-made cup filling and sealing machines, built around your product in South Beloit, Illinois since 1992. Rotary and in-line fillers for cups, tubs and trays from 1 to 80 oz.",
  logo: (
    <>
      {/* Placeholder mark echoing the compass star in the current logo. Replace with the real logo file. */}
      <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="12" fill="none" stroke="#0b2545" strokeWidth="1.5" />
        <path d="M20 2l3 15-3 3-3-3zM20 38l-3-15 3-3 3 3zM2 20l15-3 3 3-3 3zM38 20l-15 3-3-3 3-3z" fill="#85001f" />
        <circle cx="20" cy="20" r="2.5" fill="#0b2545" />
      </svg>
      <span className="brand-name"><b>WORLD CUP</b><span>PACKAGING</span></span>
    </>
  ),
  nav: [
    { label: "Machines", href: "/machines" },
    { label: "How we build", href: "/#how" },
    { label: "Case studies", href: "/#cases" },
    { label: "About", href: "/#about" },
  ],
  phone: "815-624-6501",
  phoneHref: "tel:+18156246501",
  address: { street: "14392 De La Tour Drive", city: "South Beloit", region: "IL", zip: "61080" },
  theme: {
    "--ink": "#0b2545",
    "--ink-deep": "#071a33",
    "--ink-mid": "#12325c",
    "--accent": "#85001f",
    "--accent-strong": "#d6203f",
    "--accent-ink": "#ffffff",
    "--accent-text": "#85001f",
    "--accent-on-dark": "#f6b9c4",
    "--tint": "#f3f6fa",
    "--photo": "#d6dfea",
    "--muted": "#43546a",
    "--line": "#e1e7ef",
    "--line-strong": "#a9b7c8",
    "--on-dark-muted": "#d3deeb",
  },
  sister: {
    title: "Need it packed for you instead?",
    text: "Our sister company World Contract Packagers fills cups on these machines, next door.",
    label: "worldcontractpack.com",
    href: "https://www.worldcontractpack.com",
  },
  quoteFields: [
    { name: "product", label: "What are you filling?", type: "select", options: ["Liquid or sauce", "Thick or chunky", "Dry, powder or granular", "Solid pieces (cookies, candy)", "Not sure"] },
    { name: "size", label: "Cup or tub size", type: "text", placeholder: "e.g. 2 oz portion cup" },
    { name: "speed", label: "Speed you need", type: "select", options: ["Under 30 a minute", "30 to 100 a minute", "Over 100 a minute", "Not sure"] },
    { name: "name", label: "Name", type: "text", autoComplete: "name", required: true },
    { name: "company", label: "Company", type: "text", autoComplete: "organization" },
    { name: "contact", label: "Phone or email", type: "text", required: true },
    { name: "message", label: "Anything else? (optional)", type: "textarea" },
  ],
};
