// Starter content, lifted from the current websites (December 2026).
// The sites use this when Supabase is not connected yet. The same rows are
// loaded into Supabase by supabase/seed.sql (run `pnpm seed:sql` to rebuild it).
import type { CaseStudy, Company, Product } from "./types";

export const seedProducts: Product[] = [
  // World Cup Packaging: cup filling machines
  { company: "worldcup", slug: "rotary-8-12", name: "Rotary 8-12", category: "Rotary", summary: "Eight pockets, up to 40 indexes a minute.", details: "An eight pocket rotary machine that fills and seals cups. A compact starting point that we tailor to your product, cup and floor space.", specs: [{ label: "Pockets", value: "8" }, { label: "Speed", value: "Up to 40 indexes a minute" }], sort_order: 10, published: true },
  { company: "worldcup", slug: "rotary-8-80", name: "Rotary 8-80", category: "Rotary", summary: "Eight pockets, up to 40 indexes a minute.", details: "An eight pocket rotary machine that fills and seals cups and tubs, tailored to your product.", specs: [{ label: "Pockets", value: "8" }, { label: "Speed", value: "Up to 40 indexes a minute" }], sort_order: 20, published: true },
  { company: "worldcup", slug: "rotary-12-32", name: "Rotary 12-32", category: "Rotary", summary: "Twelve pockets, up to 40 indexes a minute.", details: "A twelve pocket rotary machine for higher output from a compact footprint.", specs: [{ label: "Pockets", value: "12" }, { label: "Speed", value: "Up to 40 indexes a minute" }], sort_order: 30, published: true },
  { company: "worldcup", slug: "rotary-16-32-dual", name: "Rotary 16-32 Dual", category: "Rotary", summary: "Sixteen pockets on a dual rotary, up to 70 cups a minute.", details: "A sixteen pocket dual rotary machine capable of up to 35 indexes, or 70 cups, a minute.", specs: [{ label: "Pockets", value: "16 (dual)" }, { label: "Speed", value: "Up to 35 indexes / 70 cups a minute" }], sort_order: 40, published: true },
  { company: "worldcup", slug: "in-line-2-lane-filling", name: "2 Lane Filling", category: "In-line", summary: "Two-lane in-line filling.", details: "A two-lane in-line filling machine, configured for your product and containers.", specs: [{ label: "Lanes", value: "2" }], sort_order: 50, published: true },
  { company: "worldcup", slug: "in-line-2-lane-fill-seal", name: "2 Lane Fill and Seal", category: "In-line", summary: "Fills and seals in one pass on two lanes.", details: "A two-lane in-line machine that fills and seals in one pass.", specs: [{ label: "Lanes", value: "2" }], sort_order: 60, published: true },
  { company: "worldcup", slug: "in-line-2-lane-clamshell", name: "2 Lane Clamshell", category: "In-line", summary: "Fills and closes clamshell containers.", details: "A two-lane in-line machine for filling and closing clamshell containers.", specs: [{ label: "Lanes", value: "2" }], sort_order: 70, published: true },
  { company: "worldcup", slug: "in-line-8-lane", name: "8 Lane", category: "In-line", summary: "Eight lanes for higher volumes.", details: "An eight-lane in-line machine for higher volume production.", specs: [{ label: "Lanes", value: "8" }], sort_order: 80, published: true },
  // Converting Systems: plastics machinery
  { company: "csi", slug: "winder", name: "Winders", category: "New machines", summary: "Film winders built to your line and roll size.", details: "New winders for blown and cast film lines, configured for your film, roll size and floor.", specs: [], sort_order: 10, published: true },
  { company: "csi", slug: "coreless-winder", name: "Coreless winders", category: "New machines", summary: "Coreless winding for bags and film on a roll.", details: "Coreless winders, built to your product and line speed.", specs: [], sort_order: 20, published: true },
  { company: "csi", slug: "bag-machine", name: "Bag machines", category: "New machines", summary: "Bag making machines for plastics converters.", details: "Bag machines built to your bag style and output.", specs: [], sort_order: 30, published: true },
  { company: "csi", slug: "separator", name: "Separators", category: "New machines", summary: "Separators for your converting line.", details: "Separators built to fit your existing line.", specs: [], sort_order: 40, published: true },
];

export const seedCaseStudies: CaseStudy[] = [
  { company: "worldcup", slug: "dipping-sauces", industry: "Restaurant chain · Dipping sauces", title: "Portioning cheese, garlic and ranch cups by machine instead of by hand", body: "A Rotary 8-12, with a side-fed hopper so staff never lift sauce to the top, and a conveyor out to the pack table.", result: "[Result: labor saved or cups per day, from the customer]", sort_order: 10, published: true },
  { company: "wcp", slug: "cookie-brand", industry: "Baked goods", title: "A cookie brand that bakes elsewhere and packs with us", body: "Their baker sends cookies in bulk boxes. We portion them into tubs, seal and case them, and ship to their distributor.", result: "[Result, and the brand name only with their permission]", sort_order: 10, published: true },
];

export function seedFor<T extends { company: Company; published: boolean; sort_order: number }>(rows: T[], company: Company): T[] {
  return rows.filter((r) => r.company === company && r.published).sort((a, b) => a.sort_order - b.sort_order);
}
