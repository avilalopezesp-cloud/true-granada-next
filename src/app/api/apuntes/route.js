import { getDB, json } from '@/lib/db';
import { diasTablon, tocaPlan, salidaId, franjaDe, paisDe, precioPersona } from '@/lib/semana';

// Público: «Me apunto» desde el tablón. Guarda nombre de pila y WhatsApp o email
// (solo en la base de datos). La señal va en modo prueba: no se cobra nada.
const txt = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
const num = (n) => String(Math.floor(Math.random() * 10 ** n)).padStart(n, '0');

export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false }, 400); }
  const db = await getDB();

  // Freno contra envíos en bucle: como mucho 15 apuntes por minuto en toda la web.
  const ult = await db.prepare("SELECT COUNT(*) n FROM reservas WHERE origen = 'tablon' AND creada >= datetime('now','-1 minute')").first();
  if (ult.n >= 15) return json({ ok: false, error: 'espera' }, 429);

  const fecha = txt(b.fecha, 10), planId = txt(b.plan, 40);
  const dia = diasTablon().find((d) => d.fecha === fecha);
  const plan = await db.prepare('SELECT * FROM planes WHERE id = ? AND activo = 1').bind(planId).first();
  if (!dia || !plan) return json({ ok: false, error: 'plan' }, 400);
  const id = salidaId(fecha, plan.hora, plan.id);
  const salida = await db.prepare('SELECT * FROM salidas WHERE id = ?').bind(id).first();
  if (!tocaPlan(plan, fecha, dia.dow) && !salida) return json({ ok: false, error: 'plan' }, 400);
  if (salida && salida.estado !== 'abierta') return json({ ok: false, error: 'cerrada' }, 409);

  const modo = ['gratis', 'senal', 'whatsapp'].includes(b.modo) ? b.modo : null;
  const ebike = plan.tipo === 'ebike';
  if (!modo || (modo === 'gratis') === ebike) return json({ ok: false }, 400);
  const nombre = txt(b.nombre, 40), contacto = txt(b.contacto, 80);
  if (modo !== 'whatsapp' && (!nombre || contacto.length < 5)) return json({ ok: false, error: 'datos' }, 400);
  if (modo === 'senal' && !b.acepto) return json({ ok: false, error: 'condiciones' }, 400);
  const personas = ebike ? Math.min(Math.max(Number(b.personas) || 1, 1), 12) : 1;

  // Plazas: los que van (reales) + los nuevos no pueden pasar del máximo.
  const plazas = salida?.plazas || plan.plazas;
  const van = await db.prepare(`SELECT COALESCE(SUM(personas),0) n FROM reservas WHERE salida_id = ?
    AND (estado = 'confirmada' OR (estado = 'nueva' AND origen = 'tablon' AND modo != 'whatsapp'))`).bind(id).first();
  if ((salida?.apuntados_fuera || 0) + van.n + personas > plazas) return json({ ok: false, error: 'completo' }, 409);

  await db.prepare('INSERT OR IGNORE INTO salidas (id, fecha, franja, hora, plan, plazas) VALUES (?,?,?,?,?,?)')
    .bind(id, fecha, franjaDe(plan.hora), plan.hora, plan.id, plan.plazas).run();

  const hostel = /^[A-Z]{3,4}$/.test(b.hostel || '') ? b.hostel : null;
  const pasaporte = JSON.stringify({ origen: 'tablon', plan: plan.id, nombre_plan: plan.nombre, fecha, hora: plan.hora, personas, modo });
  const importe = ebike ? precioPersona(personas) * personas : null;
  for (let i = 0; i < 5; i++) {
    const codigo = !ebike ? `TRUE-CREW-${num(3)}` : hostel ? `TRUE-${hostel}-${num(4)}` : `TRUE-${num(4)}`;
    try {
      await db.prepare(`INSERT INTO reservas (codigo, estado, salida_id, modo, personas, fecha, franja, compartida, hostel_codigo,
          nombre_ruta, pasaporte, contacto, importe, senal, nota, plan, hora, nombre, pais, permiso, origen)
        VALUES (?,?,?,?,?,?,?,1,?,?,?,?,?,?,?,?,?,?,?,?, 'tablon')`)
        .bind(codigo, ebike ? 'nueva' : 'confirmada', id, modo, personas, fecha, franjaDe(plan.hora), hostel, plan.nombre, pasaporte,
          contacto || null, importe, modo === 'senal' ? 'pendiente' : 'no',
          modo === 'senal' ? 'Señal en modo prueba: no se ha cobrado nada.' : modo === 'whatsapp' ? 'Pidió reservar por WhatsApp.' : null,
          plan.id, plan.hora, nombre || null, paisDe(contacto), b.permiso ? 1 : 0)
        .run();
      return json({ ok: true, codigo });
    } catch (e) {
      if (!String(e).includes('UNIQUE')) throw e;
    }
  }
  return json({ ok: false }, 500);
}
