import { cf } from './db';

// Panel /admin: usuario y contraseña (PBKDF2) y una cookie firmada de 12 h.
const enc = new TextEncoder();
const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');

export async function hashPass(pass, salt) {
  const key = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 100000 }, key, 256);
  return hex(bits);
}

async function hmac(texto) {
  const secreto = (await cf()).SESSION_SECRET;
  if (!secreto) throw new Error('Falta SESSION_SECRET');
  const key = await crypto.subtle.importKey('raw', enc.encode(secreto), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', key, enc.encode(texto)));
}

const COOKIE = 'true_admin';
export async function cookieSesion(email) {
  const datos = `${email}|${Date.now() + 12 * 3600e3}`;
  const valor = `${btoa(datos)}.${await hmac(datos)}`;
  return `${COOKIE}=${valor}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=43200`;
}
export const cookieFuera = `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;

// Devuelve el email del operador o null.
export async function admin(request) {
  const c = (request.headers.get('cookie') || '').split(/;\s*/).find((x) => x.startsWith(`${COOKIE}=`));
  if (!c) return null;
  const [b64, firma] = c.slice(COOKIE.length + 1).split('.');
  try {
    const datos = atob(b64);
    if (firma !== (await hmac(datos))) return null;
    const [email, exp] = datos.split('|');
    return Number(exp) > Date.now() ? email : null;
  } catch { return null; }
}
