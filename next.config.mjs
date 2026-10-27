/** @type {import('next').NextConfig} */
const nextConfig = {
  // Retired routes: send old links (and search engines) to the homepage.
  async redirects() {
    return [
      { source: "/p2", destination: "/", permanent: true },
      { source: "/original-home", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
