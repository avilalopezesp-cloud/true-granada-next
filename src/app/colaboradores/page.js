import PartnersClient from '@/views/PartnersClient';
import { alt } from '@/i18n/rutas';

// Hostel partner programme. Not indexed and not linked from the menu until
// the partners decide to make it public.
export const metadata = {
  alternates: alt('/colaboradores'),
  title: 'Colabora con TRUE — Programa para hostels en Granada',
  description: 'Tus huéspedes preguntan qué hacer. Tú ganas desde 5 € por cada uno que viva una aventura con TRUE.',
  robots: { index: false, follow: false },
  openGraph: {
    type: 'website',
    title: 'Colabora con TRUE — Programa para hostels en Granada',
    description: 'Tus huéspedes preguntan qué hacer. Tú ganas desde 5 € por cada uno que viva una aventura con TRUE.',
    images: ['/images/ebike-real-3.jpg'],
    locale: 'es_ES',
  },
};

export default function ColaboradoresPage() {
  return <PartnersClient />;
}
