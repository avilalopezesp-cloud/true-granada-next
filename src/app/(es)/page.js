import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PortadaTRUE from '@/components/tablon/PortadaTRUE';
import { Figtree } from 'next/font/google';
import ExperienciasLista from '@/components/inicio/ExperienciasLista';
import PlazaLargaMap from '@/components/PlazaLargaMap';
import { AsiEsUnaSalida, EntradaDisena, TrueCrew, PruebaSocial, WinterEscape, QuienesSomos } from '@/components/inicio/Secciones';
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
        <PortadaTRUE />
        <AsiEsUnaSalida />
        <EntradaDisena />
        <div className="claro claro-papel">
          <ExperienciasLista />
        </div>
        <PruebaSocial />
        <TrueCrew />
        <WinterEscape />
        <PlazaLargaMap />
        <QuienesSomos />
      </main>
      <Footer />
    </div>
  );
}
