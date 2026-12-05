// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/winter-escape/page';

export const metadata = {
  alternates: alt('/winter-escape', 'en'),
  title: 'TRUE Winter Escape — Granada, January 2027',
  description: 'A week of adventure, culture and nature in Granada: via ferrata, canyoning, snowshoes in Sierra Nevada, e-bike to Guadix, the Alhambra and flamenco.',
  openGraph: { type: 'website', title: 'TRUE Winter Escape — Granada, January 2027', description: 'A week of adventure, culture and nature in Granada: via ferrata, canyoning, snowshoes in Sierra Nevada, e-bike to Guadix, the Alhambra and flamenco.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
