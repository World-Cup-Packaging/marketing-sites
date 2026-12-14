// Text pages for the CSI site, laid out to match Carrie's "Landing Pages" list.
// Written from CSI's spec sheets, convertingsystems.com and csi-parts.com.
// `needs` lists what Carrie still has to supply; it shows as a dashed box until filled in.
import type { GalleryImage } from "@sites/ui";

export type Shot = { src: string; alt: string };
export type Block = {
  heading?: string;
  body?: string[];
  list?: string[];
  cards?: { title: string; body: string; href?: string; image?: string }[];
  beforeAfter?: { before: Shot; after: Shot; caption?: string }[];
  tint?: boolean;
};

export type ContentPage = {
  path: string;
  title: string;
  eyebrow: string;
  summary: string;
  gallery?: GalleryImage[];
  blocks: Block[];
  sheets?: { href: string; title: string }[];
  needs?: string[];
  cta?: { title: string; body: string };
  links?: { label: string; href: string; external?: boolean }[];
};

const im = (file: string, alt: string, caption?: string): GalleryImage => ({ src: `/images/${file}.webp`, alt, caption });
const s = (file: string, alt: string): Shot => ({ src: `/images/${file}.webp`, alt });

export const pages: ContentPage[] = [
  // ---------- Rebuild services ----------
  {
    path: "rebuilds/winders",
    title: "Winder rebuilds",
    eyebrow: "Rebuild services",
    summary: "Any level of rebuild, from a complete tear-down to drive systems only, brought up to today's standards and backed by a new warranty.",
    gallery: [
      im("rebuild-gec124-after", "Dual turret winder after a CSI rebuild", "GEC dual turret winder, after"),
      im("rebuild-gec124-before", "Dual turret winder before rebuild", "GEC dual turret winder, before"),
      im("rebuild-gec1008d-cutout", "GEC 1008D winder after a full CSI rebuild", "GEC 1008D, after"),
      im("rebuild-gec1008-before", "GEC 1008 winder before rebuild", "GEC 1008, before"),
    ],
    blocks: [
      {
        body: [
          "There are many older winders and unwinders in the field that, with a little help, can keep making quality rolls for years. CSI has been rebuilding them for years, at any level: a complete tear-down, or drive systems only.",
          "Typical winder rebuilds include upgrades to AC sensorless vector drives, Allen-Bradley PLC controls with a color touchscreen, pneumatically controlled taper tension and more. Every rebuild comes with a 1-year or manufacturer's warranty on components.",
        ],
      },
      { heading: "Makes we have rebuilt", list: ["GEC 1008 dual turret winders", "GEC 123 dual turret winders", "GEC 318 dual turret winders", "CMD winders", "Cooper single turret winders", "Sano single turret winders"] },
      {
        heading: "Before and after",
        tint: true,
        beforeAfter: [
          { before: s("rebuild-gec124-before", "GEC dual turret winder before rebuild"), after: s("rebuild-gec124-after", "GEC dual turret winder after rebuild"), caption: "GEC dual turret winder, front" },
          { before: s("rebuild-gec124-rear-before", "GEC dual turret winder before rebuild, rear"), after: s("rebuild-gec124-rear-after", "GEC dual turret winder after rebuild, rear"), caption: "GEC dual turret winder, rear" },
          { before: s("rebuild-gec1008-before", "GEC 1008 winder before rebuild"), after: s("rebuild-gec1008-after", "GEC 1008 winder after rebuild"), caption: "GEC 1008 winder" },
        ],
      },
      { heading: "Featured: GEC 1008D", body: ["CSI fully modernizes the GEC 1008D with ABB drives with load cell feedback, an Allen-Bradley PLC, a 12\" color touchscreen, Ethernet, remote service, new pneumatics, bearings, motors and belts, and updated safety. See the full list on the rebuilds page."], cards: [{ title: "GEC 1008D rebuild details", body: "Electrical, mechanical and safety upgrades, and options.", href: "/rebuilds#gec-1008d" }, { title: "Prefer new? Model 3011D", body: "The fully upgraded alternative to a 1008D.", href: "/machines/dual-turret-winder-3011d" }] },
    ],
    sheets: [{ href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services" }, { href: "/spec-sheets/csi-gec-1008d-rebuild.pdf", title: "GEC 1008D winder rebuild" }],
  },
  {
    path: "rebuilds/bag-machines",
    title: "Bag machine rebuilds",
    eyebrow: "Rebuild services",
    summary: "Improve the performance and safety of older bag machines, from a full servo replacement of a hydraulic system to a simple upgrade.",
    gallery: [im("bag-machine-1801", "CSI 1801 bag machine", "A CSI 1801: older bag machines can be rebuilt to this standard")],
    blocks: [
      {
        body: [
          "For many years CSI has rebuilt inline shuttle, bottom seal, sideweld and wicketer bag machines from Gloucester, J&C, Samtech, Gamma and others.",
          "You get a like-new machine for a fraction of the cost: cleaner running, more accurate bag length, a 1-year or manufacturer's warranty on components, and 24/7 online manuals and troubleshooting.",
        ],
      },
      {
        heading: "Older CSI bag machines",
        body: ["For first and second generation CSI bag machines, CSI offers migration packages. Our suggestion: modernize one machine now, then keep its old parts as spares for your other machines."],
        list: ["Package 1: all new electronics", "Package 2: all new electronics and gear boxes"],
      },
      { heading: "Keep running while we work", body: ["Lease a loaner bag machine for free while we rebuild yours."], cards: [{ title: "Rebuilding Loaner Program", body: "Typical turnaround 8 to 12 weeks.", href: "/rebuilds/loaner-program" }] },
    ],
    sheets: [{ href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services" }],
    needs: ["After photos for the bag machine rebuilds (jobs 21055, 21061, 23088). We only have before photos."],
  },
  {
    path: "rebuilds/separators",
    title: "Separator rebuilds",
    eyebrow: "Rebuild services",
    summary: "CSI rebuilds older separators to like-new condition, with the same parts and know-how behind our new separators.",
    blocks: [
      {
        beforeAfter: [
          { before: s("rebuild-separator-before", "Separator before rebuild, front"), after: s("rebuild-separator-after", "Separator after rebuild, front"), caption: "Front view" },
          { before: s("rebuild-separator-rear-before", "Separator before rebuild, rear"), after: s("rebuild-separator-rear-after", "Separator after rebuild, rear"), caption: "Rear view" },
        ],
      },
      { body: ["The CSI separator is offered new or as a complete rebuild of your older separator. It shares many components with CSI bag machines, winders and unwinders, so parts and service come from the same team."], cards: [{ title: "New CSI separator", body: "Specs, photos and the spec sheet.", href: "/machines/bag-separator" }] },
    ],
    needs: ["What a separator rebuild includes (drives, controls, safety, paint)", "Which makes you rebuild besides CSI"],
  },
  {
    path: "rebuilds/controls",
    title: "Controls-only upgrades",
    eyebrow: "Rebuild services",
    summary: "New electrical controls for older, larger winders, installed in your plant, without shipping the machine out.",
    blocks: [
      {
        body: [
          "If you own an older, larger winder that needs new electrical controls, CSI's on-site control system upgrade is the right fit. You get the upgrades without the cost and time of sending the machine out for a rebuild.",
          "CSI performs on-site control upgrades for GEC, Sano, Filmaster and Black Clausen winders. Ask about others. Typical turnaround is 3 to 4 weeks.",
        ],
      },
      { heading: "Typical upgrades", list: ["AC sensorless vector drives", "Allen-Bradley PLC controls", "Color touchscreen with manuals and troubleshooting screens", "Pneumatically controlled taper tension", "Remote serviceability"] },
      { heading: "Coreless winders too", body: ["The CSI Model 825 coreless winder is also offered as a retrofit system for other makers' winders."], cards: [{ title: "Coreless Winder 825", body: "New, retrofit or rebuild.", href: "/machines/coreless-winder-825" }] },
    ],
    sheets: [{ href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services" }],
    needs: ["Can bag machines and separators get controls-only upgrades too?", "A before and after photo of a control cabinet or touchscreen"],
  },
  {
    path: "rebuilds/loaner-program",
    title: "Rebuilding Loaner Program",
    eyebrow: "Rebuild services",
    summary: "Lease a loaner winder or bag machine for free while we rebuild yours, so your production floor stays up and running.",
    gallery: [im("rebuild-gec124-after", "Rebuilt dual turret winder", "Rebuilds come back like new")],
    blocks: [
      { body: ["A rebuild shouldn't stop your line. With CSI's Rebuilding Loaner Program you run a CSI loaner machine while yours is in our shop."] },
      { heading: "How it works", list: ["Free loaner winder or bag machine while we refurbish yours", "Typical turnaround: 8 to 12 weeks after we receive your machine and a purchase order", "Timing depends on loaner availability", "You cover round-trip shipping, set-up and any damage to the loaner"] },
    ],
    sheets: [{ href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services" }, { href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services" }],
    needs: ["Which loaner machines are available today (types and sizes)"],
  },

  // ---------- Add-ons ----------
  {
    path: "add-ons",
    title: "Add-ons and upgrades",
    eyebrow: "Add-ons",
    summary: "Options you can add to a new CSI machine, or to a machine you already run.",
    blocks: [{ cards: [
      { title: "Safety upgrades", body: "Photo eye curtains, guards, pull cords and safer transfers.", href: "/add-ons/safety-upgrades", image: "/images/bag-machine-clamshell-guard.webp" },
      { title: "Edge trimmers", body: "Edge trim for your winding line.", href: "/add-ons/edge-trimmers" },
      { title: "Slit sealers", body: "Slit seal units for CSI bag machines.", href: "/add-ons/slit-sealers" },
    ] }],
  },
  {
    path: "add-ons/safety-upgrades",
    title: "Safety upgrades",
    eyebrow: "Add-ons",
    summary: "Bring older machines up to today's safety standards, or add more protection to a new one.",
    gallery: [
      im("bag-machine-clamshell-guard", "Bag machine with clear clamshell guard", "Clamshell guard system"),
      im("bag-machine-clamshell-guard-3", "Clamshell guard, side view", "Clamshell guard system"),
      im("rebuild-gec124-rear-after", "Winder with emergency stop, pull cord and guarding", "Emergency stop and pull cord on a rebuilt winder"),
    ],
    blocks: [
      { body: ["Safety features CSI builds into its machines can also be added to machines already on your floor, on their own or as part of a rebuild."] },
      { heading: "Winders", list: ["Front photo eye curtain", "Rear safety guard", "Front guard", "Nip kick-out switch", "Emergency pull cord", "Low-torque spindle control and transfers", "Tailstock engagement check"] },
      { heading: "Bag machines and separators", list: ["Clamshell guard system", "Front and rear pull cords", "Additional stop buttons"] },
      { heading: "Coreless winders", list: ["Front and rear photo eye curtains", "Photo beam safety at the accumulator entrance", "Oversize roll safety shutdown"] },
    ],
    needs: ["Which makes and models you can retrofit", "Any standards you build to (for example UL, which is an option on the GEC 1008D rebuild)", "A short safety upgrade story for the case study"],
  },
  {
    path: "add-ons/edge-trimmers",
    title: "Edge trimmers",
    eyebrow: "Add-ons",
    summary: "Edge trim for your winding line.",
    blocks: [{ body: ["CSI builds trim winders alongside its turret winders, rewinders and unwinders. Call us to talk about edge trim for your line."] }],
    needs: ["What edge trimmers CSI offers and which machines they fit", "Key specs and options", "Photos"],
  },
  {
    path: "add-ons/slit-sealers",
    title: "Slit sealers",
    eyebrow: "Add-ons",
    summary: "A slit seal unit is an option on CSI bag machines, and slit sealer parts are available from CSI-Parts.",
    blocks: [{ body: ["The slit seal unit is an option on the CSI 1801 and 1801E bag machines. Replacement slit sealers are stocked at CSI-Parts."], cards: [
      { title: "Model 1801 bag machine", body: "Options include the slit seal unit.", href: "/machines/bag-machine-1801" },
      { title: "CSI-Parts", body: "Replacement slit sealers and parts.", href: "/parts" },
    ] }],
    needs: ["What the slit sealer does and which machines it fits besides CSI bag machines", "Photos"],
  },

  // ---------- Service ----------
  {
    path: "service",
    title: "Service",
    eyebrow: "Service",
    summary: "From start-up to years down the road, the team that built your machine helps keep it running.",
    blocks: [
      { body: ["CSI helps converting and packaging plants increase uptime and extend the life of their equipment, with field service, troubleshooting, repairs, rebuilds and preventative maintenance."], cards: [
        { title: "Start-ups", body: "Getting a new or rebuilt machine running on your floor.", href: "/service/start-ups" },
        { title: "Post-sales support", body: "Remote and on-site help, parts and maintenance.", href: "/service/post-sales-support" },
      ] },
    ],
  },
  {
    path: "service/start-ups",
    title: "Start-ups",
    eyebrow: "Service",
    summary: "Getting your new or rebuilt CSI machine running on your floor.",
    blocks: [{ body: ["Every CSI machine's touchscreen holds its electrical drawings, training videos and manuals, so your operators and maintenance team have what they need from day one."] }],
    needs: ["Is on-site installation and start-up included, or quoted separately?", "How long start-ups take and what operator training covers", "A photo of a start-up or training on site (no customer names or faces without permission)"],
  },
  {
    path: "service/post-sales-support",
    title: "Post-sales support",
    eyebrow: "Service",
    summary: "Remote and on-site help, parts and maintenance from the team that built your machine.",
    blocks: [
      { heading: "What we do", list: ["Remote service and support on equipped machines", "On-site mechanical and electrical troubleshooting", "Machine repairs and rebuilds", "Preventative maintenance", "24/7 online manuals and troubleshooting resources", "Replacement and custom parts through CSI-Parts"] },
      { heading: "Warranty", body: ["CSI machines and rebuilds carry a 1-year warranty on CSI parts, or the manufacturer's warranty on purchased components. The separator carries 24 months."] },
    ],
    needs: ["Support hours and how to reach service (phone, email)", "Service plans or contracts, if any", "Typical response time for on-site visits"],
  },

  // ---------- Parts ----------
  {
    path: "parts",
    title: "CSI-Parts",
    eyebrow: "Parts",
    summary: "Replacement parts for bag machines, winders, separators and other downstream converting equipment, made in the USA with a 1-year warranty.",
    blocks: [
      { body: ["CSI-Parts manufactures parts in-house and distributes OEM parts for many makes and models of bag machines, winders, separators and other downstream converting equipment. For hard-to-find or obsolete parts, we reverse-engineer and make them in-house."] },
      { heading: "Why buy parts from us", list: ["Made in the USA, with a 1-year warranty", "In-house reverse engineering and manufacturing for hard-to-find and obsolete parts", "20+ years of experience finding the right part", "A large inventory in stock, ready to ship to your plant", "A reply within 24 hours"] },
      { heading: "Seal bars", body: ["Use the Seal Bar Configurator on CSI-Parts.com to spec the seal bar you need."] },
    ],
    links: [{ label: "Shop CSI-Parts.com", href: "https://www.csi-parts.com", external: true }, { label: "Email parts@convertingsystems.com", href: "mailto:parts@convertingsystems.com", external: true }],
    needs: ["Confirm the seal bar claim for the banner: largest selection, and which ones ship same day", "Photos of seal bars and popular parts"],
  },

  // ---------- Case studies ----------
  {
    path: "case-studies",
    title: "Case studies",
    eyebrow: "Case studies",
    summary: "How CSI machines, rebuilds and upgrades work on real plant floors.",
    blocks: [{ cards: [
      { title: "Cantilevered Torque Winder", body: "CSI's newest machine in production.", href: "/case-studies/cantilevered-torque-winder", image: "/images/cantilevered-torque-winder.webp" },
      { title: "Safety upgrades", body: "Bringing older machines up to today's safety standards.", href: "/case-studies/safety-upgrades", image: "/images/bag-machine-clamshell-guard.webp" },
    ] }],
    needs: ["Topics for case studies 3 and 4"],
  },
  {
    path: "case-studies/cantilevered-torque-winder",
    title: "Cantilevered Torque Winder",
    eyebrow: "Case study",
    summary: "CSI's newest machine, in production.",
    gallery: [im("cantilevered-torque-winder", "CSI cantilevered torque winder")],
    blocks: [],
    needs: ["The customer (named with permission, or described: industry, size, region)", "The problem they had", "What CSI built", "Results with numbers if possible (speed, uptime, waste, payback)", "A quote from the customer and photos"],
  },
  {
    path: "case-studies/safety-upgrades",
    title: "Safety upgrades",
    eyebrow: "Case study",
    summary: "Bringing older machines up to today's safety standards.",
    gallery: [im("rebuild-gec124-rear-after", "Rebuilt winder with emergency stop and guarding")],
    blocks: [],
    needs: ["The customer (named with permission, or described)", "Which machines and what was unsafe before", "What CSI added", "Results and a customer quote", "Before and after photos"],
  },

  // ---------- Industries ----------
  {
    path: "industries",
    title: "Industries we serve",
    eyebrow: "Industries",
    summary: "CSI machines run in blown and cast film, paper and non-woven plants across the US and overseas.",
    blocks: [{ cards: [
      { title: "Blown film", body: "Turret winders, bag machines and separators for film lines.", href: "/industries/blown-film", image: "/images/dual-turret-winder-3001.webp" },
      { title: "Paper", body: "Winding and converting equipment for paper.", href: "/industries/paper" },
      { title: "Non-woven", body: "Winding and converting equipment for non-wovens.", href: "/industries/non-woven" },
    ] }],
    needs: ["The old site also lists cast film, packaging, converting, printing and steel. Keep any of those?"],
  },
  {
    path: "industries/blown-film",
    title: "Blown film",
    eyebrow: "Industries",
    summary: "Winders, bag machines, separators and parts for blown film lines.",
    blocks: [
      { body: ["CSI's dual and single turret winders are built for blown film lines, with automatic transfers, taper tension and roll diameters from 16\" to 40\". Downstream, CSI bag machines, separators and coreless winders turn film into finished product."], cards: [
        { title: "Dual turret winders", body: "24\" and 30\" roll diameters.", href: "/machines/dual-turret-winders" },
        { title: "Single turret winders", body: "16\" to 40\" roll diameters.", href: "/machines/single-turret-winders" },
        { title: "Bag machines", body: "±1/32\" length control, 130+ cycles a minute.", href: "/machines/bag-machines" },
      ] },
    ],
    needs: ["What blown film customers care about most, in Carrie's words", "Typical film types and widths you see"],
  },
  {
    path: "industries/paper",
    title: "Paper",
    eyebrow: "Industries",
    summary: "Winding and converting equipment for paper.",
    blocks: [{ body: ["Call us to talk about CSI equipment for your paper line."] }],
    needs: ["Which CSI machines and rebuilds suit paper", "Typical paper customers and applications", "Photos"],
  },
  {
    path: "industries/non-woven",
    title: "Non-woven",
    eyebrow: "Industries",
    summary: "Winding and converting equipment for non-wovens.",
    blocks: [{ body: ["Call us to talk about CSI equipment for your non-woven line."] }],
    needs: ["Which CSI machines and rebuilds suit non-wovens", "Typical non-woven customers and applications", "Photos"],
  },

  // ---------- About ----------
  {
    path: "about",
    title: "About Converting Systems",
    eyebrow: "About",
    summary: "Converting Systems Inc. builds, rebuilds and supports plastics converting machinery from Schaumburg, Illinois.",
    gallery: [im("rebuild-gec1008-after", "A rebuilt winder on the CSI shop floor")],
    blocks: [
      { body: [
        "Converting Systems Inc. (CSI) supplies converting equipment, replacement parts and field service to manufacturers across North America. We help packaging and converting companies increase uptime, improve production efficiency and extend the life of their equipment.",
        "We build new winders, bag machines and separators; rebuild and upgrade older machines, ours and other makes; and through CSI-Parts we make and stock the parts that keep it all running. Customers in blown and cast film, packaging, converting and printing run CSI machines throughout the US and overseas.",
      ] },
      { heading: "Visit us", body: ["1045 E. Remington Road, Schaumburg, IL 60173. Phone 847-519-0232, fax 847-519-0241."] },
    ],
    needs: ["Year CSI was founded and a few lines of history", "Team or shop photos (with permission)", "Anything you are proud of: machines in the field, countries, longest-serving customers"],
  },
];

export const getPage = (path: string) => pages.find((p) => p.path === path);
export const sectionPaths = (section: string) => pages.filter((p) => p.path.startsWith(section + "/")).map((p) => p.path.split("/")[1]);
