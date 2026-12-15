import type { PayloadRequest } from "payload";

/**
 * Preview: lets editors see unpublished changes on the real website, either with the
 * Preview button or side by side while they edit (Live Preview).
 *
 * Settings (Vercel > website-editor > Environment Variables):
 *   PREVIEW_SECRET     a long random string; the same value goes on each website's project.
 *   PREVIEW_SITE_URLS  where each website can be previewed, e.g.
 *                      csi=https://csi-site-nu.vercel.app,worldcup=https://world-cup-packaging.vercel.app
 * A website missing from PREVIEW_SITE_URLS falls back to its "Website address".
 */

/** Collections the websites can preview, and the web address of one document. */
export const previewPaths: Record<string, (doc: Record<string, unknown>) => string> = {
  pages: (doc) => `/${doc.path ?? ""}`,
  machines: (doc) => `/machines/${doc.slug ?? ""}`,
  "machine-types": (doc) => `/machines/${doc.slug ?? ""}`,
  banners: () => "/",
  "home-page": () => "/",
  "rebuilds-page": () => "/rebuilds",
  menus: () => "/",
};

function siteUrls(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const pair of (process.env.PREVIEW_SITE_URLS ?? "").split(",")) {
    const [code, url] = pair.split("=").map((s) => s?.trim());
    if (code && url) out[code] = url.replace(/\/+$/, "");
  }
  return out;
}

async function tenantSite(tenant: unknown, req: PayloadRequest): Promise<string | null> {
  const id = typeof tenant === "object" && tenant ? (tenant as { id?: unknown }).id : tenant;
  if (id == null || id === "") return null;
  try {
    const t = await req.payload.findByID({ collection: "tenants", id: id as number, depth: 0, req });
    return siteUrls()[String(t.slug)] ?? (t.siteUrl ? String(t.siteUrl).replace(/\/+$/, "") : null);
  } catch {
    return null;
  }
}

/** The website address that opens this document in preview mode, or null if it can't be previewed. */
export async function previewUrl(collection: string, doc: Record<string, unknown> | undefined, req: PayloadRequest): Promise<string | null> {
  const path = previewPaths[collection];
  const secret = process.env.PREVIEW_SECRET;
  if (!path || !doc || !secret) return null;
  const site = await tenantSite(doc.tenant, req);
  if (!site) return null;
  const qs = new URLSearchParams({ secret, path: path(doc) });
  return `${site}/api/preview?${qs}`;
}
