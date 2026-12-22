// The few words and files on the machine pages that are part of the design, not the editor.

const img = (file: string, alt: string) => ({ src: `/images/${file}.webp`, alt });

/** Machines CSI also builds that don't have a page of their own yet. */
export const alsoBuilt = [
  { name: "32\" Single Turret Winder", model: "Model 3001S", image: img("single-turret-winder-3001s", "CSI model 3001S 32-inch single turret winder"), href: "/contact" },
  { name: "Cantilevered Torque Winder", model: "CSI's newest machine", image: img("cantilevered-torque-winder", "CSI cantilevered torque winder"), href: "/machines/cantilevered-torque-winders" },
];

/** Overview PDFs in the spec sheet list, next to each machine's own sheet from the editor. */
export const overviewSheets = [
  { href: "/spec-sheets/csi-winders-all-models.pdf", title: "All CSI winders (overview)", group: "Machines" },
  { href: "/spec-sheets/csi-winder-rebuilding-services.pdf", title: "Winder rebuilding services", group: "Rebuilds" },
  { href: "/spec-sheets/csi-gec-1008d-rebuild.pdf", title: "GEC 1008D winder rebuild", group: "Rebuilds" },
  { href: "/spec-sheets/csi-bag-machine-rebuilding-services.pdf", title: "Bag machine rebuilding services", group: "Rebuilds" },
];

/** What Google shows for /rebuilds until the editor's "Search & sharing" tab says otherwise. */
export const rebuildsDescription =
  "Rebuilds of winders, bag machines and other plastics converting equipment: new wear parts, updated controls and safety, back to work for a fraction of the cost of new.";
