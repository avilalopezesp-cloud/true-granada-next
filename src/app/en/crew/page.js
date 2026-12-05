// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/crew/page';

export const metadata = {
  alternates: alt('/crew', 'en'),
  title: 'TRUE Crew: the hostel without walls in Granada | TRUE Granada',
  description: 'Wherever you are sleeping, Granada has a common room for you: Plaza Larga, in the Albaicín. Shared e-bike rides and people from all over the world.',
  openGraph: { type: 'website', title: 'TRUE Crew: the hostel without walls in Granada | TRUE Granada', description: 'Wherever you are sleeping, Granada has a common room for you: Plaza Larga, in the Albaicín. Shared e-bike rides and people from all over the world.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
