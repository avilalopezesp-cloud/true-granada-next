/** @type {import('next').NextConfig} */
const nextConfig = {
  // CSS dentro del HTML: quita el bloqueo de render (~0,9 s en móvil, Lighthouse 2026-12-05).
  experimental: { inlineCss: true },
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
