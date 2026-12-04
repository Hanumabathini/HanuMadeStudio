import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages: the site is served from
 * https://hanumabathini.github.io/HanuMadeStudio/, so every route and asset
 * lives under that base path. `npm run build` writes the site to ./out.
 */
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/HanuMadeStudio",
  env: { NEXT_PUBLIC_BASE_PATH: "/HanuMadeStudio" },
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  transpilePackages: ["three"],
};

export default nextConfig;
