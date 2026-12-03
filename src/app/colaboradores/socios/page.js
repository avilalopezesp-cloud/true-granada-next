import SociosClient from './SociosClient';

// Igual que la de hostels: sin indexar hasta que haya socios reales.
export const metadata = {
  title: 'Socios de TRUE: bares, talleres e intercambios en Granada | TRUE Granada',
  description: 'Te llevamos el grupo, tú pones la noche. Buscamos locales en Granada que quieran recibir grupos pequeños al final de nuestras rutas en e-bike.',
  robots: { index: false, follow: false },
};

export default function Socios() {
  return <SociosClient />;
}
