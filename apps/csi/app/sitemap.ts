import type { MetadataRoute } from "next";
import { machines } from "@/lib/catalog";
import { site } from "@/site.config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/machines`, priority: 0.9 },
    ...machines.map((m) => ({ url: `${site.url}/machines/${m.slug}`, priority: 0.8 })),
    { url: `${site.url}/rebuilds`, priority: 0.9 },
    { url: `${site.url}/contact`, priority: 0.6 },
  ];
}
