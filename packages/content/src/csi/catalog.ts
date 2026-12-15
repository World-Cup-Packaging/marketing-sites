// CSI machine catalog, written from CSI's own spec sheets (the PDFs in public/spec-sheets).
// No prices: every machine is quoted to order.
// This is the starting content. Once the editor (apps/cms) is set up, CSI edits it there
// and the site reads the editor; this file is then only the backup if the editor is down.
import type { GalleryImage } from "@sites/ui";
import type { Seo } from "./pages";

export type Spec = { label: string; value: string };

export type Machine = {
  slug: string;
  name: string;
  model: string;
  /** Group on the machines page, e.g. "Winders". */
  family: string;
  type: string;
  summary: string;
  intro: string[];
  offeredAs: string;
  keySpecs: { big: string; small: string }[];
  standard: string[];
  options: string[];
  safety: string[];
  specs: Spec[];
  footprint: Spec[];
  footprintNote?: string;
  images: GalleryImage[];
  sheet?: { href: string; title: string };
  related: string[];
  seo?: Seo;
};

const img = (file: string, alt: string, caption?: string): GalleryImage => ({ src: `/images/${file}.webp`, alt, caption });
const sheet = (file: string, title: string) => ({ href: `/spec-sheets/${file}.pdf`, title });
const footprintRule = "Footprint = (layflat + overhang) x depth.";

const dtwSafety = ["Front photo eye curtain", "Rear safety guard", "Nip kick-out switch", "Emergency pull cord", "Low-torque spindle control", "Auto transfer", "Manual transfer built-in safety", "Tailstock engagement check"];

