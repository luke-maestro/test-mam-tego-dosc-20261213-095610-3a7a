import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // `next dev` nie odtwarza AGENTS.md: wskazówki o Next.js są w CLAUDE.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
  cacheComponents: true,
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
