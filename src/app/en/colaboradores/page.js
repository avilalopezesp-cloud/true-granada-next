// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/colaboradores/page';

export const metadata = {
  alternates: alt('/colaboradores', 'en'),
  title: 'Partner with TRUE — Programme for hostels in Granada',
  description: 'Your guests ask what to do. You earn from €5 for each one who lives an adventure with TRUE.',
  robots: { index: false, follow: false },
  openGraph: { type: 'website', title: 'Partner with TRUE — Programme for hostels in Granada', description: 'Your guests ask what to do. You earn from €5 for each one who lives an adventure with TRUE.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
