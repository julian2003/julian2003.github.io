import type { NextConfig } from "next";

// Cache Components and Partial Prefetching are off: static export does not support them yet.
// Static export: `next build` writes plain HTML/CSS/JS to out/, which any static host can serve.
// Set NEXT_PUBLIC_BASE_PATH (e.g. "/portfolio") when the site lives in a subfolder, like a GitHub Pages project site.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
