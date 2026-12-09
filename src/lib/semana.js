// Tablón «Esta semana en TRUE»: de hoy a dentro de 6 días, en hora de Granada.
// Lo usan /api/semana (leer) y /api/apuntes (apuntarse). Sin imports de servidor.

const TZ = 'Europe/Madrid';

// Fecha AAAA-MM-DD de hoy en Granada.
export function hoyGranada(ahora = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(ahora);
}
export function horaGranada(ahora = new Date()) {
  return new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', hour12: false }).format(ahora);
}

// Los 7 días del tablón: [{ fecha, dow }] (dow 0 = domingo).
export function diasTablon(ahora = new Date()) {
  const [y, m, d] = hoyGranada(ahora).split('-').map(Number);
  return Array.from({ length: 7 }, (_, i) => {
    const f = new Date(Date.UTC(y, m - 1, d + i));
    return { fecha: f.toISOString().slice(0, 10), dow: f.getUTCDay() };
  });
}

export const franjaDe = (hora) => (hora < '12:00' ? 'manana' : 'tarde');
export const salidaId = (fecha, hora, plan) => `${fecha}-${franjaDe(hora)}-${plan}`;

// ¿Toca este plan en esta fecha?
export function tocaPlan(plan, fecha, dow) {
  const dias = String(plan.dias || '').split(',').filter(Boolean).map(Number);
  const fechas = String(plan.fechas || '').split(',').map((s) => s.trim()).filter(Boolean);
  return dias.includes(dow) || fechas.includes(fecha);
}

// Precio e-bike por persona según el tamaño del grupo (02-cuestionario: reglas).
export const precioPersona = (n) => (n <= 3 ? 55 : n <= 5 ? 50 : 45);

// Bandera a partir del prefijo del WhatsApp. Solo lo que se puede saber del número.
const PREFIJOS = [
  ['351', 'PT'], ['353', 'IE'], ['420', 'CZ'], ['212', 'MA'], ['380', 'UA'], ['358', 'FI'], ['352', 'LU'], ['356', 'MT'],
  ['34', 'ES'], ['44', 'GB'], ['33', 'FR'], ['49', 'DE'], ['39', 'IT'], ['31', 'NL'], ['32', 'BE'], ['41', 'CH'],
  ['43', 'AT'], ['45', 'DK'], ['46', 'SE'], ['47', 'NO'], ['48', 'PL'], ['30', 'GR'], ['36', 'HU'], ['40', 'RO'],
  ['52', 'MX'], ['54', 'AR'], ['55', 'BR'], ['56', 'CL'], ['57', 'CO'], ['51', 'PE'], ['58', 'VE'], ['61', 'AU'],
  ['64', 'NZ'], ['81', 'JP'], ['82', 'KR'], ['86', 'CN'], ['90', 'TR'], ['91', 'IN'], ['27', 'ZA'], ['1', 'US'],
];
export function paisDe(contacto) {
  const s = String(contacto || '').replace(/[\s().-]/g, '');
  if (/^[67]\d{8}$/.test(s)) return 'ES';
  const m = s.match(/^(?:\+|00)(\d{6,15})$/);
  if (!m) return null;
  const hit = PREFIJOS.find(([p]) => m[1].startsWith(p));
  return hit ? hit[1] : null;
}
export const bandera = (pais) =>
  pais && /^[A-Z]{2}$/.test(pais) ? String.fromCodePoint(...[...pais].map((c) => 0x1f1a5 + c.charCodeAt(0))) : '';

// Quién cuenta en «van N»: reservas confirmadas y apuntes con datos del tablón o del cuestionario
// (los que solo pulsaron WhatsApp no cuentan hasta que el operador los confirma).
export const CUENTA = "(estado = 'confirmada' OR (estado = 'nueva' AND origen IN ('tablon','cuestionario') AND modo != 'whatsapp'))";
