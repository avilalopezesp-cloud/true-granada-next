import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PortadaTRUE from '@/components/tablon/PortadaTRUE';
import PlazaLargaMap from '@/components/PlazaLargaMap';
import Animaciones from '@/components/tablon/Animaciones';
import { Tarde, Crew, Muro, Disena, MasAventura, Naturaleza, Quienes, Preguntas, Colabora, Revelar, Cinta } from '@/components/tablon/Secciones';
import { alt } from '@/i18n/rutas';

export const metadata = {
  alternates: alt('/'),
  title: 'TRUE Granada: rutas en e-bike por el Albaicín con gente de todo el mundo',
  description:
    'Granada en e-bike desde Plaza Larga, con guía local y grupos pequeños. Tú eliges las paradas. Desde 45 € por persona, e-bike y casco incluidos. También barranquismo y vía ferrata.',
};

// Letra: Erode en todo, como betrue.es (auditoría 16 dic; antes Figtree en el texto).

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
    <div className="pagina-negra">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(NEGOCIO) }} />
      <Nav transparente />
      <main>
        {/* Orden (auditoría 16 dic): 1 hero · 2 esta semana · 3 la tarde · 4 TRUE Crew + muro · 5 diseña · 6 más aventuras y packs · 7 mapa · 8 naturaleza e ideas · 9 quiénes · 10 preguntas · colabora (discreto) */}
        <PortadaTRUE />
        <Tarde />
        <Crew />
        <Muro />
        <Disena />
        <MasAventura />
        <Cinta />
        <PlazaLargaMap />
        <Naturaleza />
        <Quienes />
        <Preguntas />
        <Colabora />
        <Revelar />
        <Animaciones />
      </main>
      <Footer />
    </div>
  );
}
