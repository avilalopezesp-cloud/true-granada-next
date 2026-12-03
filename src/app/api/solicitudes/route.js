import { getDB, json } from '@/lib/db';

// Público: «Quiero colaborar» de /colaboradores/socios (además se abre WhatsApp).
export async function POST(request) {
  let b;
  try { b = await request.json(); } catch { return json({ ok: false }, 400); }
  const nombre = typeof b.nombre === 'string' ? b.nombre.trim().slice(0, 120) : '';
  if (!nombre) return json({ ok: false }, 400);
  const s = (v) => (typeof v === 'string' ? v.slice(0, 200) : null);
  await (await getDB()).prepare('INSERT INTO solicitudes (nombre, tipo, dias, grupo) VALUES (?,?,?,?)').bind(nombre, s(b.tipo), s(b.dias), s(b.grupo)).run();
  return json({ ok: true });
}
