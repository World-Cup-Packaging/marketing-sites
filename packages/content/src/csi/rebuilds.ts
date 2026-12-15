// The rebuilds overview page (/rebuilds). The site falls back to this when the editor
// isn't set up, and the editor's "Load starting content" button copies it in.
import type { GalleryImage } from "@sites/ui";
import type { Seo, Shot } from "./pages";

type TitleBody = { title: string; body: string };
type Sheet = { href: string; title: string };

export type RebuildsContent = {
  title: string;
  summary: string;
  steps: TitleBody[];
  cardsHeading: string;
  subpages: (TitleBody & { href: string })[];
  beforeAfter: { eyebrow: string; heading: string; body: string; sets: { title: string; views: { label: string; before: Shot; after: Shot }[] }[] };
  services: { eyebrow: string; heading: string; items: (TitleBody & { note?: string; sheet?: Sheet })[] };
  loaner: { eyebrow: string; heading: string; body: string; facts: TitleBody[] };
  /** "Featured rebuild". In the note, [link text](/web-address) becomes a link. */
  featured: { eyebrow: string; heading: string; body: string[]; note: string; gallery: GalleryImage[]; sheet?: Sheet; columns: { title: string; items: string[] }[] };
  cta: { title: string; body: string; button: string };
  seo?: Seo;
};

const shot = (file: string, alt: string): Shot => ({ src: `/images/${file}.webp`, alt });

export const rebuildsDescription =
  "Rebuilds of winders, bag machines and other plastics converting equipment: new wear parts, updated controls and safety, back to work for a fraction of the cost of new.";

