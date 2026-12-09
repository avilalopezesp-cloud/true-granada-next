/** @type {import('next').NextConfig} */
const nextConfig = {
  // CSS dentro del HTML: quita el bloqueo de render (~0,9 s en móvil, Lighthouse 2026-12-05).
  experimental: { inlineCss: true },
  // Inglés escondido hasta aprobar el texto en español: /en lleva a la misma página en español.
  async redirects() {
    return [{ source: '/en', destination: '/', permanent: false }, { source: '/en/:ruta*', destination: '/:ruta*', permanent: false }];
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
