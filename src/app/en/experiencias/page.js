// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/experiencias/page';

export const metadata = {
  alternates: alt('/experiencias', 'en'),
  title: 'Experiences in Granada: e-bike, canyoning and via ferrata | TRUE Granada',
  description: 'E-bike rides through the Albaicín from Plaza Larga, canyoning in Río Verde and via ferrata. Local guides, small groups and booking on WhatsApp.',
  openGraph: { type: 'website', title: 'Experiences in Granada: e-bike, canyoning and via ferrata | TRUE Granada', description: 'E-bike rides through the Albaicín from Plaza Larga, canyoning in Río Verde and via ferrata. Local guides, small groups and booking on WhatsApp.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
