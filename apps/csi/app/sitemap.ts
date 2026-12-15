import type { MetadataRoute } from "next";
import { getCategories, getMachines, getPages } from "@sites/content/csi";
import { site } from "@/site.config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [machines, categories, pages] = await Promise.all([getMachines(), getCategories(), getPages()]);
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/machines`, priority: 0.9 },
    ...machines.map((m) => ({ url: `${site.url}/machines/${m.slug}`, priority: 0.8 })),
    ...categories.map((c) => ({ url: `${site.url}/machines/${c.slug}`, priority: 0.8 })),
    { url: `${site.url}/rebuilds`, priority: 0.9 },
    ...pages.map((p) => ({ url: `${site.url}/${p.path}`, priority: 0.6 })),
    { url: `${site.url}/contact`, priority: 0.6 },
  ];
}
