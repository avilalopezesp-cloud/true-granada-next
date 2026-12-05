import { getDB, json } from '@/lib/db';

// Portal de colaboradores: cada uno ve solo lo suyo con su enlace privado (?k=token).
async function quien(request) {
  const k = new URL(request.url).searchParams.get('k') || '';
  if (!/^[a-f0-9]{36}$/.test(k)) return null;
  const db = await getDB();
  const c = await db.prepare('SELECT id, tipo, nombre, codigo, comision FROM colaboradores WHERE token = ? AND activo = 1').bind(k).first();
  return c ? { c, db } : null;
}

export async function GET(request) {
  const q = await quien(request);
  if (!q) return json({ error: 'enlace no válido' }, 404);
  const { c, db } = q;
  if (c.tipo === 'hostel') {
    // Sin datos personales del viajero: código, fecha, personas, estado e importe confirmado.
    const { results } = await db.prepare(`SELECT codigo, fecha, franja, personas, estado, CASE WHEN estado = 'confirmada' THEN importe END AS importe
      FROM reservas WHERE hostel_codigo = ? AND estado != 'cancelada' ORDER BY fecha DESC LIMIT 200`).bind(c.codigo).all();
    const mes = new Date().toISOString().slice(0, 7);
    const importeMes = results.filter((r) => r.estado === 'confirmada' && (r.fecha || '').startsWith(mes)).reduce((a, r) => a + (r.importe || 0), 0);
    return json({ ...c, reservas: results, importe_mes: importeMes, comision_mes: Math.round((importeMes * c.comision) / 100) });
  }
  const grupos = (await db.prepare(`SELECT s.id, s.fecha, s.franja, s.hora, s.plan, s.socio_estado,
      s.apuntados_fuera + COALESCE((SELECT SUM(r.personas) FROM reservas r WHERE r.salida_id = s.id AND r.estado = 'confirmada'), 0) AS personas,
      (SELECT GROUP_CONCAT(DISTINCT json_extract(r.pasaporte, '$.idioma')) FROM reservas r WHERE r.salida_id = s.id AND r.estado != 'cancelada') AS idiomas
    FROM salidas s WHERE s.socio_id = ? AND s.estado != 'cancelada' AND s.fecha >= date('now') ORDER BY s.fecha, s.franja`).bind(c.id).all()).results;
  const acuerdos = (await db.prepare('SELECT dia, hora, plazas, precio, nota FROM acuerdos WHERE colaborador_id = ? ORDER BY id').bind(c.id).all()).results;
  return json({ ...c, grupos, acuerdos });
}

// Socio: { salida_id, estado: 'confirmado' | 'no_puede' }.
export async function POST(request) {
  const q = await quien(request);
  if (!q || q.c.tipo !== 'socio') return json({ error: 'enlace no válido' }, 404);
  const b = await request.json().catch(() => ({}));
  if (!['confirmado', 'no_puede'].includes(b.estado)) return json({ error: 'estado' }, 400);
  const r = await q.db.prepare('UPDATE salidas SET socio_estado = ? WHERE id = ? AND socio_id = ?').bind(b.estado, String(b.salida_id || ''), q.c.id).run();
  return json({ ok: r.meta.changes === 1 });
}
