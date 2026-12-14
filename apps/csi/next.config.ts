import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@sites/ui", "@sites/data", "@sites/content"],
  // Old placeholder machine pages now point to the real model pages.
  async redirects() {
    return [
      { source: "/machines/winder", destination: "/machines#winders", permanent: true },
      { source: "/machines/coreless-winder", destination: "/machines/coreless-winder-825", permanent: true },
      { source: "/machines/bag-machine", destination: "/machines/bag-machine-1801", permanent: true },
      { source: "/machines/separator", destination: "/machines/bag-separator", permanent: true },
    ];
  },
};

export default config;
