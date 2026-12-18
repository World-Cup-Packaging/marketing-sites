import type { NextConfig } from "next";
import { legacy } from "./legacy-redirects";

// Old-site addresses → new pages (see legacy-redirects.ts). Each old path
// answers with a permanent 301. (An old address ending in "/" first loses the
// slash via Next.js's own redirect, then hits this one: two quick hops, fine for Google.)
const legacyRedirects = (list: [string, string][]) =>
  list.map(([from, to]) => ({ source: from, destination: to, statusCode: 301 as const }));

const config: NextConfig = {
  transpilePackages: ["@sites/ui", "@sites/data", "@sites/content"],
  // Old placeholder machine pages now point to the real model pages.
  async redirects() {
    return [
      { source: "/machines/winder", destination: "/machines#winders", permanent: true },
      { source: "/machines/coreless-winder", destination: "/machines/coreless-winder-825", permanent: true },
      { source: "/machines/bag-machine", destination: "/machines/bag-machine-1801", permanent: true },
      { source: "/machines/separator", destination: "/machines/bag-separator", permanent: true },
      ...legacyRedirects(legacy),
    ];
  },
};

export default config;
