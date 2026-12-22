// Reads the website's content from its own editor. The editor is part of this same project, so this asks the
// database directly. Visitors get published content; someone previewing from the editor gets the latest drafts.
import config from "@payload-config";
import { draftMode } from "next/headers";
import { getPayload, type CollectionSlug, type GlobalSlug } from "payload";
import { serverUrl } from "./site";

/** True while someone signed in to the editor is previewing unpublished changes. */
async function inPreview(): Promise<boolean> {
  try {
    return (await draftMode()).isEnabled;
  } catch {
    return false; // not during a page request (e.g. building the sitemap)
  }
}

/** Every document of one type, in editor order. */
export async function cmsFind<T>(collection: CollectionSlug, depth = 1): Promise<T[]> {
  const draft = await inPreview();
  const payload = await getPayload({ config });
  const { docs } = await payload.find({
    collection, depth, draft, pagination: false, sort: "sortOrder", overrideAccess: true,
    ...(draft ? {} : { where: { _status: { equals: "published" } } }),
  });
  return docs as unknown as T[];
}

/** A one-of-a-kind page (homepage, menu...), or null while it has never been published. */
export async function cmsGlobal<T>(slug: GlobalSlug, depth = 1): Promise<T | null> {
  const draft = await inPreview();
  const payload = await getPayload({ config });
  const doc = (await payload.findGlobal({ slug, depth, draft, overrideAccess: true })) as unknown as T & { _status?: string };
  return draft || doc._status === "published" ? doc : null;
}

/** The address of a photo or PDF from the editor, as a path on this website. */
export function cmsFileUrl(url: string | null | undefined): string {
  if (!url) return "";
  return url.startsWith(`${serverUrl()}/`) ? url.slice(serverUrl().length) : url;
}

/** The lines of a "one item per row" list from the editor. */
export const cmsLines = (rows: { text?: string | null }[] | null | undefined): string[] =>
  (rows ?? []).map((r) => r.text?.trim() ?? "").filter(Boolean);

/** Splits a text box into paragraphs (a blank line starts a new paragraph). */
export const cmsParagraphs = (text: string | null | undefined): string[] =>
  (text ?? "").split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
