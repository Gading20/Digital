import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const repo = "Digital";

const nextConfig: NextConfig = {
  output: "export",
  devIndicators: false,
  distDir: process.env.NEXT_DIST_DIR ?? (isProd ? ".next" : ".next-dev2"),
  trailingSlash: true,
  basePath: isProd ? `/${repo}` : "",
  images: { unoptimized: true },
};

export default nextConfig;