export const machines: Machine[] = [
  {
    slug: "dual-turret-winder-2401",
    name: "24\" Dual Turret Winder",
    model: "Model 2401",
    family: "Winders",
    type: "Dual turret winder",
    summary: "Built for small roll diameters and bottom-of-roll (B.O.R.) work, with optional shaftless winding for quick roll changes.",
    intro: [
      "Developed for small roll diameter and B.O.R. applications, the 2401 Dual Turret Winder features CSI's optional shaftless winding technology for quick, easy roll changes.",
      "Only one operator is needed to run it.",
    ],
    offeredAs: "Offered as a new machine, or as a complete rebuild of your older winder to like-new condition. Ask about our Rebuilding Loaner Program to keep your line running.",
    keySpecs: [{ big: "24\"", small: "Max roll diameter" }, { big: "124\"", small: "Max layflat" }, { big: "1 operator", small: "Roll changes" }],
    standard: [
      "Auto transfer (forward direction)",
      "Electronic taper tension",
      "Dancer-controlled AC vector spindle and nip drives",
      "100% digital, with no potentiometers to adjust",
      "Touchscreen access to electrical drawings, training videos and manuals",
      "1-year or manufacturer's warranty",
    ],
    options: ["Flying knife with static transfer", "Shaftless winding configuration", "Remote serviceability", "Multilingual displays", "B.O.R. mode"],
    safety: dtwSafety,
    specs: [{ label: "Roll diameter", value: "Up to 24\"" }, { label: "Max layflat", value: "124\"" }],
    footprint: [{ label: "Layflats", value: "64\" to 124\" (10\" steps)" }, { label: "Overhang / cabinets", value: "71\"" }, { label: "Depth", value: "95\"" }, { label: "Height", value: "94\"" }],
    footprintNote: footprintRule,
    images: [img("dual-turret-winder-2401", "CSI model 2401 24-inch dual turret winder")],
    sheet: sheet("csi-dual-turret-winder-2401", "Model 2401 spec sheet"),
    related: ["dual-turret-winder-3001", "dual-turret-winder-3011d", "single-turret-winder-1900"],
  },
  {
    slug: "dual-turret-winder-3001",
    name: "30\" Dual Turret Winder",
    model: "Model 3001",
    family: "Winders",
    type: "Dual turret winder",
    summary: "A large-diameter, fully PLC-controlled blown film winder with automatic transfers, 30\" rolls and layflats to 104\".",
    intro: [
      "Whether you are ramping up production or upgrading what you have, this large-diameter, fully PLC-controlled dual turret blown film winder is built to meet and exceed your needs.",
      "It runs at a range of speeds, winds rolls up to 30\" in diameter with automatic film transfers, and handles layflats to 104\". Ask about larger layflats.",
    ],
    offeredAs: "Offered as a new machine, or as a complete rebuild of your older winder to like-new condition. Ask about our Rebuilding Loaner Program to keep your line running.",
    keySpecs: [{ big: "30\"", small: "Roll diameter" }, { big: "104\"", small: "Max layflat (standard)" }, { big: "1,000 FPM", small: "With high speed package" }],
    standard: [
      "Auto transfer (forward direction)",
      "Electronic taper tension",
      "Dancer-controlled AC vector spindle and nip drives",
      "100% digital, with no potentiometers to adjust",
      "Touchscreen access to electrical drawings, training videos and manuals",
      "1-year or manufacturer's warranty",
    ],
    options: ["Flying knife with static transfer", "Shaftless winding configuration", "Remote serviceability", "Multilingual displays", "B.O.R. mode", "High speed package (up to 1,000 FPM)"],
    safety: dtwSafety,
    specs: [{ label: "Roll diameter", value: "30\"" }, { label: "Max layflat", value: "104\" standard (larger on request)" }, { label: "Speed", value: "Up to 1,000 FPM with high speed package" }],
    footprint: [{ label: "Layflats", value: "64\" to 104\" (10\" steps)" }, { label: "Overhang / cabinets", value: "71\"" }, { label: "Depth", value: "95\"" }, { label: "Height", value: "94\"" }],
    footprintNote: footprintRule,
    images: [
      img("dual-turret-winder-3001-front", "CSI model 3001 dual turret winder on the CSI shop floor"),
      img("dual-turret-winder-3001-front-2", "CSI model 3001 dual turret winder, front view"),
      img("dual-turret-winder-3001", "CSI model 3001 30-inch dual turret winder"),
    ],
    sheet: sheet("csi-dual-turret-winder-3001", "Model 3001 spec sheet"),
    related: ["dual-turret-winder-3011d", "dual-turret-winder-2401", "single-turret-winder-4001"],
  },
  {
    slug: "dual-turret-winder-3011d",
    name: "30\" Dual Turret Winder",
    model: "Model 3011D",
    family: "Winders",
    type: "Dual turret winder",
    summary: "CSI's newest 30\" dual turret winder: everything in the 3001, plus ABB drives with load cell feedback, two-way auto transfer and linear lay-on.",
    intro: [
      "CSI's newest 30\" diameter, fully PLC-controlled dual turret winder takes the popular 3001 and adds a set of upgrades: ABB AC drives with load cell feedback, auto transfer in both directions, linear lay-on for precise edge winding, tapered lay-on pressure, automatic tailstock extension on index, and a touchscreen in English, Spanish and French.",
      "The 3011D is the fully upgraded alternative to a GEC 1008D winder. If you have an older 1008D on your floor, CSI can also rebuild it to like-new condition with a new warranty.",
    ],
    offeredAs: "Offered as a new machine. Have a GEC 1008D? See our 1008D rebuild on the rebuilds page.",
    keySpecs: [{ big: "30\"", small: "Roll diameter" }, { big: "104\"", small: "Max layflat (standard)" }, { big: "3 languages", small: "English, Spanish, French" }],
    standard: [
      "Latest ABB AC drive technology with load cell feedback",
      "Linear lay-on for precision edge winding",
      "Auto transfer, forward and reverse",
      "Electronic taper tension",
      "Dancer-controlled AC vector spindle and nip drives",
      "Tapered lay-on pressure",
      "Automatic tailstock extension upon index",
      "100% digital, with no potentiometers to adjust",
      "Touchscreen access to electrical drawings, training videos and manuals",
      "1-year or manufacturer's warranty",
    ],
    options: ["Flying knife with static transfer", "Shaftless winding configuration", "Remote serviceability", "Multilingual displays"],
    safety: ["Front photo eye curtain", "Rear safety guard", "Nip kick-out switch", "Emergency pull cord", "Low-torque spindle control", "Auto transfer", "Automatic tailstock extension"],
    specs: [{ label: "Roll diameter", value: "30\"" }, { label: "Max layflat", value: "104\" standard" }, { label: "Drives", value: "ABB AC with load cell feedback" }, { label: "Touchscreen languages", value: "English, Spanish, French" }],
    footprint: [{ label: "Layflats", value: "54\" to 104\" (10\" steps)" }, { label: "Overhang / cabinets", value: "71\"" }, { label: "Depth", value: "95\"" }, { label: "Height", value: "94\" to 108\"" }],
    footprintNote: footprintRule,
    images: [
      img("dual-turret-winder-3011d-front", "CSI model 3011D dual turret winder with yellow safety gates"),
      img("dual-turret-winder-3011d", "CSI model 3011D 30-inch dual turret winder"),
    ],
    sheet: sheet("csi-dual-turret-winder-3011d", "Model 3011D spec sheet"),
    related: ["dual-turret-winder-3001", "dual-turret-winder-2401", "single-turret-winder-4001"],
  },
  {
    slug: "single-turret-winder-4001",
    name: "40\" Single Turret Winder",
    model: "Model 4001",
    family: "Winders",
    type: "Single turret winder",
    summary: "A large-diameter, fully PLC-controlled single turret winder for rolls up to 40\", with automatic film transfers.",
    intro: [
      "Whether you are ramping up production or upgrading what you have, this large-diameter, fully PLC-controlled single turret winder runs at a range of speeds and winds rolls up to 40\" in diameter.",
      "It has automatic film transfers and handles layflats up to 74\". Larger sizes are available.",
    ],
    offeredAs: "Offered as a new machine. Not ready to replace your winder? Our rebuilding program brings older winders back to like-new condition with a full warranty.",
    keySpecs: [{ big: "40\"", small: "Roll diameter" }, { big: "74\"", small: "Max layflat (larger available)" }, { big: "1,000 FPM", small: "With high speed package" }],
    standard: [
      "Dancer or load cell controlled AC vector spindle and nip drives",
      "Linear lay-on",
      "Air turning bars",
      "Safety chucks (tapered available)",
      "Electronic taper tension",
      "100% digital, with no potentiometers to adjust",
      "Touchscreen access to resources",
      "1-year or manufacturer's warranty on components",
    ],
    options: ["Flying knife with static transfer", "Shaftless winding configuration", "Remote serviceability", "Multilingual displays", "High speed package (up to 1,000 FPM)", "Auto transfer"],
    safety: ["Front guard", "Front photo eye curtain", "Rear safety guard", "Nip kick-out switch", "Emergency pull cord", "Low-torque spindle control"],
    specs: [{ label: "Roll diameter", value: "40\"" }, { label: "Max layflat", value: "74\" (larger available)" }],
    footprint: [{ label: "Layflats", value: "64\" to 74\"" }, { label: "Overhang / cabinets", value: "73\"" }, { label: "Depth", value: "113\" (140\" with front safety guard)" }, { label: "Height", value: "81\"" }],
    footprintNote: footprintRule,
    images: [
      img("single-turret-winder-4001-front", "CSI model 4001 single turret winder, front view"),
      img("single-turret-winder-4001-rear", "CSI model 4001 single turret winder, rear view"),
      img("single-turret-winder-4001", "CSI model 4001 40-inch single turret winder"),
    ],
    sheet: sheet("csi-single-turret-winder-4001", "Model 4001 spec sheet"),
    related: ["single-turret-winder-1900", "dual-turret-winder-3001", "dual-turret-winder-3011d"],
  },
  {
    slug: "single-turret-winder-1900",
    name: "16\" Single Turret Winder",
    model: "Models 1900 and 1900SO",
    family: "Winders",
    type: "Single turret winder",
    summary: "A small-diameter single turret winder with B.O.R. mode and automatic bag transfers. The 1900SO adds a swing-out shaft for fast roll changes.",
    intro: [
      "CSI builds two versions of this small-diameter single turret winder: the 1900 with a drop-in air shaft, and the 1900SO with a swing-out shaft for quick, easy roll changes.",
      "Key features include B.O.R. mode and automatic bag transfers. Push-button shaft inflate and deflate cuts roll change time, and an air pressure test of tailstock engagement makes sure the swing-out shaft is secured before any change-over is allowed. Rolls up to 16\" in diameter, layflats up to 84\".",
    ],
    offeredAs: "Offered as new machines. Not ready to replace your winder? Our rebuilding program brings older winders back to like-new condition with a full warranty.",
    keySpecs: [{ big: "16\"", small: "Roll diameter" }, { big: "84\"", small: "Max layflat" }, { big: "3\" & 6\"", small: "Core sizes" }],
    standard: [
      "Dancer tension control",
      "AC sensorless vector drives",
      "Allen-Bradley Micrologix control platform",
      "Forward and reverse wind with 3\" and 6\" cores",
      "Remote service and support",
      "1-year or manufacturer's warranty on components",
    ],
    options: ["Auto transfer (forward direction)", "Differential winding shafts", "Bowed roll", "Nip station", "Larger 12\" touchscreen"],
    safety: ["Front photo eye curtain (with auto transfer)", "Nip kick-out switch", "Emergency pull cord", "Low-torque transfers on spindle", "Tailstock engagement check"],
    specs: [{ label: "Roll diameter", value: "16\"" }, { label: "Max layflat", value: "84\"" }, { label: "Power", value: "480 VAC" }, { label: "Air", value: "80 PSI" }],
    footprint: [{ label: "Layflats", value: "54\" to 84\"" }, { label: "Overhang / cabinets", value: "62\"" }, { label: "Depth", value: "82\"" }, { label: "Height", value: "75\"" }],
    footprintNote: footprintRule,
    images: [
      img("single-turret-winder-1900", "CSI model 1900SO single turret winder with swing-out shaft"),
      img("single-turret-winder-1900-2", "CSI 1900 single turret winder, three-quarter view"),
      img("single-turret-winder-1900-3", "CSI 1900 single turret winder, front view"),
    ],
    sheet: sheet("csi-single-turret-winder-1900", "Models 1900 and 1900SO spec sheet"),
    related: ["single-turret-winder-4001", "budget-winders", "dual-turret-winder-2401"],
  },
  {
    slug: "budget-winders",
    name: "Budget Winders",
    model: "Standard and Cantilevered",
    family: "Winders",
    type: "Budget winder",
    summary: "Simple, affordable winders for 18\" rolls. The Standard handles layflats from 30\" to 100\"; the compact Cantilevered fits 30\" to 40\".",
    intro: [
      "CSI's budget winders come in two versions that share the same core: 18\" roll diameter, 1.5\" and 3\" cores, line speeds to 300 FPM, AC inverter-duty drive, pneumatic dancer control and forward or reverse winding.",
      "The Standard Budget Winder handles layflats from 30\" to 100\". The Cantilevered Budget Winder is a compact version for layflats from 30\" to 40\".",
    ],
    offeredAs: "Offered as new machines, built to your line.",
    keySpecs: [{ big: "18\"", small: "Roll diameter" }, { big: "300 FPM", small: "Line speed (others available)" }, { big: "30\"–100\"", small: "Layflat range" }],
    standard: [
      "Roll diameter 18\"",
      "Core sizes 1.5\" and 3\"",
      "AC inverter-duty drive motor",
      "Pneumatic dancer position control",
      "Manual transfer",
      "Forward and reverse wind",
      "1-year or manufacturer's warranty on components",
    ],
    options: ["Low-torque transfer mode", "Bag / feet counter", "In-feed torque nip roll assembly", "Lead screw spindle adjustment (Standard only)"],
    safety: ["Low-torque transfer", "E-stop trip cord"],
    specs: [{ label: "Roll diameter", value: "18\"" }, { label: "Core sizes", value: "1.5\" and 3\"" }, { label: "Line speed", value: "300 FPM (others available)" }, { label: "Power", value: "240 VAC or 480 VAC 3-phase" }, { label: "Transfer", value: "Manual" }],
    footprint: [
      { label: "Standard: layflat", value: "30\" to 100\"" }, { label: "Standard: overhang / depth / height", value: "32\" / 36\" / 69\"" },
      { label: "Cantilevered: layflat", value: "30\" to 40\"" }, { label: "Cantilevered: overhang / depth / height", value: "21\" / 30\" / 54\"" },
    ],
    footprintNote: footprintRule,
    images: [
      img("budget-winder-cantilevered", "New CSI cantilevered budget winder", "Cantilevered Budget Winder"),
      img("budget-winder-cantilevered-2", "Cantilevered budget winder control cabinet", "Cantilevered: control cabinet side"),
      img("budget-winder-cantilevered-3", "Cantilevered budget winder from the operator side", "Cantilevered: operator side"),
      img("budget-winder-cantilevered-cutout", "CSI cantilevered budget winder", "Cantilevered Budget Winder"),
      img("budget-winder-standard", "CSI standard budget winder", "Standard Budget Winder"),
    ],
    sheet: sheet("csi-budget-winders", "Budget winders spec sheet"),
    related: ["single-turret-winder-1900", "coreless-winder-825", "bag-separator"],
  },
  {
    slug: "coreless-winder-825",
    name: "Coreless Winder",
    model: "Model 825",
    family: "Winders",
    type: "Coreless winder",
    summary: "A redesigned coreless winder with servo control, a color touchscreen and expanded safety, for faster cycles and better line speeds.",
    intro: [
      "The redesigned Model 825 adds standard features and new options that make it easier to use, more accurate and more effective. A color, multilingual touchscreen simplifies set-up and daily running.",
      "Servo technology cuts overall cycle time, which means better line speeds and a more profitable machine. Expanded safety, including front and rear photo eye curtains and oversize roll shutdown, reduces risk to operators.",
    ],
    offeredAs: "Offered three ways: as a new stand-alone machine, as a retrofit system for other makers' winders, or as a complete rebuild of your older coreless winder to like-new condition.",
    keySpecs: [{ big: "400 FPM", small: "Max speed" }, { big: "18 CPM", small: "Max cycles per minute" }, { big: "3\"–15\"", small: "Layflat (20\" and 25\" optional)" }],
    standard: [
      "6\" color, multilingual touchscreen",
      "Bosch-Rexroth servo control platform",
      "Pneumatically controlled",
      "Photo beam safety at accumulator entrance",
      "Missing perforation / transfer alarm",
      "Impending transfer alarm",
      "Oversize roll safety shutdown",
      "CSI's Web Catcher™ feature",
      "Tapered winding spindles",
    ],
    options: ["In-feed torque nip roll assembly", "Multilingual language screen", "Heavy-duty perforated sheet attachment", "Finished roll catch tray", "Secondary gripper"],
    safety: ["Front and rear photo eye curtains", "Photo beam safety at accumulator entrance", "Oversize roll safety shutdown"],
    specs: [
      { label: "Layflat range", value: "3\" to 15\" (20\" and 25\" optional)" },
      { label: "Speed", value: "Up to 400 FPM" },
      { label: "Max roll diameter", value: "8.5\" (14\" optional)" },
      { label: "Max cycles per minute", value: "18" },
      { label: "Accumulator control", value: "Adjustable, air" },
      { label: "Interface", value: "6\" color touchscreen" },
      { label: "Power", value: "240 or 480 VAC 3-phase" },
      { label: "Warranty", value: "1 year or manufacturer's warranty on components" },
    ],
    footprint: [{ label: "Footprint", value: "52\" x 50\" x 68\"" }],
    images: [
      img("coreless-winder-825", "CSI coreless winder model 825"),
      img("coreless-winder-825-cutout", "CSI coreless winder model 825, full machine"),
      img("coreless-winder-825-3", "Coreless winder 825 winding head and touchscreen"),
      img("coreless-winder-825-2", "Coreless winder 825 frame and spindles"),
    ],
    sheet: sheet("csi-coreless-winder-825", "Model 825 spec sheet"),
    related: ["budget-winders", "bag-machine-1801", "single-turret-winder-1900"],
  },
  {
    slug: "bag-machine-1801",
    name: "Standard Bag Machine",
    model: "Model 1801",
    family: "Bag machines",
    type: "Bag machine",
    summary: "CSI's standard line bag machine, with servo-controlled head, shuttle and front chrome roll, all set up from a color touchscreen.",
    intro: [
      "CSI's standard line bag machine has a servo-controlled head, shuttle and front chrome roll. Every machine function and set-up is handled from the color touchscreen, so operators and set-up staff never need to go inside an enclosure.",
      "Whether rebuilt or new, the 1801 carries a 1-year warranty on CSI parts and the manufacturer's warranty on purchased parts. See also the Economy version, the 1801E.",
    ],
    offeredAs: "Offered as a new stand-alone machine, or as a complete rebuild of your older bag machine to like-new condition. Ask about our Rebuilding Loaner Program to keep your line running.",
    keySpecs: [{ big: "±1/32\"", small: "Length control" }, { big: "130+ CPM", small: "Max cycle rate" }, { big: "250 FPM", small: "Machine speed" }],
    standard: [
      "Servo-controlled head, shuttle and front chrome roll",
      "All functions and set-up from a color touchscreen",
      "No need to go inside an enclosure to set up",
      "12 months or manufacturer's warranty on components",
    ],
    options: ["Hole punching package", "Clamshell guard system", "Print registration", "Additional stop buttons", "Slit seal unit", "Electronic bag length control package"],
    safety: ["Clamshell guard system", "Front pull cord", "Rear pull cord"],
    specs: [
      { label: "Length control", value: "±1/32\"" },
      { label: "Max cycle rate", value: "130+ CPM (depends on bag length and material)" },
      { label: "Machine speed", value: "250 FPM (ask about high speed applications)" },
      { label: "Bag length", value: "4\" to 9,900\"" },
      { label: "Material thickness", value: ".0003\" to .024\"" },
      { label: "Power", value: "240 or 480 VAC 3-phase" },
      { label: "Number of lines", value: "Varies with machine width" },
    ],
    footprint: [{ label: "Layflats", value: "30\" to 100\" (10\" steps)" }, { label: "Overhang / cabinets", value: "45\"" }, { label: "Depth", value: "60\"" }, { label: "Height", value: "50\"" }],
    footprintNote: footprintRule,
    images: [
      img("bag-machine-1801-front", "CSI model 1801 bag machine with clamshell guard, front view"),
      img("bag-machine-1801-rear", "CSI model 1801 bag machine, rear view"),
      img("bag-machine-1801", "CSI model 1801 bag machine"),
      img("bag-machine-1801-cutout", "CSI model 1801 bag machine, three-quarter view"),
      img("bag-machine-1801-2", "Model 1801 bag machine from the front"),
      img("bag-machine-1801-3", "Model 1801 bag machine control panel"),
      img("bag-machine-1801-30in", "30-inch CSI bag machine", "30\" layflat version"),
      img("bag-machine-clamshell-guard", "Bag machine with the clamshell guard option", "Clamshell guard option"),
      img("bag-machine-clamshell-guard-2", "Clamshell guard option, front view", "Clamshell guard option"),
      img("bag-machine-clamshell-guard-3", "Clamshell guard option, side view", "Clamshell guard option"),
      img("bag-machine-cabinet-windows", "Bag machine drive cabinet with viewing windows", "Drive cabinet with viewing windows"),
      img("bag-machine-led-windows", "Bag machine cabinet doors with lit viewing windows", "Light-up cabinet windows"),
    ],
    sheet: sheet("csi-bag-machine-1801", "Model 1801 spec sheet"),
    related: ["bag-machine-1801e", "bag-separator", "coreless-winder-825"],
  },
  {
    slug: "bag-machine-1801e",
    name: "Economy Bag Machine",
    model: "Model 1801E",
    family: "Bag machines",
    type: "Bag machine",
    summary: "A re-engineered, more cost-effective version of the 1801, with a new enclosure, the latest servo technology and new gear boxes.",
    intro: [
      "The 1801E is a re-engineered, more cost-effective version of CSI's popular standard line 1801 bag machine. Upgrades include a fully reconfigured enclosure, the latest generation of servo technology and newly configured gear boxes.",
      "The head, shuttle and front chrome rolls are all servo-controlled, and operators run every machine function from a color touchscreen, so nobody needs to go inside an enclosure. Whether rebuilt or new, the 1801E carries a 1-year warranty on CSI parts and the manufacturer's warranty on purchased parts.",
    ],
    offeredAs: "Offered as a new stand-alone machine, or as a complete rebuild of your older bag machine to like-new condition. Ask about our Rebuilding Loaner Program to keep your line running.",
    keySpecs: [{ big: "±1/32\"", small: "Length control" }, { big: "130+ CPM", small: "Max cycle rate" }, { big: "250 FPM", small: "Machine speed" }],
    standard: [
      "Reconfigured enclosure",
      "Latest generation servo technology",
      "Newly configured gear boxes",
      "Servo-controlled head, shuttle and front chrome rolls",
      "All functions from a color touchscreen",
      "12 months or manufacturer's warranty on components",
    ],
    options: ["Hole punching package", "Clamshell guard system", "Print registration", "Additional stop buttons", "Slit seal unit", "Electronic bag length control package"],
    safety: ["Clamshell guard system", "Front pull cord", "Rear pull cord"],
    specs: [
      { label: "Length control", value: "±1/32\"" },
      { label: "Max cycle rate", value: "130+ CPM (depends on bag length and material)" },
      { label: "Machine speed", value: "250 FPM (ask about high speed applications)" },
      { label: "Bag length", value: "4\" to 9,900\"" },
      { label: "Material thickness", value: ".0003\" to .024\"" },
      { label: "Power", value: "240 or 480 VAC 3-phase" },
      { label: "Number of lines", value: "Varies with machine width" },
    ],
    footprint: [{ label: "Layflats", value: "30\" to 100\" (10\" steps)" }, { label: "Overhang / cabinets", value: "45\"" }, { label: "Depth", value: "60\"" }, { label: "Height", value: "50\"" }],
    footprintNote: footprintRule,
    images: [
      img("bag-machine-1801e-front", "CSI model 1801E economy bag machine, front view"),
      img("bag-machine-1801e-rear", "CSI model 1801E economy bag machine, rear view"),
      img("bag-machine-1801e", "CSI model 1801E economy bag machine"),
    ],
    sheet: sheet("csi-bag-machine-1801e", "Model 1801E spec sheet"),
    related: ["bag-machine-1801", "bag-separator", "coreless-winder-825"],
  },
  {
    slug: "bag-separator",
    name: "Plastic Bag Separator",
    model: "CSI Standard Model",
    family: "Separators",
    type: "Separator",
    summary: "Expand your downstream converting with a CSI separator, in standard widths from 30\" to 100\", sharing parts with CSI bag machines and winders.",
    intro: [
      "Expand your downstream converting capability with a CSI separator. Standard sizes run from 30\" to 100\" wide.",
      "It uses many of the same components as CSI bag machines, winders, unwinders and auxiliary equipment. Related equipment: CSI bag machines (1801, 1801E, 1820, 1830, 1850), CSI budget winders and CSI driven and undriven V-folding units.",
    ],
    offeredAs: "Offered as a new machine, or as a complete rebuild of your older separator to like-new condition.",
    keySpecs: [{ big: "270 FPM", small: "Speed" }, { big: "30\"–100\"", small: "Widths" }, { big: "24 months", small: "Warranty on components" }],
    standard: [
      "Corrugating wheel drive systems inside the enclosures, belt driven",
      "Belt-driven main drive",
      "AC sensorless vector drives",
      "Single hand-wheel stacking table height adjustment",
      "Two static bars and power supply included",
      "Phenolic casters",
      "Individually adjustable air regulators at each nip cylinder",
      "24-month or manufacturer's warranty on components",
    ],
    options: ["Independent front and rear nip pneumatic controls", "Panel-mounted, centralized air regulators", "Table extension", "Air delivery bar", "On-board bag counter"],
    safety: [],
    specs: [{ label: "Speed", value: "270 FPM" }, { label: "Length limits", value: "8\" (smallest bag)" }, { label: "Power", value: "240 or 480 VAC 3-phase" }],
    footprint: [{ label: "Layflats", value: "30\" to 100\" (10\" steps)" }, { label: "Overhang / cabinets", value: "36\"" }, { label: "Depth", value: "49\"" }, { label: "Height", value: "43\"" }],
    footprintNote: footprintRule,
    images: [
      img("rebuild-separator-after", "CSI plastic bag separator", "A separator after a full CSI rebuild"),
      img("separator-brochure", "CSI standard model plastic bag separator with stacking table"),
      img("rebuild-separator-rear-after", "Separator rollers and drive cabinet", "Rear view: rollers and drive cabinet"),
    ],
    sheet: sheet("csi-plastic-bag-separator", "Plastic bag separator spec sheet"),
    related: ["bag-machine-1801", "bag-machine-1801e", "budget-winders"],
  },
];

