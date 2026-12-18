import type { NextConfig } from "next";

import { projects } from "./src/data/projects";

const nextConfig: NextConfig = {
  async redirects() {
    return projects.map(({ slug }) => ({
      source: `/projects/${slug}`,
      destination: `/#${slug}`,
      permanent: true,
    }));
  },
  images: { formats: ["image/avif", "image/webp"] },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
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
