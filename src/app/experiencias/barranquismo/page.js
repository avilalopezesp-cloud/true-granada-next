import { EXPERIENCES_ES } from '@/data/experiences';
import BarranquismoClient from './BarranquismoClient';
import { alt } from '@/i18n/rutas';

const exp = EXPERIENCES_ES.barranquismo;

export const metadata = {
  alternates: alt('/experiencias/barranquismo'),
  title: `${exp.name} — TRUE Granada`,
  description: exp.desc,
  openGraph: {
    type: 'website',
    title: `${exp.name} — TRUE Granada`,
    description: exp.desc,
    images: [exp.cover],
    locale: 'es_ES',
  },
};

export default function BarranquismoPage() {
  return <BarranquismoClient />;
}
