// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/page';

export const metadata = {
  alternates: alt('/', 'en'),
  title: 'TRUE Granada: e-bike rides through the Albaicín with people from all over the world',
  description: 'Granada by e-bike from Plaza Larga, with a local guide and small groups. You choose the stops. From €45 per person, e-bike and helmet included. Canyoning and via ferrata too.',
  openGraph: { type: 'website', title: 'TRUE Granada: e-bike rides through the Albaicín with people from all over the world', description: 'Granada by e-bike from Plaza Larga, with a local guide and small groups. You choose the stops. From €45 per person, e-bike and helmet included. Canyoning and via ferrata too.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
