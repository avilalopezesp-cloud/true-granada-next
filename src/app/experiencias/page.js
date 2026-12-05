import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ExperienciasLista from '@/components/inicio/ExperienciasLista';
import { alt } from '@/i18n/rutas';

export const metadata = {
  alternates: alt('/experiencias'),
  title: 'Experiencias en Granada: e-bike, barranquismo y vía ferrata | TRUE Granada',
  description: 'Rutas en e-bike por el Albaicín desde Plaza Larga, barranquismo en Río Verde y vía ferrata. Guías locales, grupos pequeños y reserva por WhatsApp.',
  openGraph: {
    type: 'website',
    title: 'Experiencias en Granada | TRUE Granada',
    description: 'E-bike por el Albaicín, barranquismo y vía ferrata, con guías locales.',
    locale: 'es_ES',
  },
};

export default function ExperienciasPage() {
  return (
    <div className="pagina-negra">
      <Nav />
      <main className="pt-[72px]">
        <ExperienciasLista fotos comoH1 />
      </main>
      <Footer />
    </div>
  );
}
