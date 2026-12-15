import type { MetadataRoute } from "next";
import { site } from "@/site.config";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, priority: 1 },
    { url: `${site.url}/services`, priority: 0.9 },
    { url: `${site.url}/contact`, priority: 0.6 },
    { url: `${site.url}/privacy`, priority: 0.2 },
  ];
}
