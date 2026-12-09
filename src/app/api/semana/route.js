import { getDB, json } from '@/lib/db';
import { diasTablon, tocaPlan, salidaId, horaGranada, hoyGranada } from '@/lib/semana';

// Público: el tablón de los próximos 7 días con «van N» y «quién va» reales.
// «Quién va» solo lleva nombre de pila y país de quien dio permiso.
export async function GET() {
  const db = await getDB();
  const dias = diasTablon();
  const desde = dias[0].fecha, hasta = dias[6].fecha;
  const [{ results: planes }, { results: salidas }, { results: gente }] = await Promise.all([
    db.prepare('SELECT * FROM planes WHERE activo = 1 ORDER BY hora, orden').all(),
    db.prepare('SELECT * FROM salidas WHERE fecha BETWEEN ? AND ?').bind(desde, hasta).all(),
    db.prepare(`SELECT salida_id, personas, nombre, pais, permiso FROM reservas
      WHERE salida_id IN (SELECT id FROM salidas WHERE fecha BETWEEN ? AND ?)
        AND (estado = 'confirmada' OR (estado = 'nueva' AND origen = 'tablon' AND modo != 'whatsapp'))`).bind(desde, hasta).all(),
  ]);
  const porId = Object.fromEntries(planes.map((p) => [p.id, p]));
  const salidaDe = Object.fromEntries(salidas.map((s) => [s.id, s]));
  const hoy = hoyGranada(), ahora = horaGranada();

  const tarjeta = (plan, fecha, s) => {
    const id = s?.id || salidaId(fecha, plan.hora, plan.id);
    const mios = gente.filter((g) => g.salida_id === id);
    const van = (s?.apuntados_fuera || 0) + mios.reduce((n, g) => n + (g.personas || 1), 0);
    return {
      id, fecha, plan: plan.id, nombre: plan.nombre, hora: s?.hora || plan.hora, tipo: plan.tipo,
      precio: plan.precio, precio_corto: plan.precio_corto, que: plan.que, donde: plan.donde, para: plan.para,
      ruta: plan.ruta, encaja: plan.encaja.split(',').filter(Boolean), adultos: !!plan.adultos, nuevo: !!plan.nuevo,
      ejemplo: !!plan.ejemplo, plazas: s?.plazas || plan.plazas, van,
      quien: mios.filter((g) => g.permiso && g.nombre).map((g) => ({ n: g.nombre, p: g.pais || '' })),
    };
  };

  const out = dias.map(({ fecha, dow }) => {
    const lista = [];
    const vistos = new Set();
    for (const p of planes) {
      if (!tocaPlan(p, fecha, dow)) continue;
      const id = salidaId(fecha, p.hora, p.id);
      const s = salidaDe[id];
      vistos.add(id);
      if (s && s.estado !== 'abierta') continue;
      lista.push(tarjeta(p, fecha, s));
    }
    // Salidas abiertas desde el panel o el cuestionario en días sin plan fijo.
    for (const s of salidas) {
      if (s.fecha !== fecha || vistos.has(s.id) || s.estado !== 'abierta' || !porId[s.plan]) continue;
      lista.push(tarjeta(porId[s.plan], fecha, s));
    }
    // Lo de hoy que ya ha empezado no se ofrece.
    const vivos = lista.filter((t) => !(fecha === hoy && t.hora <= ahora));
    return { fecha, dow, planes: vivos.sort((a, b) => a.hora.localeCompare(b.hora)) };
  });
  return json({ dias: out });
}
