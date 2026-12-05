// Versión en inglés: la misma página con el idioma fijado por la URL.
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';
import Page from '@/app/(es)/contacto/page';

export const metadata = {
  alternates: alt('/contacto', 'en'),
  title: 'Contact — TRUE Granada',
  description: 'Message us on WhatsApp or email. No forms, no waiting — we reply in under an hour.',
  openGraph: { type: 'website', title: 'Contact — TRUE Granada', description: 'Message us on WhatsApp or email. No forms, no waiting — we reply in under an hour.', locale: 'en_GB' },
};

export default function PageEn(props) {
  return <LanguageProvider lang="en"><Page {...props} /></LanguageProvider>;
}
