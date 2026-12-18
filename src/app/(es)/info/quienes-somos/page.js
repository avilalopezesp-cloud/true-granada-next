import InfoQR from '@/components/info/InfoQR';

export const metadata = {
  title: 'TRUE Granada',
  robots: { index: false, follow: true },
};

export default function Pagina() {
  return <InfoQR seccion="quienes-somos" />;
}
