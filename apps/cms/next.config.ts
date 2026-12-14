import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const config: NextConfig = {
  transpilePackages: ["@sites/data", "@sites/content", "@sites/ui"],
  outputFileTracingRoot: path.resolve(dirname, "../.."),
  // The "Load starting content" button copies the CSI site's photos and spec sheets
  // into the editor, so ship those files with the editor's server code.
  outputFileTracingIncludes: {
    "/api/[...slug]": ["../csi/public/images/**", "../csi/public/spec-sheets/**", "../csi/public/brand/**"],
  },
  async redirects() {
    return [{ source: "/", destination: "/admin", permanent: false }];
  },
  images: { localPatterns: [{ pathname: "/api/media/file/**" }] },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      ".cjs": [".cts", ".cjs"],
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };
    return webpackConfig;
  },
  turbopack: { root: path.resolve(dirname, "../..") },
};

export default withPayload(config, { devBundleServerPackages: false });
