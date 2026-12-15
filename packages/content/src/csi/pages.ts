// Text pages for the CSI site, laid out to match Carrie's "Landing Pages" list.
// Written from CSI's spec sheets, convertingsystems.com and csi-parts.com.
// `needs` lists what Carrie still has to supply; it shows as a dashed box until filled in.
import { privacyPolicy } from "@sites/data";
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

/** Optional "Search & sharing" overrides set in the editor. Blank = use the page's own title, summary and photo. */
export type Seo = { title?: string; description?: string; image?: string };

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
  seo?: Seo;
};

// Draft privacy policy and disclaimer (shared wording in packages/data/src/privacy.ts), in CSI's own name.
const privacy = privacyPolicy({
  name: "Converting Systems",
  legalName: "Converting Systems Inc.",
  url: "https://www.convertingsystems.com",
  phone: "847-519-0232",
  email: "sales@convertingsystems.com",
  address: { street: "1045 E. Remington Road", city: "Schaumburg", region: "IL", zip: "60173" },
  formAsks: "the machine or service you need and the make and model you run now",
  alsoCovers: ["www.csi-parts.com"],
  trademarks: ['"Gloucester" and "Gloucester Engineering" are trademarks of Gloucester Engineering Co., Inc. Other product names mentioned on this site belong to their owners.'],
});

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
      {
        heading: "Before and after",
        body: ["A worn bag machine as it arrived, and the same machine after CSI rebuilt it to Model 1801E standard."],
        beforeAfter: [
          { before: s("rebuild-1801e-before", "Worn bag machine before rebuild, front"), after: s("bag-machine-1801e-front", "Model 1801E bag machine after rebuild"), caption: "Front view" },
          { before: s("rebuild-1801e-rear-before", "Worn bag machine before rebuild, rear"), after: s("bag-machine-1801e-rear", "Model 1801E bag machine after rebuild, rear"), caption: "Rear view" },
        ],
      },
      { heading: "Keep running while we work", body: ["Lease a loaner bag machine for free while we rebuild yours."], cards: [{ title: "Rebuilding Loaner Program", body: "Typical turnaround 8 to 12 weeks.", href: "/rebuilds/loaner-program" }] },
    ],
    sheets: [{ href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services" }],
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
      { heading: "What a separator rebuild includes", list: ["We strip the machine down to the frame", "Good parts are reused, worn and damaged parts are replaced", "CSI parts are added where they improve the machine", "Everything is cleaned and repainted", "The separator is tested in our shop before it ships"] },
      { body: ["The CSI separator is offered new or as a complete rebuild of your older separator. It shares many components with CSI bag machines, winders and unwinders, so parts and service come from the same team."], cards: [{ title: "New CSI separator", body: "Specs, photos and the spec sheet.", href: "/machines/bag-separator" }] },
    ],
    needs: ["Which makes you rebuild besides CSI"],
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
      { heading: "Available now", body: ["A wide-web bag machine loaner is in our shop and ready to ship. Call or request a quote to check sizes and dates for your rebuild."] },
    ],
    sheets: [{ href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services" }, { href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services" }],
    needs: ["Confirm the width of the bag machine loaner in the shop (60\" or 70\")"],
  },

  // ---------- Add-ons ----------
  {
    path: "add-ons",
    title: "Add-ons and upgrades",
    eyebrow: "Add-ons",
    summary: "Options you can add to a new CSI machine, or to a machine you already run.",
    blocks: [{ cards: [
      { title: "Safety upgrades", body: "Photo eye curtains, guards, pull cords and safer transfers.", href: "/add-ons/safety-upgrades", image: "/images/bag-machine-clamshell-guard.webp" },
      { title: "Edge trimmers and bleeders", body: "Clean roll edges and separated bags, with one- and two-blade units.", href: "/add-ons/edge-trimmers", image: "/images/edge-trim.webp" },
      { title: "Slit sealers", body: "Heat cuts and seals the film in one step.", href: "/add-ons/slit-sealers", image: "/images/slit-sealer.webp" },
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
      im("cantilevered-torque-winder-guarding", "Cantilevered torque winder with full yellow safety enclosure", "Full enclosure on a Cantilevered Torque Winder"),
      im("bag-machine-led-windows", "Bag machine cabinet doors with lit viewing windows", "Light-up cabinet windows on a bag machine"),
      im("bag-machine-led-windows-2", "Bag machine cabinet with lit viewing windows, second view", "Light-up cabinet windows"),
      im("dual-turret-winder-3011d-front", "Dual turret winder with yellow safety gates", "Safety gates on a dual turret winder"),
    ],
    blocks: [
      { body: ["Safety features CSI builds into its machines can also be added to machines already on your floor, on their own or as part of a rebuild."] },
      { heading: "Upgrades we add most often", list: ["Full safety enclosures for Cantilevered Torque Winders", "Gearbox covers for Cantilevered Torque Winders", "Light-up viewing windows in bag machine cabinet doors, so operators can check the drives without opening a door", "Photo beam safety curtains in several styles", "Guarding for coreless winders"] },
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
    summary: "Edge trim units for straight roll edges, and bleeder units that separate bags, built in-house by CSI.",
    gallery: [
      im("edge-trim", "CSI edge trim unit", "Edge trim unit"),
      im("edge-trim-2", "CSI edge trim unit, top view", "Edge trim unit"),
      im("bleed-trim", "CSI bleeder trim unit", "Bleeder unit"),
      im("bleed-trim-2", "CSI bleeder trim unit, top view", "Bleeder unit"),
    ],
    blocks: [
      { heading: "Edge trim", body: ["An edge trim unit cuts the edges of the film with a single blade, so the finished roll has a clean, straight edge."] },
      { heading: "Bleeders", body: ["A bleeder uses two blades to separate the bags. One blade cuts the side of one bag while the other cuts the matching side of the next, and the outer edges finish the remaining sides."] },
      { body: ["CSI also builds trim winders alongside its turret winders, rewinders and unwinders. Call us to talk about trim for your line."] },
    ],
    needs: ["Which machines the edge trim and bleeder units fit, and key specs"],
  },
  {
    path: "add-ons/slit-sealers",
    title: "Slit sealers",
    eyebrow: "Add-ons",
    summary: "A slit sealer uses heat to cut the film and seal the cut edge in one step. It is an option on CSI bag machines, and parts are available from CSI-Parts.",
    gallery: [
      im("slit-sealer", "CSI slit sealer unit", "Slit sealer"),
      im("slit-sealer-controller", "Slit sealer controller with amp meter", "Controller with amp meter"),
      im("slit-sealer-front", "CSI slit seal system, front view", "Slit seal system"),
      im("slit-sealer-angle", "CSI slit seal system, angled view", "Slit seal system"),
    ],
    blocks: [{ body: ["A heated element cuts the film, and the hot plastic seals the edge right after the cut. Each unit comes with its own controller and amp meter so operators can set the heat for the film.", "The slit seal unit is an option on the CSI 1801 and 1801E bag machines. Replacement slit sealers are stocked at CSI-Parts."], cards: [
      { title: "Model 1801 bag machine", body: "Options include the slit seal unit.", href: "/machines/bag-machine-1801" },
      { title: "CSI-Parts", body: "Replacement slit sealers and parts.", href: "/parts" },
    ] }],
    needs: ["Which machines the slit sealer fits besides CSI bag machines"],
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
    blocks: [
      { body: ["CSI offers on-site start-up and support. A CSI specialist comes to your plant to get the machine running, troubleshoot and diagnose any issues."] },
      { heading: "How a winder start-up works", list: [
        "Pre-start-up: we walk through your winder's specs with you, including speed and suggested factory settings",
        "Start-up: a CSI technician spends two days on site",
        "Acceptance test: we run the winder with your maintenance team, operators and staff",
        "Follow-up: we check in after one week, 30 days and six months to make sure everything runs right",
      ] },
      { body: ["Every CSI machine's touchscreen also holds its electrical drawings, training videos and manuals, so your operators and maintenance team have what they need from day one."] },
    ],
    needs: ["Is start-up included in the machine price, or quoted separately?", "How start-ups work for bag machines and separators", "A photo of a start-up or training on site (no customer names or faces without permission)"],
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
      { heading: "Seal bars", body: ["CSI-Parts carries a large selection of seal bars, and many ship next day. Use the Seal Bar Configurator on CSI-Parts.com to spec the one you need."] },
    ],
    links: [{ label: "Shop CSI-Parts.com", href: "https://www.csi-parts.com", external: true }, { label: "Email parts@convertingsystems.com", href: "mailto:parts@convertingsystems.com", external: true }],
    needs: ["Can we say \"largest selection\" of seal bars?", "Photos of seal bars and popular parts"],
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
    needs: ["Write-ups for two more stories. Topics the CSI team suggested: auto cut systems, rebuilds of non-standard machines, 825 Sprinter rebuilds, one-off winders, dual-head bag machines, budget winders attached to bag machines, hole punches on bag machines, budget winders with a drop-in shaft, and the eagle claw shaftless option"],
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

  // ---------- Privacy (linked from the footer) ----------
  {
    path: "privacy",
    title: privacy.title,
    eyebrow: "Legal",
    summary: `${privacy.summary} Last updated ${privacy.updated}.`,
    blocks: privacy.sections.map((x) => ({ heading: x.heading, body: x.body, list: x.list })),
    needs: privacy.toReview,
    cta: { title: "Questions about your information?", body: "Call or email us and we will help." },
  },
];

export const getPage = (path: string) => pages.find((p) => p.path === path);
export const sectionPaths = (section: string) => pages.filter((p) => p.path.startsWith(section + "/")).map((p) => p.path.split("/")[1]);
