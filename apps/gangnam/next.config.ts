import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@harmony/ui", "@harmony/content"],
};

export default nextConfig;
