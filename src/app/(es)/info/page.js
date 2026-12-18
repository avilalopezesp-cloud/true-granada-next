import InfoQR from '@/components/info/InfoQR';

// Destino del QR de la cargo bike: https://www.betrue.es/info?src=bici (no cambiar la ruta, está impresa).
export const metadata = {
  title: 'TRUE Granada · ¿Has visto la bici?',
  description: 'Salidas en e-bike por el Albaicín, barranquismo y vía ferrata en grupos pequeños, desde Plaza Larga.',
  robots: { index: false, follow: true },
};

export default function Info() {
  return <InfoQR />;
}
