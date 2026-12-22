import type { CollectionConfig, GlobalConfig } from "payload";
import { serverUrl } from "./site";

/** What can be previewed, and the page it shows on. */
export const previewPaths: Record<string, (doc: Record<string, unknown>) => string> = {
  pages: (doc) => `/${doc.slug ?? ""}`,
  machines: (doc) => `/machines/${doc.slug ?? ""}`,
  "machine-types": (doc) => `/machines/${doc.slug ?? ""}`,
  "case-studies": () => "/",
  banners: () => "/",
  "home-page": () => "/",
  "rebuilds-page": () => "/rebuilds",
  menus: () => "/",
};

/** The address that opens a page with its unpublished changes (only for people signed in to the editor). */
export function previewUrl(slug: string, doc: Record<string, unknown> | undefined): string | null {
  const path = previewPaths[slug];
  return path ? `${serverUrl()}/next/preview?${new URLSearchParams({ path: path(doc ?? {}) })}` : null;
}

// Saves as you type, so the side-by-side Live Preview follows along. Nothing is live until Publish.
const autosave = { interval: 800 };

/** Drafts, 25 kept versions and the Preview button for a collection. */
export const previewed = (c: CollectionConfig): CollectionConfig => ({
  ...c,
  admin: { ...c.admin, preview: (doc) => previewUrl(c.slug, doc) },
  versions: { maxPerDoc: 25, drafts: { autosave } },
});

/** The same for a one-of-a-kind page (homepage, menu...). */
export const previewedGlobal = (g: GlobalConfig): GlobalConfig => ({
  ...g,
  admin: { ...g.admin, preview: (doc) => previewUrl(g.slug, doc) },
  versions: { max: 25, drafts: { autosave } },
});
