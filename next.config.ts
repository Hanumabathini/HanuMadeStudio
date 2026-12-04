import type { NextConfig } from "next";

/** Preserve the existing project Pages URL unless the approved root-domain build is requested.
 * HMS_DOMAIN_BUILD=1 npm run build produces a root-path export.
 * This setting does not configure DNS or change the deployed branch.
 */
const basePath = process.env.HMS_DOMAIN_BUILD === "1" ? "" : "/HanuMadeStudio";
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  transpilePackages: ["three"],
};

export default nextConfig;
