import type { NextConfig } from "next";
import { sanity } from "next-sanity/live/cache-life";

import { dataset, projectId } from "./sanity/env";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // Next.js advises against this in production, but the E2E tests check instant navigation on every
    // deployment. It only lets a visitor pause dynamic content in their own browser.
    exposeTestingApiInProductionBuild: true,
  },
  reactStrictMode: true,
  reactCompiler: true,
  typedRoutes: true,
  cacheComponents: true,
  cacheLife: { default: sanity },
  images: {
    // In order of preference: browsers without AVIF support get WebP.
    formats: ["image/avif", "image/webp"],
    // An object, not a `URL`: a `URL` without a query string rejects Sanity's crop parameters.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: `/images/${projectId}/${dataset}/**`,
      },
    ],
  },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
