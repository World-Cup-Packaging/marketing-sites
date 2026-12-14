// Reads content from the Payload editor (apps/cms) over its public API.
// The sites use it when CMS_URL is set (Vercel > Project > Settings > Environment
// Variables), for example CMS_URL=https://cms.example.com. Without it, or if the
// editor can't be reached, every site falls back to the content written in code.
import type { Company } from "./types";

const base = process.env.CMS_URL?.replace(/\/+$/, "");

/** How often (in seconds) the sites check the editor for changes. */
export const CMS_REFRESH_SECONDS = 60;

export function cmsConnected(): boolean {
  return Boolean(base);
}

/** Turns a file address from the editor into a full web address. */
export function cmsFileUrl(url: string | null | undefined): string {
  if (!url) return "";
  if (/^https?:\/\//.test(url)) return url;
  return base ? `${base}${url.startsWith("/") ? "" : "/"}${url}` : url;
}

/**
 * Every published document of one type for one company, in editor order.
 * Returns null when the editor isn't set up or can't be reached, so callers can
 * fall back to the content in code.
 */
export async function cmsFind<T>(collection: string, company: Company, depth = 1): Promise<T[] | null> {
  if (!base) return null;
  const qs = new URLSearchParams({
    "where[tenant.slug][equals]": company,
    pagination: "false",
    depth: String(depth),
    sort: "sortOrder",
  });
  try {
    // `next` tells Next.js to cache the answer and check again after CMS_REFRESH_SECONDS.
    const init = { next: { revalidate: CMS_REFRESH_SECONDS, tags: ["cms", `cms:${collection}`] } } as RequestInit;
    const res = await fetch(`${base}/api/${collection}?${qs}`, init);
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    const body = (await res.json()) as { docs?: T[] };
    return body.docs ?? [];
  } catch (err) {
    console.error(`Editor (CMS) ${collection} for ${company} unavailable, using content in code:`, (err as Error).message);
    return null;
  }
}

/** The lines of a "one item per row" list from the editor. */
export const cmsLines = (rows: { text?: string | null }[] | null | undefined): string[] =>
  (rows ?? []).map((r) => r.text?.trim() ?? "").filter(Boolean);

/** Splits a text box into paragraphs (a blank line starts a new paragraph). */
export const cmsParagraphs = (text: string | null | undefined): string[] =>
  (text ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
