import type { MetadataRoute } from "next";
import { getProducts } from "@sites/data";
import { site } from "@/site.config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts("csi");
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/machines`, priority: 0.9 },
    ...products.map((p) => ({ url: `${site.url}/machines/${p.slug}`, priority: 0.7 })),
    { url: `${site.url}/rebuilds`, priority: 0.9 },
    { url: `${site.url}/contact`, priority: 0.6 },
  ];
}
