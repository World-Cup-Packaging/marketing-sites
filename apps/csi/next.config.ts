import type { NextConfig } from "next";

const config: NextConfig = {
  transpilePackages: ["@sites/ui", "@sites/data"],
};

export default config;
