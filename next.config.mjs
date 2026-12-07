import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project. Without it, Next.js picks up a
  // stray lockfile higher up (e.g. ~/package-lock.json) and warns about it.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
  // Retired routes: send old links (and search engines) to the homepage.
  async redirects() {
    return [
      { source: "/p2", destination: "/", permanent: true },
      { source: "/original-home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
