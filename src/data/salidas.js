// Salidas compartidas: viven en la tabla `salidas` de D1 (migrations/0001_inicial.sql),
// se abren en /admin y se leen con useSalidas() (/api/salidas) en /disena y /crew.
// Aquí solo quedan los nombres de los planes, los ejemplos de ?demo=1 y los filtros.
//   fecha 'AAAA-MM-DD' · franja 'manana' | 'tarde' · plan: id de PLANES · minimo: personas para salir

export const PLANES = {
  'golden-hour': { es: 'Golden Hour Ride', en: 'Golden Hour Ride' },
  'ride-lento': { es: 'Ride lento + desayuno', en: 'Slow ride + breakfast' },
};

// Solo con ?demo=1: ejemplos marcados como tales, con fechas relativas a hoy.
const dentro = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
export const salidasEjemplo = () => [
  { id: 'ej-1', fecha: dentro(2), franja: 'tarde', plan: 'golden-hour', apuntados: 4, plazas: 8, minimo: 2, confirmado: true },
  { id: 'ej-2', fecha: dentro(3), franja: 'manana', plan: 'ride-lento', apuntados: 1, plazas: 6, minimo: 2, confirmado: true },
  { id: 'ej-3', fecha: dentro(5), franja: 'tarde', plan: 'golden-hour', apuntados: 7, plazas: 8, minimo: 2, confirmado: true },
];

export const aFecha = (s) => { const [a, m, d] = s.fecha.split('-').map(Number); return new Date(a, m - 1, d); };

export function salidasAbiertas(lista = SALIDAS) {
  const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  return lista
    .filter((s) => s.confirmado && aFecha(s) >= hoy && s.apuntados < s.plazas)
    .sort((a, b) => a.fecha.localeCompare(b.fecha) || a.franja.localeCompare(b.franja));
}
