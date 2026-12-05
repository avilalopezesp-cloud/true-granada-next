import { getDB, json, salidasAbiertasDB } from '@/lib/db';
import { admin } from '@/lib/auth';

// Panel /admin: leer y guardar cada tabla. Solo columnas de esta lista.
const TABLAS = {
  salidas: { pk: 'id', cols: ['id', 'fecha', 'franja', 'hora', 'plan', 'plazas', 'minimo', 'apuntados_fuera', 'estado', 'socio_id', 'socio_estado', 'nota'], borrar: true },
  reservas: { pk: 'id', cols: ['estado', 'salida_id', 'personas', 'contacto', 'importe', 'senal', 'nota'], borrar: false, soloEditar: true },
  colaboradores: { pk: 'id', cols: ['id', 'tipo', 'nombre', 'codigo', 'contacto', 'comision', 'activo', 'token'], borrar: false },
  acuerdos: { pk: 'id', cols: ['colaborador_id', 'dia', 'hora', 'plazas', 'precio', 'nota'], borrar: true, auto: true },
  solicitudes: { pk: 'id', cols: ['estado'], borrar: false, soloEditar: true },
};

const LEER = {
  salidas: (db) => salidasAbiertasDB(db, { todas: true }),
  reservas: async (db) => (await db.prepare(`SELECT r.*, s.plan AS salida_plan FROM reservas r LEFT JOIN salidas s ON s.id = r.salida_id
    WHERE r.creada >= datetime('now','-120 day') ORDER BY r.creada DESC LIMIT 300`).all()).results,
  colaboradores: async (db) => (await db.prepare(`SELECT c.*,
      (SELECT COUNT(*) FROM reservas r WHERE r.hostel_codigo = c.codigo) AS reservas_total,
      (SELECT COUNT(*) FROM reservas r WHERE r.hostel_codigo = c.codigo AND r.estado = 'confirmada' AND substr(r.fecha,1,7) = strftime('%Y-%m','now')) AS confirmadas_mes,
      (SELECT COALESCE(SUM(r.importe),0) FROM reservas r WHERE r.hostel_codigo = c.codigo AND r.estado = 'confirmada' AND substr(r.fecha,1,7) = strftime('%Y-%m','now')) AS importe_mes
    FROM colaboradores c ORDER BY c.tipo, c.nombre`).all()).results,
  acuerdos: async (db) => (await db.prepare('SELECT a.*, c.nombre FROM acuerdos a JOIN colaboradores c ON c.id = a.colaborador_id ORDER BY c.nombre, a.dia').all()).results,
  solicitudes: async (db) => (await db.prepare('SELECT * FROM solicitudes ORDER BY creada DESC LIMIT 200').all()).results,
};

async function abrir(request, params) {
  if (!(await admin(request))) return { error: json({ error: 'sin sesión' }, 401) };
  const { recurso } = await params;
  if (!TABLAS[recurso]) return { error: json({ error: 'no existe' }, 404) };
  return { recurso, t: TABLAS[recurso], db: await getDB() };
}

export async function GET(request, { params }) {
  const { error, recurso, db } = await abrir(request, params);
  return error || json(await LEER[recurso](db));
}

export async function POST(request, { params }) {
  const { error, recurso, t, db } = await abrir(request, params);
  if (error) return error;
  const b = await request.json().catch(() => ({}));
  if (b.accion === 'borrar') {
    if (!t.borrar) return json({ error: 'no se borra' }, 400);
    await db.prepare(`DELETE FROM ${recurso} WHERE ${t.pk} = ?`).bind(b.id).run();
    return json({ ok: true });
  }
  const f = b.fila || {};
  if (recurso === 'salidas' && !f.id) f.id = `${f.fecha}-${f.franja}-${f.plan}`;
  if (recurso === 'colaboradores') {
    if (f.codigo) f.codigo = String(f.codigo).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) || null;
    if (!f.id) f.id = String(f.nombre || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  }
  // Enlace privado del portal: se crea al dar de alta y se cambia con accion 'nuevo_token'.
  if (recurso === 'colaboradores' && (b.accion === 'nuevo_token' || !(f.id && (await db.prepare('SELECT 1 FROM colaboradores WHERE id = ?').bind(f.id).first())))) {
    f.token = [...crypto.getRandomValues(new Uint8Array(18))].map((n) => n.toString(16).padStart(2, '0')).join('');
  } else delete f.token;
  const cols = t.cols.filter((c) => c in f);
  const vals = cols.map((c) => (f[c] === '' ? null : f[c]));
  const pk = f[t.pk];
  const existe = pk != null && (await db.prepare(`SELECT 1 FROM ${recurso} WHERE ${t.pk} = ?`).bind(pk).first());
  try {
    if (existe) {
      const set = cols.filter((c) => c !== t.pk);
      if (set.length) await db.prepare(`UPDATE ${recurso} SET ${set.map((c) => `${c} = ?`).join(', ')} WHERE ${t.pk} = ?`).bind(...set.map((c) => vals[cols.indexOf(c)]), pk).run();
    } else {
      if (t.soloEditar) return json({ error: 'no existe' }, 404);
      await db.prepare(`INSERT INTO ${recurso} (${cols.join(', ')}) VALUES (${cols.map(() => '?').join(', ')})`).bind(...vals).run();
    }
  } catch (e) {
    return json({ error: String(e.message || e).slice(0, 200) }, 400);
  }
  return json({ ok: true });
}
