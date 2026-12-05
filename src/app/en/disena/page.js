// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/disena/page';

export const metadata = {
  alternates: alt('/disena', 'en'),
  title: 'Design your Granada: your e-bike route through the Albaicín | TRUE Granada',
  description: 'Choose who you are coming with, the day, the stops and how to end the evening. Take your route drawn on a passport and book it on WhatsApp. Starts at Plaza Larga.',
  openGraph: { type: 'website', title: 'Design your Granada: your e-bike route through the Albaicín | TRUE Granada', description: 'Choose who you are coming with, the day, the stops and how to end the evening. Take your route drawn on a passport and book it on WhatsApp. Starts at Plaza Larga.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
