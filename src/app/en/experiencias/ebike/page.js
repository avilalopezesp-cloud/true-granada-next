// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import { getExperiences } from '@/data/experiences';
import Page from '@/app/(es)/experiencias/ebike/page';

const exp = getExperiences('en').ebike;

export const metadata = {
  alternates: alt('/experiencias/ebike', 'en'),
  title: `${exp.name} — TRUE Granada`,
  description: exp.desc,
  openGraph: { type: 'website', title: `${exp.name} — TRUE Granada`, description: exp.desc, images: [exp.cover], locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