/** Machines shown in the all-winders brochure that have no spec sheet of their own yet. */
export const alsoBuilt = [
  { name: "32\" Single Turret Winder", model: "Model 3001S", image: img("single-turret-winder-3001s", "CSI model 3001S 32-inch single turret winder"), href: "/contact" },
  { name: "Cantilevered Torque Winder", model: "CSI's newest machine", image: img("cantilevered-torque-winder", "CSI cantilevered torque winder"), href: "/machines/cantilevered-torque-winders" },
];

export const families = ["Winders", "Bag machines", "Separators"] as const;

export const familySlug = (f: string) => f.toLowerCase().replace(/\s+/g, "-");

export function getMachine(slug: string) {
  return machines.find((m) => m.slug === slug);
}

/** Every spec sheet, for the downloads list. */
export const allSheets = [
  ...machines.flatMap((m) => (m.sheet ? [{ ...m.sheet, group: "Machines" }] : [])),
  { href: "/spec-sheets/csi-winders-all-models.pdf", title: "All CSI winders (overview)", group: "Machines" },
  { href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services", group: "Rebuilds" },
  { href: "/spec-sheets/csi-gec-1008d-rebuild.pdf", title: "GEC 1008D winder rebuild", group: "Rebuilds" },
  { href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services", group: "Rebuilds" },
];

/** Machine type pages, following Carrie's menu. */
export type Category = {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  intro: string[];
  models: string[];
  also?: string[];
  subcategories?: { title: string; body: string; href: string; image: string }[];
  image?: GalleryImage;
  /** More photos for the type page; the first is the big one. Falls back to `image`. */
  gallery?: GalleryImage[];
  needs?: string[];
  seo?: Seo;
};

export const categories: Category[] = [
  {
    slug: "winders",
    name: "Winders",
    eyebrow: "New machines",
    summary: "Single and dual turret center-driven winders, budget and coreless winders, trim winders, rewinders and unwinders, built to fit your application.",
    intro: [
      "CSI builds a range of winders and unwinders to fit your application, including single and dual turret center-driven winders with auto cutover, taper tension, individual spindle drives and touchscreen controls.",
      "For older winders, CSI also offers on-site control upgrades and full rebuilds with new-machine features and a full warranty, for a fraction of the cost of a new winder.",
    ],
    models: [],
    subcategories: [
      { title: "Dual turret winders", body: "24\" and 30\" roll diameters, automatic transfers, layflats to 124\".", href: "/machines/dual-turret-winders", image: "/images/dual-turret-winder-3001.webp" },
      { title: "Single turret winders", body: "From the compact 16\" 1900 to the 40\" 4001.", href: "/machines/single-turret-winders", image: "/images/single-turret-winder-4001.webp" },
      { title: "Cantilevered torque winders", body: "CSI's newest machine.", href: "/machines/cantilevered-torque-winders", image: "/images/cantilevered-torque-winder.webp" },
      { title: "Coreless winders", body: "The servo-driven Model 825, new, as a retrofit or as a rebuild.", href: "/machines/coreless-winder-825", image: "/images/coreless-winder-825-cutout.webp" },
      { title: "Budget winders", body: "Simple 18\" winders in Standard and Cantilevered versions.", href: "/machines/budget-winders", image: "/images/budget-winder-cantilevered-cutout.webp" },
      { title: "Unwinders", body: "Driven unwinders for your converting line.", href: "/machines/unwinders", image: "" },
    ],
  },
  {
    slug: "dual-turret-winders",
    name: "Dual Turret Winders",
    eyebrow: "Winders",
    summary: "Fully PLC-controlled dual turret winders with automatic film transfers, in 24\" and 30\" roll diameters.",
    intro: ["Every CSI dual turret winder has electronic taper tension, dancer-controlled AC vector spindle and nip drives, and a touchscreen with the machine's electrical drawings, training videos and manuals. Each is offered new, or as a complete rebuild of your older winder."],
    models: ["dual-turret-winder-2401", "dual-turret-winder-3001", "dual-turret-winder-3011d"],
  },
  {
    slug: "single-turret-winders",
    name: "Single Turret Winders",
    eyebrow: "Winders",
    summary: "Single turret winders from the compact 16\" Model 1900 to the large-diameter 40\" Model 4001.",
    intro: ["CSI's single turret winders cover small rolls with B.O.R. mode and automatic bag transfers, up to large 40\" rolls with automatic film transfers and linear lay-on."],
    models: ["single-turret-winder-1900", "single-turret-winder-4001"],
    also: ["32\" Single Turret Winder"],
  },
  {
    slug: "cantilevered-torque-winders",
    name: "Cantilevered Torque Winder",
    eyebrow: "CSI's newest machine",
    summary: "CSI's newest winder.",
    intro: ["The Cantilevered Torque Winder is the newest machine in the CSI line. Call us for specs and a quote while we finish this page."],
    models: [],
    image: { src: "/images/cantilevered-torque-winder.webp", alt: "CSI cantilevered torque winder" },
    gallery: [
      { src: "/images/cantilevered-torque-winder.webp", alt: "CSI cantilevered torque winder" },
      { src: "/images/cantilevered-torque-winder-guarding.webp", alt: "Cantilevered torque winder with the full yellow safety enclosure", caption: "With the full safety enclosure" },
    ],
    needs: ["What it is for and who it suits (2 or 3 sentences)", "Key specs: roll diameter, layflat range, speed, power", "Standard features and options", "A spec sheet PDF if there is one"],
  },
  {
    slug: "unwinders",
    name: "Unwinders",
    eyebrow: "Winders",
    summary: "Driven unwinders for your converting line.",
    intro: ["Along with its winders, CSI builds driven unwinders, and rebuilds older unwinders to like-new condition. Call us to talk about your line."],
    models: [],
    needs: ["Which unwinders CSI builds and what they are used for", "Key specs and options", "Photos", "A spec sheet PDF if there is one"],
  },
  {
    slug: "bag-machines",
    name: "Bag Machines",
    eyebrow: "New machines",
    summary: "Servo-driven bag machines with ±1/32\" length control, set up entirely from a color touchscreen.",
    intro: ["CSI's bag machines have servo-controlled head, shuttle and front chrome rolls, and are set up from a color touchscreen so nobody has to go inside an enclosure. Both models are offered new or as a complete rebuild of your older bag machine."],
    models: ["bag-machine-1801", "bag-machine-1801e"],
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
