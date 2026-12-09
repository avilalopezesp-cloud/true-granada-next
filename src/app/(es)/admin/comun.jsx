'use client';

// Piezas compartidas del Panel TRUE (/admin).
import { ST, FI } from '@/data/cuestionario';
import { diasTablon, tocaPlan, salidaId, franjaDe } from '@/lib/semana';

export const api = async (ruta, cuerpo) => {
  const r = await fetch(`/api/admin/${ruta}`, cuerpo ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) } : { cache: 'no-store' });
  if (r.status === 401) throw new Error('401');
  const d = await r.json();
  if (d?.error) throw new Error(d.error);
  return d;
};

export const C = 'rounded-lg border border-[#d9d0c0] bg-white px-3 py-2 text-[15px] text-[#1f1a14]';
export const B = 'rounded-lg bg-[#db662c] px-4 py-2 font-semibold text-black hover:bg-[#c4551f] disabled:opacity-50';
export const B2 = 'rounded-lg border border-[#cdbfa8] px-3 py-2 text-[14px] hover:bg-[#efe6d6] disabled:opacity-50';
export const CARD = 'rounded-2xl bg-white p-4 md:p-5';

export function Campo({ label, children, className = '' }) {
  return <label className={`flex flex-col gap-1 text-[13px] text-[#6b5c48] ${className}`}>{label}{children}</label>;
}
export function Tag({ children, tono }) {
  const t = { ok: 'bg-[#dcefdc] text-[#245a2e]', aviso: 'bg-[#fde6d6] text-[#a3471c]', gris: 'bg-[#ece6da] text-[#6b5c48]', fase: 'bg-[#1f1a14] text-white' }[tono] || 'bg-[#ece6da] text-[#3d3326]';
  return <span className={`inline-block whitespace-nowrap rounded-full px-2 py-0.5 text-[12px] font-semibold ${t}`}>{children}</span>;
}
export function Barra({ va, plazas, minimo }) {
  return (
    <div className="flex gap-1" aria-label={`${va} de ${plazas}`}>
      {Array.from({ length: plazas }, (_, i) => <i key={i} className={`h-2 flex-1 rounded ${i < va ? 'bg-[#db662c]' : i < minimo ? 'bg-[#e9c9b4]' : 'bg-[#e8e0d2]'}`} />)}
    </div>
  );
}

export const leer = (txt) => { try { return JSON.parse(txt) || {}; } catch { return {}; } };
export const fechaLarga = (f) => (f ? new Date(`${f}T12:00`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }) : '—');
export const nombreParada = (id) => ST(id)?.n || id;
export const nombreFinal = (id) => FI(id)?.n || id;
export const MODO = { solo: 'Solo/a', pareja: 'En pareja', amigos: 'Con amigos', familia: 'En familia', hostel: 'Hostel' };
export const ESTADO_R = { nueva: 'Por confirmar', confirmada: 'Confirmada', cancelada: 'Cancelada' };
export const SENAL = { no: 'Sin señal', pendiente: 'Señal pendiente', cobrada: 'Señal cobrada' };

const WD = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
export const DIA_LARGO = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
export const etiquetaDia = (fecha, i) => {
  const d = new Date(`${fecha}T12:00:00Z`);
  return i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : `${WD[d.getUTCDay()]} ${d.getUTCDate()}`;
};

// WhatsApp con el mensaje escrito (lo envía el operador). Solo si el contacto es un teléfono.
export function wa(contacto, texto) {
  const tel = String(contacto || '').replace(/[^\d+]/g, '').replace(/^00/, '+');
  const n = tel.replace(/\D/g, '');
  const num = /^[67]\d{8}$/.test(n) ? `34${n}` : tel.startsWith('+') ? n : '';
  return num.length >= 10 ? `https://wa.me/${num}?text=${encodeURIComponent(texto)}` : null;
}

// Quién cuenta en «van N» (igual que el tablón): confirmadas y apuntes con datos.
export const cuenta = (r) => r.estado === 'confirmada' || (r.estado === 'nueva' && ['tablon', 'cuestionario'].includes(r.origen) && r.modo !== 'whatsapp');

// Las salidas de los próximos 7 días: planes fijos + salidas abiertas a mano o desde una ruta aceptada.
export function semana(planes, salidas, reservas) {
  const dias = diasTablon();
  const out = [];
  const inst = (p, fecha, i, s, id) => {
    const rs = reservas.filter((r) => r.salida_id === id && r.estado !== 'cancelada');
    const van = (s?.apuntados_fuera || 0) + rs.filter(cuenta).reduce((a, r) => a + (r.personas || 1), 0);
    return { id, fecha, i, dl: etiquetaDia(fecha, i), plan: p, salida: s, rs, van, hora: s?.hora || p.hora, gratis: p.tipo !== 'ebike', plazas: s?.plazas || p.plazas || 8, minimo: s?.minimo || 2 };
  };
  dias.forEach(({ fecha, dow }, i) => {
    const vistos = new Set();
    planes.filter((p) => p.activo).forEach((p) => {
      if (!tocaPlan(p, fecha, dow)) return;
      const id = salidaId(fecha, p.hora, p.id);
      vistos.add(id);
      out.push(inst(p, fecha, i, salidas.find((s) => s.id === id), id));
    });
    salidas.filter((s) => s.fecha === fecha && !vistos.has(s.id)).forEach((s) => {
      const p = planes.find((x) => x.id === s.plan) || { id: s.plan, nombre: s.plan, hora: s.hora || (s.franja === 'manana' ? '10:00' : '16:00'), tipo: 'ebike', donde: 'Plaza Larga', precio: '', plazas: s.plazas };
      out.push(inst(p, fecha, i, s, s.id));
    });
  });
  return { dias, inst: out.sort((a, b) => a.fecha.localeCompare(b.fecha) || a.hora.localeCompare(b.hora)) };
}

export function estadoSalida(x) {
  if (x.salida?.estado === 'cancelada') return ['Cancelada', 'gris'];
  if (x.gratis) return x.van ? [`${x.van} apuntados`, 'ok'] : ['Sin apuntados', 'gris'];
  if (x.salida?.confirmada) return ['Confirmada', 'ok'];
  if (!x.van) return ['Sin apuntados', 'gris'];
  if (x.van < x.minimo) return [`Falta ${x.minimo - x.van} para el mínimo`, 'aviso'];
  return ['Se puede confirmar', 'aviso'];
}

// Fila de salida para guardarla aunque aún no exista en la base de datos.
export const filaSalida = (x, extra = {}) => ({ id: x.id, fecha: x.fecha, franja: franjaDe(x.hora), hora: x.hora, plan: x.plan.id, plazas: x.plazas, ...extra });

// Votos del grupo: paradas y final de cada reserva (por persona), idiomas y qué aporta cada uno.
export function votosDe(rs) {
  const paradas = {}; const finales = {}; const idiomas = new Set();
  rs.forEach((r) => {
    const p = leer(r.pasaporte); const n = r.personas || 1;
    (p.paradas || []).forEach((id) => { paradas[id] = (paradas[id] || 0) + n; });
    if (p.final && p.final !== 'nada') finales[p.final] = (finales[p.final] || 0) + n;
    if (p.idioma) idiomas.add(p.idioma);
  });
  const orden = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]);
  return { paradas: orden(paradas), finales: orden(finales), idiomas: [...idiomas] };
}
