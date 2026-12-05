// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/colaboradores/socios/page';

export const metadata = {
  alternates: alt('/colaboradores/socios', 'en'),
  title: 'TRUE partners: bars, workshops and exchanges in Granada | TRUE Granada',
  description: 'We bring the group, you bring the night. We are looking for places in Granada that want to host small groups at the end of our e-bike rides.',
  robots: { index: false, follow: false },
  openGraph: { type: 'website', title: 'TRUE partners: bars, workshops and exchanges in Granada | TRUE Granada', description: 'We bring the group, you bring the night. We are looking for places in Granada that want to host small groups at the end of our e-bike rides.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
