// «Diseña tu Granada» (M-016 fase 1, plano v2 del 2026-12-07): datos y reglas.
// Textos copiados del plano (docs/true/plano/plano-web.html, pestaña Cuestionario).
// Ids de paradas y finales iguales que antes para que el panel siga leyendo los votos.
import { PARADAS } from '@/data/disena';

const XY = Object.fromEntries(PARADAS.map((p) => [p.id, { x: p.x, y: p.y }]));

// m = minutos, e = esfuerzo (1–3), t = tipo. Minutos, esfuerzo y viabilidad reales: [DATO].
export const STOPS = [
  { id: 'nicolas', n: 'Mirador de San Nicolás', m: 20, e: 1, t: 'vistas', f: 'La vista clásica: la Alhambra delante y Sierra Nevada detrás.', foto: '/images/blog/miradores/01-san-nicolas.jpg' },
  { id: 'tristes', n: 'Paseo de los Tristes', m: 20, e: 1, t: 'historia', f: 'El nombre viene de los cortejos fúnebres que pasaban por aquí hacia el cementerio.' },
  { id: 'sacro', n: 'Cuevas del Sacromonte', m: 35, e: 2, t: 'barrio', f: 'Barrio de casas cueva y cuna de la zambra gitana.' },
  { id: 'abadia', n: 'Abadía del Sacromonte', m: 25, e: 3, t: 'historia', f: 'Levantada en el siglo XVII tras el hallazgo de los Libros Plúmbeos.' },
  { id: 'llano', n: 'Llano de la Perdiz', m: 30, e: 3, t: 'vistas', f: 'Explanada en lo alto del cerro del Sol, con la ciudad a tus pies.', foto: '/images/blog/miradores/06-llano-de-la-perdiz.jpg' },
  { id: 'generalife', n: 'La Alhambra por arriba', m: 35, e: 3, t: 'naturaleza', f: 'Pinares de la Dehesa del Generalife, por encima de los palacios.' },
  { id: 'martires', n: 'Carmen de los Mártires', m: 30, e: 2, t: 'naturaleza', f: 'Jardín romántico del siglo XIX con pavos reales sueltos.' },
  { id: 'realejo', n: 'Grafitis del Realejo', m: 30, e: 1, t: 'arte', f: 'Muros firmados por El Niño de las Pinturas, el grafitero de Granada.' },
].map((s) => ({ ...s, ...XY[s.id] }));
export const ST = (id) => STOPS.find((s) => s.id === id);

export const LISTAS = [
  ['La clásica', ['nicolas', 'tristes', 'sacro']],
  ['Romántica', ['nicolas', 'martires']],
  ['La secreta', ['abadia', 'llano', 'generalife']],
  ['Arte y barrio', ['nicolas', 'sacro', 'realejo']],
];

// Precios de los finales: de ejemplo en el plano, ningún socio confirmado → [DATO], no se muestran ni se suman.
export const FINALS = [
  { id: 'tapas', n: 'Tapas en el Albaicín', s: 'Dos bares de barrio con el guía · 1 h', m: 60 },
  { id: 'cueva', n: 'Flamenco en una cueva', s: 'Espectáculo en el Sacromonte · 1 h 15', m: 75, noche: true },
  { id: 'jazz', n: 'Flamenco y jazz en directo', s: 'Miércoles · Esa noche en un bar, de 21:00 a 23:00', m: 120, miercoles: true, adultos: true, noche: true },
  { id: 'taller', n: 'Taller de arte', s: 'Cerámica o grafiti · 1 h 30', m: 90 },
  { id: 'idiomas', n: 'Intercambio de idiomas', s: 'Gratis, tu consumición aparte · 1 h', m: 60, adultos: true },
  { id: 'mirador', n: 'Algo en un mirador', s: 'Cerrar mirando la Alhambra · 30 min', m: 30 },
  { id: 'nada', n: 'Sin final', s: 'Solo la ruta', m: 0 },
];
export const FI = (id) => FINALS.find((f) => f.id === id);

// [clave, título, subtítulo, texto del ticket]
export const COMO = [
  ['solo', 'Voy solo/a', 'Y con ganas de conocer gente', 'Solo/a'],
  ['pareja', 'En pareja', 'Plan cita o plan colegas', 'En pareja'],
  ['amigos', 'Con amigos', 'Decidimos juntos', 'Con amigos'],
  ['familia', 'En familia', 'Con peques o mayores', 'En familia'],
  ['hostel', 'Estoy en un hostel', 'Únete a la gente de otros hostels', 'Hostel'],
];
export const HOSTELS = [['Oripando Hostel', 'ORI'], ['Central House', 'CEN'], ['Otro hostel', 'OTR']];
export const APORTA = ['Pongo la conversación', 'Hago las fotos', 'Me sé las leyendas', 'Encuentro el mejor bar', 'Escucho y disfruto'];

// Reglas (02-cuestionario).
export const tier = (n) => (n <= 3 ? 55 : n <= 5 ? 50 : 45);
export const minutos = (paradas) => 30 + paradas.reduce((a, id) => a + ST(id).m, 0);
export const esfuerzo = (paradas) => { const e = paradas.reduce((a, id) => a + ST(id).e, 0); return e <= 3 ? 'Suave' : e <= 7 ? 'Medio' : 'Alto'; };
export const hm = (m) => `${Math.floor(m / 60)} h${m % 60 ? ' ' + (m % 60) : ''}`;

export function nombreCabra(como, paradas, hora) {
  const q = { solo: 'Cabra', hostel: 'Cabra', pareja: 'Dos Cabras', amigos: 'Rebaño', familia: 'Familia Cabra' }[como] || 'Cabra';
  const c = {};
  paradas.forEach((id) => { const t = ST(id).t; c[t] = (c[t] || 0) + 1; });
  const top = Object.keys(c).sort((a, b) => c[b] - c[a])[0];
  const t = { vistas: 'Cazamiradores', historia: 'Cuentahistorias', barrio: 'de Barrio', naturaleza: 'de Monte', arte: 'del Grafiti' }[top] || 'Cazamiradores';
  return `${q} ${t} ${parseInt(hora, 10) < 12 ? 'de la Mañana' : 'del Atardecer'}`;
}
