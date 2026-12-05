// Raíz de la versión en inglés: <html lang="en"> y el idioma fijado.
import "@/app/globals.css";
import ScrollRevealInit from "@/components/ScrollRevealInit";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://betrue.es"),
  title: "TRUE Granada — e-bike rides through the Albaicín",
  description: "Granada by e-bike from Plaza Larga, with a local guide and small groups. You choose the stops.",
  openGraph: { type: "website", images: [{ url: "/images/og-true.jpg", width: 1200, height: 630, alt: "T.R.U.E. Albayzín" }], locale: "en_GB" },
  twitter: { card: "summary_large_image" },
  ...(process.env.NEXT_PUBLIC_NOINDEX === "1" && { robots: { index: false, follow: false } }),
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Las tres caras que se ven al abrir (títulos, subtítulos y cursiva): sin salto al cargar la letra. */}
        {["Bold", "Semibold", "Italic"].map((c) => <link key={c} rel="preload" href={`/fonts/Erode-${c}.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />)}
      </head>
      <body>
        <LanguageProvider lang="en">
          {children}
          <ScrollRevealInit />
        </LanguageProvider>
      </body>
    </html>
  );
}
