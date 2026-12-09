import { getDB, json, salidasAbiertasDB } from '@/lib/db';
import { admin } from '@/lib/auth';
import { franjaDe, paisDe } from '@/lib/semana';

// Panel /admin: leer y guardar cada tabla. Solo columnas de esta lista.
const TABLAS = {
  salidas: { pk: 'id', cols: ['id', 'fecha', 'franja', 'hora', 'plan', 'plazas', 'minimo', 'apuntados_fuera', 'estado', 'socio_id', 'socio_estado', 'nota', 'confirmada'], borrar: true },
  reservas: { pk: 'id', cols: ['estado', 'salida_id', 'personas', 'contacto', 'importe', 'senal', 'nota', 'nombre', 'pais', 'permiso', 'asistio'], borrar: false, soloEditar: true },
  planes: { pk: 'id', cols: ['id', 'nombre', 'hora', 'dias', 'fechas', 'tipo', 'precio', 'precio_corto', 'que', 'donde', 'para', 'ruta', 'encaja', 'adultos', 'nuevo', 'plazas', 'ejemplo', 'activo', 'orden'], borrar: false },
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
  planes: async (db) => (await db.prepare('SELECT * FROM planes ORDER BY activo DESC, orden, hora').all()).results,
};

const num = (n) => String(Math.floor(Math.random() * 10 ** n)).padStart(n, '0');

// Reserva añadida a mano en una salida (llegó por WhatsApp o en persona).
async function aMano(db, b) {
  const s = b.salida || {};
  const plan = await db.prepare('SELECT * FROM planes WHERE id = ?').bind(String(s.plan || '')).first();
  if (!plan || !/^\d{4}-\d{2}-\d{2}$/.test(s.fecha || '')) return json({ error: 'plan o día' }, 400);
  const id = `${s.fecha}-${franjaDe(plan.hora)}-${plan.id}`;
  await db.prepare('INSERT OR IGNORE INTO salidas (id, fecha, franja, hora, plan, plazas) VALUES (?,?,?,?,?,?)')
    .bind(id, s.fecha, franjaDe(plan.hora), plan.hora, plan.id, plan.plazas).run();
  const nombre = String(b.nombre || '').trim().slice(0, 40);
  if (!nombre) return json({ error: 'falta el nombre' }, 400);
  const personas = Math.min(Math.max(Number(b.personas) || 1, 1), 20);
  const ebike = plan.tipo === 'ebike';
  for (let i = 0; i < 6; i++) {
    const codigo = ebike ? `TRUE-${num(4)}` : `TRUE-CREW-${num(3)}`;
    try {
      await db.prepare(`INSERT INTO reservas (codigo, estado, salida_id, modo, personas, fecha, franja, compartida, nombre_ruta, pasaporte, contacto, senal, nota, plan, hora, nombre, pais, permiso, origen)
        VALUES (?, 'confirmada', ?, 'mano', ?, ?, ?, 1, ?, '{}', ?, 'no', 'Añadida a mano en el panel.', ?, ?, ?, ?, 0, 'mano')`)
        .bind(codigo, id, personas, s.fecha, franjaDe(plan.hora), plan.nombre, String(b.contacto || '').slice(0, 80) || null, plan.id, plan.hora, nombre,
          /^[A-Z]{2}$/.test(b.pais || '') ? b.pais : paisDe(b.contacto)).run();
      return json({ ok: true, codigo, salida_id: id });
    } catch (e) { if (!String(e).includes('UNIQUE')) throw e; }
  }
  return json({ error: 'no se pudo' }, 500);
}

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
  if (recurso === 'reservas' && b.accion === 'mano') return aMano(db, b);
  if (b.accion === 'borrar') {
    if (!t.borrar) return json({ error: 'no se borra' }, 400);
    await db.prepare(`DELETE FROM ${recurso} WHERE ${t.pk} = ?`).bind(b.id).run();
    return json({ ok: true });
  }
  const f = b.fila || {};
  if (recurso === 'salidas' && !f.id) f.id = `${f.fecha}-${f.franja}-${f.plan}`;
  if (recurso === 'planes' && !f.id) f.id = String(f.nombre || 'plan').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30) + '-' + num(3);
  if (recurso === 'colaboradores') {
    if (f.codigo) f.codigo = String(f.codigo).toUpperCase().replace(/[^A-Z]/g, '').slice(0, 4) || null;
    if (!f.id) f.id = String(f.nombre || '').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
  }
  // Enlace privado del portal: se crea al dar de alta y se cambia con accion 'nuevo_token'.
  if (recurso === 'colaboradores' && (b.accion === 'nuevo_token' || !(f.id && (await db.prepare('SELECT 1 FROM colaboradores WHERE id = ?').bind(f.id).first())))) {
    f.token = [...crypto.getRandomValues(new Uint8Array(18))].map((n) => n.toString(16).padStart(2, '0')).join('');
  } else delete f.token;
  const cols = t.cols.filter((c) => c in f);
  // '' pasa a null, salvo en los campos de planes que son texto obligatorio (días y fechas vacíos son válidos).
  const vacioValido = recurso === 'planes' ? ['dias', 'fechas', 'encaja'] : [];
  const vals = cols.map((c) => (f[c] === '' && !vacioValido.includes(c) ? null : f[c]));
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
