import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FAQAccordion from '@/components/FAQAccordion';
import FaqHero from './FaqHero';
import { alt } from '@/i18n/rutas';

export const metadata = {
  alternates: alt('/preguntas-frecuentes'),
  title: 'Preguntas frecuentes | TRUE Granada',
  description: 'Dónde quedamos, cuánto cuesta la ruta en e-bike, cómo se reserva y más. Todo lo que nos preguntáis antes de venir a una experiencia de TRUE en Granada.',
  openGraph: {
    type: 'website',
    title: 'Preguntas frecuentes | TRUE Granada',
    description: 'Todo lo que nos preguntáis antes de venir.',
    locale: 'es_ES',
  },
};

export default function FAQPage() {
  return (
    <div className="pagina-negra">
      <Nav />
      <main className="claro">
        <FaqHero />
        <section className="px-[clamp(20px,4.4vw,64px)] pb-[clamp(80px,10vw,150px)]">
          <FAQAccordion />
        </section>
      </main>
      <Footer />
    </div>
  );
}
