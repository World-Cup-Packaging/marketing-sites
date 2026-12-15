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
  if (await inPreview()) {
    const drafts = await cmsFindDrafts<T>(collection, company, depth);
    if (drafts) return drafts;
  }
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

/**
 * True while an editor is previewing unpublished changes (the editor's Preview or
 * Live Preview turned on Next.js draft mode for this browser).
 */
async function inPreview(): Promise<boolean> {
  if (!process.env.PREVIEW_SECRET) return false;
  try {
    const { draftMode } = await import("next/headers");
    return (await draftMode()).isEnabled;
  } catch {
    return false; // Not during a page request (e.g. building the sitemap).
  }
}

/** The latest saved version of every document, published or not. Never cached. */
async function cmsFindDrafts<T>(collection: string, company: Company, depth: number): Promise<T[] | null> {
  try {
    const qs = new URLSearchParams({ company, depth: String(depth) });
    const res = await fetch(`${base}/api/preview-content/${collection}?${qs}`, {
      headers: { "x-preview-secret": process.env.PREVIEW_SECRET ?? "" },
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
    return ((await res.json()) as { docs?: T[] }).docs ?? [];
  } catch (err) {
    console.error(`Editor (CMS) preview of ${collection} for ${company} unavailable:`, (err as Error).message);
    return null;
  }
}

/** The editor's address, for the preview bar's live updates. */
export const cmsUrl = (): string | undefined => base;

/** The lines of a "one item per row" list from the editor. */
export const cmsLines = (rows: { text?: string | null }[] | null | undefined): string[] =>
  (rows ?? []).map((r) => r.text?.trim() ?? "").filter(Boolean);

/** Splits a text box into paragraphs (a blank line starts a new paragraph). */
export const cmsParagraphs = (text: string | null | undefined): string[] =>
  (text ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
