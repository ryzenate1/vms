import type { NextConfig } from "next";

// Static export: the site is plain HTML/CSS + pre-generated WebP (see scripts/build-media.sh),
// so it can be hosted on any static host. trailingSlash writes /services/index.html, which works even without clean-URL rewrites.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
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
