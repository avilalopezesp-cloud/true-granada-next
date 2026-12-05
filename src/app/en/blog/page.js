// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/blog/page';

export const metadata = {
  alternates: alt('/blog', 'en'),
  title: 'Real Granada — Guides for real travellers | TRUE Granada',
  description: 'Real guides and plans to live Granada like a local: adventure, nature, viewpoints and routes off the usual tourist trail.',
  openGraph: { type: 'website', title: 'Real Granada — Guides for real travellers | TRUE Granada', description: 'Real guides and plans to live Granada like a local: adventure, nature, viewpoints and routes off the usual tourist trail.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
