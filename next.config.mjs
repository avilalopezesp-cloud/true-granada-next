/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Two root layouts (Spanish and English), so the 404 lives at app/global-not-found.js.
    globalNotFound: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
