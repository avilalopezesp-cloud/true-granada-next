import ColaboraClient from './ColaboraClient';

// «Colabora con nosotros» (auditoría 16 dic): un solo formulario para alojamientos, hostels, bares y talleres.
// Las páginas /colaboradores (hostels) y /colaboradores/socios siguen existiendo, sin enlace público,
// para mandarlas por enlace cuando contactéis a un negocio.
export const metadata = {
  title: 'Colabora con TRUE | TRUE Granada',
  description: '¿Tienes un alojamiento, un hostel, un bar o un taller en Granada? Cuéntanos y vemos cómo colaborar.',
  robots: { index: false, follow: true },
};

export default function Colabora() {
  return <ColaboraClient />;
}
