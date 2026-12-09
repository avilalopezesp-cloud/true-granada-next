import { getDB, json } from '@/lib/db';
import { diasTablon, tocaPlan, salidaId, franjaDe, paisDe, precioPersona, hoyGranada, CUENTA } from '@/lib/semana';

// Público: «Me apunto» desde el tablón o el cuestionario, y «Reservar aquí» de una ruta propia.
// Guarda nombre de pila y WhatsApp o email (solo en la base de datos).
// La señal va en modo prueba: no se cobra nada (falta el alta de turismo activo y el seguro).
const txt = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const num = (n) => String(Math.floor(Math.random() * 10 ** n)).padStart(n, '0');
const CODIGO = /^TRUE-(?:CREW-\d{3}|(?:[A-Z]{3}-)?\d{4})$/;

export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false }, 400); }
  const db = await getDB();

  // Freno contra envíos en bucle: como mucho 15 por minuto en toda la web.
  const ult = await db.prepare("SELECT COUNT(*) n FROM reservas WHERE origen IN ('tablon','cuestionario') AND creada >= datetime('now','-1 minute')").first();
  if (ult.n >= 15) return json({ ok: false, error: 'espera' }, 429);

  const origen = b.origen === 'cuestionario' ? 'cuestionario' : 'tablon';
  const modo = ['gratis', 'senal', 'whatsapp', 'ruta'].includes(b.modo) ? b.modo : null;
  if (!modo) return json({ ok: false }, 400);
  const nombre = txt(b.nombre, 40), contacto = txt(b.contacto, 80);
  if (modo !== 'whatsapp' && (!nombre || contacto.length < 5)) return json({ ok: false, error: 'datos' }, 400);
  if ((modo === 'senal' || modo === 'ruta') && !b.acepto) return json({ ok: false, error: 'condiciones' }, 400);
  const hostel = /^[A-Z]{3,4}$/.test(b.hostel || '') ? b.hostel : null;
  const extra = b.pasaporte && typeof b.pasaporte === 'object' ? b.pasaporte : {};
  const fecha = txt(b.fecha, 10);

  // Ruta propia (cuestionario, «Diseñar la mía»): queda como solicitud por confirmar en el panel.
  if (modo === 'ruta') {
    const hoy = hoyGranada();
    const limite = new Date(Date.parse(hoy) + 366 * 864e5).toISOString().slice(0, 10);
    const hora = b.hora === '10:00' ? '10:00' : '16:00';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha) || fecha < hoy || fecha > limite) return json({ ok: false, error: 'fecha' }, 400);
    const personas = Math.min(Math.max(Number(b.personas) || 1, 1), 12);
    return guardar(db, b.codigo, hostel, false, {
      estado: 'nueva', salida_id: null, modo: 'ruta', personas, fecha, franja: franjaDe(hora), compartida: b.compartida ? 1 : 0,
      hostel, nombre_ruta: txt(b.nombre_ruta, 120) || 'Ruta propia', pasaporte: JSON.stringify({ ...extra, origen, fecha, hora, personas }),
      contacto, importe: precioPersona(personas) * personas, senal: 'pendiente', nota: 'Señal en modo prueba: no se ha cobrado nada.',
      plan: null, hora, nombre, pais: paisDe(contacto), permiso: b.permiso ? 1 : 0, origen,
    });
  }

  // Un plan del tablón (fijo o una salida abierta).
  const planId = txt(b.plan, 40);
  const dia = diasTablon().find((d) => d.fecha === fecha);
  const plan = await db.prepare('SELECT * FROM planes WHERE id = ? AND activo = 1').bind(planId).first();
  if (!dia || !plan) return json({ ok: false, error: 'plan' }, 400);
  const id = salidaId(fecha, plan.hora, plan.id);
  const salida = await db.prepare('SELECT * FROM salidas WHERE id = ?').bind(id).first();
  if (!tocaPlan(plan, fecha, dia.dow) && !salida) return json({ ok: false, error: 'plan' }, 400);
  if (salida && salida.estado !== 'abierta') return json({ ok: false, error: 'cerrada' }, 409);
  const ebike = plan.tipo === 'ebike';
  if ((modo === 'gratis') === ebike) return json({ ok: false }, 400);
  const personas = ebike ? Math.min(Math.max(Number(b.personas) || 1, 1), 12) : 1;

  // Plazas: los que van (reales) + los nuevos no pueden pasar del máximo.
  const plazas = salida?.plazas || plan.plazas;
  const van = await db.prepare(`SELECT COALESCE(SUM(personas),0) n FROM reservas WHERE salida_id = ? AND ${CUENTA}`).bind(id).first();
  if ((salida?.apuntados_fuera || 0) + van.n + personas > plazas) return json({ ok: false, error: 'completo' }, 409);

  await db.prepare('INSERT OR IGNORE INTO salidas (id, fecha, franja, hora, plan, plazas) VALUES (?,?,?,?,?,?)')
    .bind(id, fecha, franjaDe(plan.hora), plan.hora, plan.id, plan.plazas).run();

  return guardar(db, b.codigo, hostel, !ebike, {
    estado: ebike ? 'nueva' : 'confirmada', salida_id: id, modo, personas, fecha, franja: franjaDe(plan.hora), compartida: 1,
    hostel, nombre_ruta: plan.nombre,
    pasaporte: JSON.stringify({ ...extra, origen, plan: plan.id, nombre_plan: plan.nombre, fecha, hora: plan.hora, personas, modo }),
    contacto, importe: ebike ? precioPersona(personas) * personas : null, senal: modo === 'senal' ? 'pendiente' : 'no',
    nota: modo === 'senal' ? 'Señal en modo prueba: no se ha cobrado nada.' : modo === 'whatsapp' ? 'Pidió reservar por WhatsApp.' : null,
    plan: plan.id, hora: plan.hora, nombre, pais: paisDe(contacto), permiso: b.permiso ? 1 : 0, origen,
  });
}

// Inserta la reserva. Usa el código que trae el pasaporte si es válido y está libre; si no, uno nuevo.
async function guardar(db, pedido, hostel, crew, r) {
  for (let i = 0; i < 6; i++) {
    const codigo = i === 0 && CODIGO.test(pedido || '') && pedido.startsWith(crew ? 'TRUE-CREW-' : 'TRUE-') && (crew || !pedido.startsWith('TRUE-CREW-'))
      ? pedido : crew ? `TRUE-CREW-${num(3)}` : hostel ? `TRUE-${hostel}-${num(4)}` : `TRUE-${num(4)}`;
    try {
      await db.prepare(`INSERT INTO reservas (codigo, estado, salida_id, modo, personas, fecha, franja, compartida, hostel_codigo,
          nombre_ruta, pasaporte, contacto, importe, senal, nota, plan, hora, nombre, pais, permiso, origen)
        VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`)
        .bind(codigo, r.estado, r.salida_id, r.modo, r.personas, r.fecha, r.franja, r.compartida, r.hostel, r.nombre_ruta, r.pasaporte,
          r.contacto || null, r.importe, r.senal, r.nota, r.plan, r.hora, r.nombre || null, r.pais, r.permiso, r.origen)
        .run();
      return json({ ok: true, codigo });
    } catch (e) {
      if (!String(e).includes('UNIQUE')) throw e;
    }
  }
  return json({ ok: false }, 500);
}
