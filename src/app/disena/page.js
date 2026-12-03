import DisenaClient from './DisenaClient';

export const metadata = {
  title: 'Diseña tu Granada: tu ruta en e-bike por el Albaicín | TRUE Granada',
  description:
    'Elige con quién vienes, el día, las paradas y cómo acabar la tarde. Te llevas tu ruta dibujada en un pasaporte y la reservas por WhatsApp. Salida desde Plaza Larga.',
};

export default function Disena() {
  return <DisenaClient />;
}
