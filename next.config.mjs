import { statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

// The resume's size, read at build time so download links stay accurate when
// the PDF is replaced. Keep the file name in sync with PROFILE.resume in
// lib/content/profile.js; a missing file fails the build.
function fileSize(file) {
  const bytes = statSync(path.join(root, "public", file)).size;
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root to this project. Without it, Next.js picks up a
  // stray lockfile higher up (e.g. ~/package-lock.json) and warns about it.
  turbopack: { root },
  env: {
    RESUME_SIZE: fileSize("Monisha_Chaurasia_Resume.pdf"),
  },
  // Retired routes: send old links (and search engines) to the homepage.
  async redirects() {
    return [
      { source: "/p2", destination: "/", permanent: true },
      { source: "/original-home", destination: "/", permanent: true },
      // /p1 was renamed to say what the page is.
      { source: "/p1", destination: "/developer", permanent: true },
    ];
  },
};

export default nextConfig;
