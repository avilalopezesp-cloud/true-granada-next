// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/preguntas-frecuentes/page';

export const metadata = {
  alternates: alt('/preguntas-frecuentes', 'en'),
  title: 'FAQ | TRUE Granada',
  description: 'Where we meet, how much the e-bike ride costs, how to book and more. Everything you ask us before coming on a TRUE experience in Granada.',
  openGraph: { type: 'website', title: 'FAQ | TRUE Granada', description: 'Where we meet, how much the e-bike ride costs, how to book and more. Everything you ask us before coming on a TRUE experience in Granada.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
