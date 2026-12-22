import { revalidatePath } from "next/cache";
import type { CollectionConfig, GlobalConfig } from "payload";

/**
 * Published changes show on the website at once. The menu, machine names and photos appear on many pages,
 * so a publish refreshes them all (each is rebuilt when someone next opens it).
 */
const refresh = () => {
  try {
    revalidatePath("/", "layout");
    revalidatePath("/sitemap.xml");
    revalidatePath("/llms.txt");
  } catch {
    // outside Next.js (the import script, migrations) there is nothing to refresh
  }
};

type Doc = { _status?: string | null } | null | undefined;
/** Saving a draft leaves the website alone; publishing, unpublishing and things without drafts don't. */
const shows = (doc: Doc, before: Doc) => !doc?._status || doc._status === "published" || before?._status === "published";

export const refreshed = (c: CollectionConfig): CollectionConfig => ({
  ...c,
  hooks: {
    ...c.hooks,
    afterChange: [...(c.hooks?.afterChange ?? []), ({ doc, previousDoc }) => { if (shows(doc, previousDoc)) refresh(); return doc; }],
    afterDelete: [...(c.hooks?.afterDelete ?? []), ({ doc }) => { refresh(); return doc; }],
  },
});

export const refreshedGlobal = (g: GlobalConfig): GlobalConfig => ({
  ...g,
  hooks: {
    ...g.hooks,
    afterChange: [...(g.hooks?.afterChange ?? []), ({ doc, previousDoc }) => { if (shows(doc, previousDoc)) refresh(); return doc; }],
  },
});
