import { getDB, json } from '@/lib/db';

// Público: guarda el pasaporte cuando el viajero pulsa «Reservar por WhatsApp».
// Sin datos personales: el contacto lo añade el operador al hablar por WhatsApp.
const txt = (v, n = 80) => (typeof v === 'string' ? v.slice(0, n) : null);

export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false }, 400); }
  const codigo = txt(b.codigo, 24);
  if (!codigo || !/^TRUE-[A-Z0-9-]+$/.test(codigo)) return json({ ok: false }, 400);
  const pasaporte = JSON.stringify(b.pasaporte ?? {});
  if (pasaporte.length > 8000) return json({ ok: false }, 413);
  const db = await getDB();
  let salida = txt(b.salida_id, 60);
  if (salida && !(await db.prepare("SELECT 1 FROM salidas WHERE id = ? AND estado = 'abierta'").bind(salida).first())) salida = null;
  await db.prepare(`INSERT INTO reservas (codigo, salida_id, modo, personas, fecha, franja, compartida, hostel_codigo, nombre_ruta, pasaporte)
    VALUES (?,?,?,?,?,?,?,?,?,?)
    ON CONFLICT(codigo) DO UPDATE SET pasaporte = excluded.pasaporte, salida_id = excluded.salida_id, personas = excluded.personas WHERE reservas.estado = 'nueva'`)
    .bind(codigo, salida, txt(b.modo, 12), Math.min(Math.max(Number(b.personas) || 1, 1), 30), txt(b.fecha, 10), txt(b.franja, 8), b.compartida ? 1 : 0, txt(b.hostel_codigo, 8), txt(b.nombre_ruta, 120), pasaporte)
    .run();
  return json({ ok: true });
}
