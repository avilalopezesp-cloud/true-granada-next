// Alta (o cambio de contraseña) de un operador del panel /admin.
// Uso: node scripts/alta-admin.mjs   → pide email y contraseña (no se ve al escribir).
// Añade --local para la base de datos de pruebas.
import { execFileSync } from 'node:child_process';
import { webcrypto as crypto } from 'node:crypto';
import readline from 'node:readline';

const pregunta = (q, oculto) => new Promise((ok) => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
  if (oculto) rl._writeToOutput = (s) => { if (s.includes(q)) process.stdout.write(s); };
  rl.question(q, (r) => { rl.close(); if (oculto) process.stdout.write('\n'); ok(r); });
});

const email = (await pregunta('Email: ')).toLowerCase().trim();
const pass = await pregunta('Contraseña (mín. 10 caracteres): ', true);
if (!email.includes('@') || pass.length < 10) { console.error('Email o contraseña no válidos.'); process.exit(1); }
const salt = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('');
const enc = new TextEncoder();
const key = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']);
const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode(salt), iterations: 100000 }, key, 256);
const hash = [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, '0')).join('');
const sql = `INSERT INTO admins (email, hash, salt) VALUES ('${email.replace(/'/g, "''")}', '${hash}', '${salt}') ON CONFLICT(email) DO UPDATE SET hash = excluded.hash, salt = excluded.salt;`;
execFileSync('npx', ['wrangler', 'd1', 'execute', 'true-db', process.argv.includes('--local') ? '--local' : '--remote', '--command', sql], { stdio: 'inherit' });
console.log(`Listo: ${email} ya puede entrar en /admin.`);
