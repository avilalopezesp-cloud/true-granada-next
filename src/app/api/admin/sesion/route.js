import { getDB, json } from '@/lib/db';
import { admin, cookieFuera, cookieSesion, hashPass } from '@/lib/auth';

export async function GET(request) {
  const email = await admin(request);
  return json({ email }, email ? 200 : 401);
}

// Entrar: { email, pass }. Salir: { salir: true }.
export async function POST(request) {
  const b = await request.json().catch(() => ({}));
  if (b.salir) return new Response(null, { status: 204, headers: { 'Set-Cookie': cookieFuera } });
  const fila = await (await getDB()).prepare('SELECT hash, salt FROM admins WHERE email = ?').bind(String(b.email || '').toLowerCase().trim()).first();
  if (!fila || (await hashPass(String(b.pass || ''), fila.salt)) !== fila.hash) {
    await new Promise((r) => setTimeout(r, 600));
    return json({ ok: false }, 401);
  }
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json', 'Set-Cookie': await cookieSesion(String(b.email).toLowerCase().trim()) } });
}