export const rebuilds: RebuildsContent = {
  title: "Same machine. Years more life.",
  summary: "Rebuilding a proven machine often costs far less than buying new. We rebuild CSI equipment and other makes.",
  steps: [
    { title: "Inspect", body: "We look at your machine, in your plant or ours, and tell you what it needs." },
    { title: "Strip and rebuild", body: "Worn parts are replaced or re-made, and the machine is cleaned and repainted." },
    { title: "Upgrade", body: "Controls and safety are brought up to today's standards." },
    { title: "Back to work", body: "It ships back ready to run, with parts and service from the same team." },
  ],
  cardsHeading: "Rebuild services",
  subpages: [
    { title: "Winders", body: "Complete tear-downs to drive-only rebuilds, GEC, Sano and more.", href: "/rebuilds/winders" },
    { title: "Bag machines", body: "Servo conversions and upgrades for Gloucester, J&C, Samtech, Gamma and CSI.", href: "/rebuilds/bag-machines" },
    { title: "Separators", body: "Older separators brought back to like-new.", href: "/rebuilds/separators" },
    { title: "Controls only", body: "New controls installed in your plant, typically in 3 to 4 weeks.", href: "/rebuilds/controls" },
    { title: "Loaner Program", body: "Run a free loaner while we rebuild yours.", href: "/rebuilds/loaner-program" },
  ],
  beforeAfter: {
    eyebrow: "Before and after",
    heading: "See the difference",
    body: "Real machines we rebuilt, as they arrived and as they left.",
    sets: [
      {
        title: "GEC dual turret winder",
        views: [
          { label: "Front", before: shot("rebuild-gec124-before", "GEC dual turret winder before rebuild, front"), after: shot("rebuild-gec124-after", "GEC dual turret winder after rebuild, front") },
          { label: "Rear", before: shot("rebuild-gec124-rear-before", "GEC dual turret winder before rebuild, rear"), after: shot("rebuild-gec124-rear-after", "GEC dual turret winder after rebuild, rear") },
        ],
      },
      {
        title: "GEC 1008 winder",
        views: [
          { label: "Front", before: shot("rebuild-gec1008-before", "GEC 1008 winder before rebuild"), after: shot("rebuild-gec1008-after", "GEC 1008 winder after rebuild") },
        ],
      },
      {
        title: "Bag separator",
        views: [
          { label: "Front", before: shot("rebuild-separator-before", "Bag separator before rebuild, front"), after: shot("rebuild-separator-after", "Bag separator after rebuild, front") },
          { label: "Rear", before: shot("rebuild-separator-rear-before", "Bag separator before rebuild, rear"), after: shot("rebuild-separator-rear-after", "Bag separator after rebuild, rear") },
        ],
      },
    ],
  },
  services: {
    eyebrow: "What we rebuild",
    heading: "Rebuilds, upgrades and migrations",
    items: [
      {
        title: "Winder rebuilds",
        body: "Any level of rebuild, from a complete tear-down to drive systems only, upgraded to today's standards and backed by a new warranty. Typical rebuilds add AC sensorless vector drives, Allen-Bradley PLC controls with a color touchscreen, pneumatically controlled taper tension and more.",
        note: "Past rebuilds include GEC 1008, GEC 123 and GEC 318 dual turret winders, CMD, Cooper and Sano winders.",
        sheet: { href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services" },
      },
      {
        title: "On-site control upgrades",
        body: "Own a larger winder that needs new electrical controls? We upgrade the control system in your plant, without the cost and time of shipping the machine out. We do this for GEC, Sano, Filmaster and Black Clausen winders, and can look at others.",
        note: "Typical turnaround: 3 to 4 weeks.",
      },
      {
        title: "Bag machine rebuilds",
        body: "Improve the performance and safety of older bag machines, from a full servo replacement of a hydraulic system to a simple upgrade. We rebuild inline shuttle, bottom seal, sideweld and wicketer machines from Gloucester, J&C, Samtech, Gamma and others.",
        note: "You get cleaner running, more accurate bag length, a 1-year or manufacturer's warranty and 24/7 online manuals and troubleshooting.",
        sheet: { href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services" },
      },
      {
        title: "Older CSI bag machines",
        body: "For first and second generation CSI bag machines we offer migration packages. Package 1 is all new electronics. Package 2 is all new electronics and gear boxes.",
        note: "Our suggestion: modernize one machine now, then keep the old parts as spares for your other machines.",
      },
    ],
  },
  loaner: {
    eyebrow: "Rebuilding Loaner Program",
    heading: "Keep running while we rebuild yours",
    body: "Lease a loaner winder or bag machine for free while we refurbish your older machine, so your production floor stays up and running.",
    facts: [
      { title: "8 to 12 weeks", body: "Typical turnaround once we have your machine and a purchase order." },
      { title: "No loaner fee", body: "You cover round-trip shipping, set-up and any damage to the loaner. Timing depends on loaner availability." },
    ],
  },
  featured: {
    eyebrow: "Featured rebuild",
    heading: "GEC 1008D winder rebuild",
    body: [
      "Extend the life of your GEC 1008D. CSI has rebuilt older plastics machinery to like-new condition for almost 20 years, upgrading every electrical and mechanical component to today's standards.",
      "A new controls package and a large color touchscreen give operators training videos, manuals, electrical schematics, troubleshooting screens, recipe storage, trending and all calibration in one place.",
    ],
    note: "Every rebuild comes with a full 1-year or manufacturer's warranty on all components. Prefer new? See the [Model 3011D](/machines/dual-turret-winder-3011d), the upgraded alternative to a 1008D.",
    gallery: [
      { src: "/images/rebuild-gec1008d-cutout.webp", alt: "GEC 1008D winder after a full CSI rebuild", caption: "GEC 1008D after a CSI rebuild" },
      { src: "/images/rebuild-gec1008-after.webp", alt: "GEC 1008 winder after rebuild in the CSI shop", caption: "After: in the CSI shop" },
      { src: "/images/rebuild-gec1008-before.webp", alt: "GEC 1008 winder before rebuild", caption: "Before: as it arrived" },
      { src: "/images/rebuild-gec1008-rear-before.webp", alt: "GEC 1008 winder before rebuild, rear", caption: "Before: rear view" },
    ],
    sheet: { href: "/spec-sheets/csi-gec-1008d-rebuild.pdf", title: "GEC 1008D rebuild spec sheet" },
    columns: [
      { title: "Electrical", items: ["Latest ABB AC drives with load cell feedback", "Allen-Bradley PLC", "No custom component cards (100% digital)", "12\" color touchscreen", "Full Ethernet communication", "Remote serviceability", "New sensors, switches, slip rings and static transfer system", "Auto transfer, forward and reverse", "Electronic taper tension"] },
      { title: "Mechanical", items: ["New pneumatic components (valves, gauges, actuators, tubing, rodless cylinders)", "New bearings, motors and belts", "Gearboxes refurbished or replaced as needed", "Idler rolls polished, nip rollers resurfaced, enclosures refurbished", "New paint", "Full inspection of wear parts (chucks, air shafts, bowed rolls, pulleys, gears)"] },
      { title: "Safety", items: ["Updated front photo eye curtain", "Rear safety guard", "Nip kick-out switch", "Emergency pull cord", "Low-torque manual transfers", "Tailstock engagement check"] },
      { title: "Options", items: ["UL certification", "Shaftless winding configuration", "Multilingual displays", "High speed package up to 1,000 FPM"] },
    ],
  },
  cta: {
    title: "Have a machine that needs work?",
    body: "Tell us the make and model and what it does today. We will call you to talk it through.",
    button: "Get a quote",
  },
};
