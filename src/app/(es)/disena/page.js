import Cuestionario from '@/components/cuestionario/Cuestionario';
import { Figtree } from 'next/font/google';
import { alt } from '@/i18n/rutas';

export const metadata = {
  alternates: alt('/disena'),
  title: 'Diseña tu Granada: tu ruta en e-bike por el Albaicín | TRUE Granada',
  description:
    'Mira lo que hay esta semana en TRUE o diseña tu ruta: con quién vienes, el día, las paradas y cómo acabar la tarde. Te llevas tu pasaporte con tu nombre de cabra, tu mapa y tu código.',
};

// Letra del texto: Figtree (sin licencia web de Avenir Next, [DATO]).
const figtree = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--f-texto', display: 'swap' });

export default function Disena() {
  return <div className={figtree.variable}><Cuestionario /></div>;
}
