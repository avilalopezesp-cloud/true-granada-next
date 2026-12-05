import CrewClient from './CrewClient';
import { alt } from '@/i18n/rutas';

export const metadata = {
  alternates: alt('/crew'),
  title: 'TRUE Crew: el hostel sin paredes de Granada | TRUE Granada',
  description:
    'Duermas donde duermas, en Granada tienes un salón: Plaza Larga, en el Albaicín. Salidas compartidas en e-bike y gente de todo el mundo.',
};

export default function Crew() {
  return <CrewClient />;
}
