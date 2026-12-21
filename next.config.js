/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Images in /public are pre-sized and compressed, so they are served as-is
    // rather than through the Next.js image optimizer.
    unoptimized: true,
  },
};

module.exports = nextConfig;
