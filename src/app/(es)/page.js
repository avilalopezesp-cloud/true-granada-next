import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PortadaTRUE from '@/components/tablon/PortadaTRUE';
import { Figtree } from 'next/font/google';
import PlazaLargaMap from '@/components/PlazaLargaMap';
import { Tarde, Crew, Disena, MasAventura, HostelsSocios, Quienes, Preguntas } from '@/components/tablon/Secciones';
import { alt } from '@/i18n/rutas';

export const metadata = {
  alternates: alt('/'),
  title: 'TRUE Granada: rutas en e-bike por el Albaicín con gente de todo el mundo',
  description:
    'Granada en e-bike desde Plaza Larga, con guía local y grupos pequeños. Tú eliges las paradas. Desde 45 € por persona, e-bike y casco incluidos. También barranquismo y vía ferrata.',
};

// Letra del texto: Figtree (sin licencia web de Avenir Next, [DATO]).
const figtree = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-texto', display: 'swap' });

// Ficha del negocio para Google (solo datos que ya están en la web).
const NEGOCIO = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'TRUE Granada',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://betrue.es',
  image: '/images/og-true.jpg',
  logo: '/images/logo-true.png',
  telephone: '+34689507099',
  address: { '@type': 'PostalAddress', streetAddress: 'Plaza Larga, Albaicín', addressLocality: 'Granada', addressCountry: 'ES' },
};

export default function Inicio() {
  return (
    <div className={`pagina-negra ${figtree.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(NEGOCIO) }} />
      <Nav transparente />
      <main>
        {/* Orden del plano: 1 hero · 2 esta semana · 3 la tarde · 4 TRUE Crew · 5 diseña · 6 más aventura · 7 mapa · 8 hostels y socios · 9 quiénes · 10 preguntas */}
        <PortadaTRUE />
        <Tarde />
        <Crew />
        <Disena />
        <MasAventura />
        <PlazaLargaMap />
        <HostelsSocios />
        <Quienes />
        <Preguntas />
      </main>
      <Footer />
    </div>
  );
}
