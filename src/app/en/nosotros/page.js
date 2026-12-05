// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/nosotros/page';

export const metadata = {
  alternates: alt('/nosotros', 'en'),
  title: 'About us — TRUE Granada',
  description: 'We are locals from the Albaicín. We listen first and design the Granada most people never get to see — no catalogues, no crowds.',
  openGraph: { type: 'website', title: 'About us — TRUE Granada', description: 'We are locals from the Albaicín. We listen first and design the Granada most people never get to see — no catalogues, no crowds.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
