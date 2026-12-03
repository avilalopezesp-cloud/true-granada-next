// Salidas compartidas abiertas: la misma lista alimenta /disena y /crew.
// Forma de la futura tabla `salidas` de Supabase (fase 4 de M-016): cuando exista,
// esta lista se lee de ahí y el panel /admin la mantiene. Hasta entonces se rellena a mano.
// Nada inventado: solo salen las marcadas `confirmado: true`, con apuntados y plazas reales.
//   fecha 'AAAA-MM-DD' · franja 'manana' | 'tarde' · plan: id de PLANES · minimo: personas para salir
export const SALIDAS = [];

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
