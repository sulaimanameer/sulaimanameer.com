import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } from "next/constants";

// Classic static generation (no cacheComponents): every route is prerendered at
// build time and unknown slugs 404 via `dynamicParams = false`.
const nextConfig: NextConfig = {
  // AVIF first (about 20% smaller than WebP for photos), WebP as the fallback (§5.4).
  images: {
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

/**
 * Builds /content with Velite before Next compiles anything.
 * - `next dev`: watch mode; an invalid entry is logged and skipped, the server keeps running.
 * - `next build`: strict mode; any frontmatter or MDX error fails the build.
 */
async function buildContent(phase: string) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  const isBuild = phase === PHASE_PRODUCTION_BUILD;
  if ((!isDev && !isBuild) || process.env.VELITE_STARTED) return;
  process.env.VELITE_STARTED = "1";
  const { build } = await import("velite");
  await build({ watch: isDev, clean: !isDev, strict: isBuild });
}

export default async function config(phase: string): Promise<NextConfig> {
  await buildContent(phase);
  return nextConfig;
}
