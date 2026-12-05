'use client';

import { useCallback, useEffect, useState } from 'react';
import { PLANES } from '@/data/salidas';
import { PARADAS, FINALES } from '@/data/disena';
import QRCode from 'qrcode';

// Panel de TRUE (M-016 fase 4): solo Sebastián y Fernando. Datos en D1 vía /api/admin/*.
const api = async (ruta, cuerpo) => {
  const r = await fetch(`/api/admin/${ruta}`, cuerpo ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(cuerpo) } : { cache: 'no-store' });
  if (r.status === 401) throw new Error('401');
  const d = await r.json();
  if (d?.error) throw new Error(d.error);
  return d;
};
const fechaLarga = (f) => (f ? new Date(`${f}T12:00`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' }) : '—');
const FRANJA = { manana: 'Mañana', tarde: 'Atardecer' };
const MODO = { solo: 'Solo/a', pareja: 'Pareja', amigos: 'Amigos', familia: 'Familia', hostel: 'Hostel' };
const ESTADO_R = { nueva: 'Por confirmar', confirmada: 'Confirmada', cancelada: 'Cancelada' };
const SENAL = { no: 'Sin señal', pendiente: 'Señal pendiente', cobrada: 'Señal cobrada' };
const nombreParada = (id) => PARADAS.find((p) => p.id === id)?.es.n || id;
const nombreFinal = (id) => FINALES.find((x) => x.id === id)?.es[0] || id;
const leer = (txt) => { try { return JSON.parse(txt) || {}; } catch { return {}; } };
const manana = () => { const d = new Date(); d.setDate(d.getDate() + 1); return d.toLocaleDateString('sv-SE'); };

// Votos del grupo: cada reserva no cancelada de la salida vota sus paradas y su final (por persona).
function votosDe(s, reservas) {
  const rs = reservas.filter((r) => r.salida_id === s.id && r.estado !== 'cancelada');
  const paradas = {}; const finales = {}; const idiomas = new Set();
  rs.forEach((r) => {
    const p = leer(r.pasaporte); const n = r.personas || 1;
    (p.paradas || []).forEach((id) => { paradas[id] = (paradas[id] || 0) + n; });
    if (p.final && p.final !== 'nada') finales[p.final] = (finales[p.final] || 0) + n;
    if (p.idioma) idiomas.add(p.idioma);
  });
  const orden = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]);
  return { n: rs.length, paradas: orden(paradas), finales: orden(finales), idiomas: [...idiomas] };
}

// Aviso al socio: WhatsApp con el mensaje escrito; lo envía el operador.
function avisoSocio(s, socio, v) {
  const tel = String(socio.contacto || '').replace(/\D/g, '');
  const num = tel.length === 9 ? `34${tel}` : tel;
  const txt = `Hola ${socio.nombre}, ${s.fecha === manana() ? 'mañana' : `el ${fechaLarga(s.fecha)}`} ${s.franja === 'tarde' ? 'al atardecer' : 'por la mañana'}${s.hora ? ` (${s.hora})` : ''} os llevamos un grupo de TRUE: ${s.apuntados} persona${s.apuntados === 1 ? '' : 's'}${v.idiomas.length ? `, idioma ${v.idiomas.join(' / ')}` : ''}. ¿Os viene bien? Gracias 🐐`;
  return num.length >= 10 ? `https://wa.me/${num}?text=${encodeURIComponent(txt)}` : null;
}

const C = 'rounded-lg border border-[#d9d0c0] bg-white px-3 py-2 text-[15px] text-[#1f1a14]';
const B = 'rounded-lg bg-[#db662c] px-4 py-2 font-semibold text-black hover:bg-[#c4551f] disabled:opacity-50';
const B2 = 'rounded-lg border border-[#cdbfa8] px-3 py-2 text-[14px] hover:bg-[#efe6d6]';

function Campo({ label, children }) {
  return <label className="flex flex-col gap-1 text-[13px] text-[#6b5c48]">{label}{children}</label>;
}

function Login({ alEntrar }) {
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [mal, setMal] = useState(false);
  const entrar = async (e) => {
    e.preventDefault(); setMal(false);
    const r = await fetch('/api/admin/sesion', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, pass }) });
    if (r.ok) alEntrar(); else setMal(true);
  };
  return (
    <form onSubmit={entrar} className="mx-auto mt-24 flex max-w-sm flex-col gap-4 rounded-2xl bg-white p-8 shadow-sm">
      <h1 className="font-titulo text-[28px]">Panel TRUE</h1>
      <Campo label="Email"><input className={C} type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} required /></Campo>
      <Campo label="Contraseña"><input className={C} type="password" autoComplete="current-password" value={pass} onChange={(e) => setPass(e.target.value)} required /></Campo>
      {mal && <p className="text-[14px] text-[#a33]">Email o contraseña incorrectos.</p>}
      <button className={B}>Entrar</button>
    </form>
  );
}

function Barra({ va, plazas, minimo }) {
  return (
    <div className="flex gap-1" aria-label={`${va} de ${plazas}`}>
      {Array.from({ length: plazas }, (_, i) => <i key={i} className={`h-2 flex-1 rounded ${i < va ? 'bg-[#db662c]' : i < minimo ? 'bg-[#e9c9b4]' : 'bg-[#e8e0d2]'}`} />)}
    </div>
  );
}

const nuevaSalida = () => ({ fecha: '', franja: 'tarde', hora: '', plan: 'golden-hour', plazas: 8, minimo: 2, apuntados_fuera: 0, nota: '' });

function Salidas({ datos, socios, reservas, recargar, aviso }) {
  const [f, setF] = useState(nuevaSalida());
  const [edit, setEdit] = useState(null);
  const guardar = async (fila) => { try { await api('salidas', { accion: 'guardar', fila }); aviso('Salida guardada'); setEdit(null); setF(nuevaSalida()); recargar(); } catch (e) { aviso(e.message, true); } };
  const borrar = async (s) => { if (!confirm(`¿Borrar la salida del ${fechaLarga(s.fecha)}? Las reservas quedan sin salida.`)) return; await api('salidas', { accion: 'borrar', id: s.id }); recargar(); };
  const form = (v, set, enviar, txt) => (
    <form onSubmit={(e) => { e.preventDefault(); enviar(v); }} className="grid grid-cols-2 gap-3 md:grid-cols-4">
      <Campo label="Día"><input className={C} type="date" value={v.fecha} onChange={(e) => set({ ...v, fecha: e.target.value })} required /></Campo>
      <Campo label="Franja"><select className={C} value={v.franja} onChange={(e) => set({ ...v, franja: e.target.value })}>{Object.entries(FRANJA).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Campo>
      <Campo label="Hora (opcional)"><input className={C} type="time" value={v.hora || ''} onChange={(e) => set({ ...v, hora: e.target.value })} /></Campo>
      <Campo label="Plan"><select className={C} value={v.plan} onChange={(e) => set({ ...v, plan: e.target.value })}>{Object.entries(PLANES).map(([k, p]) => <option key={k} value={k}>{p.es}</option>)}</select></Campo>
      <Campo label="Plazas (bicis)"><input className={C} type="number" min="1" max="30" value={v.plazas} onChange={(e) => set({ ...v, plazas: +e.target.value })} /></Campo>
      <Campo label="Mínimo para salir"><input className={C} type="number" min="1" max="30" value={v.minimo} onChange={(e) => set({ ...v, minimo: +e.target.value })} /></Campo>
      <Campo label="Apuntados fuera de la web"><input className={C} type="number" min="0" max="30" value={v.apuntados_fuera} onChange={(e) => set({ ...v, apuntados_fuera: +e.target.value })} /></Campo>
      <Campo label="Final en socio"><select className={C} value={v.socio_id || ''} onChange={(e) => set({ ...v, socio_id: e.target.value })}><option value="">—</option>{socios.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}</select></Campo>
      <Campo label="Nota interna"><input className={`${C} md:col-span-3`} value={v.nota || ''} onChange={(e) => set({ ...v, nota: e.target.value })} /></Campo>
      <div className="flex items-end gap-2"><button className={B}>{txt}</button>{edit && <button type="button" className={B2} onClick={() => setEdit(null)}>Cancelar</button>}</div>
    </form>
  );
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl bg-white p-5"><h2 className="mb-3 font-titulo text-[20px]">Abrir una salida</h2>{form(f, setF, guardar, 'Abrir salida')}
        <p className="mt-2 text-[13px] text-[#6b5c48]">Sale en la web (cuestionario y Crew) al momento, con los apuntados reales: los de fuera + las reservas confirmadas.</p></section>
      {(() => {
        const avisar = datos.filter((s) => s.estado === 'abierta' && s.socio_id && s.fecha === manana());
        if (!avisar.length) return null;
        return (
          <section className="rounded-2xl border-2 border-[#db662c] bg-[#fff7f0] p-5">
            <h2 className="font-titulo text-[20px]">Mañana: avisa a los socios</h2>
            <ul className="mt-2 flex flex-col gap-2">
              {avisar.map((s) => {
                const socio = socios.find((c) => c.id === s.socio_id); const url = socio && avisoSocio(s, socio, votosDe(s, reservas));
                return <li key={s.id} className="flex flex-wrap items-center gap-3 text-[15px]"><b>{socio?.nombre}</b> · {PLANES[s.plan]?.es} · {s.apuntados} personas
                  {url ? <a className={`${B} ml-auto`} href={url} target="_blank" rel="noreferrer">Avisar por WhatsApp</a> : <span className="ml-auto text-[#a33]">Falta su teléfono en Colaboradores</span>}</li>;
              })}
            </ul>
          </section>
        );
      })()}
      {datos.length === 0 && <p className="text-[#6b5c48]">No hay salidas. Abre la primera arriba.</p>}
      <ul className="flex flex-col gap-3">
        {datos.map((s) => {
          const falta = Math.max(0, s.minimo - s.apuntados);
          const v = votosDe(s, reservas); const socio = socios.find((c) => c.id === s.socio_id);
          return (
            <li key={s.id} className={`rounded-2xl bg-white p-5 ${s.estado !== 'abierta' ? 'opacity-60' : ''}`}>
              {edit?.id === s.id ? form(edit, setEdit, guardar, 'Guardar') : (<>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div><b className="font-titulo text-[19px]">{PLANES[s.plan]?.es || s.plan}</b> <span className="text-[#6b5c48]">· {fechaLarga(s.fecha)} · {FRANJA[s.franja]}{s.hora ? ` ${s.hora}` : ''}</span></div>
                  <div className="text-[15px]"><b>{s.apuntados}</b> de {s.plazas} · {s.estado === 'abierta' ? (falta ? <span className="text-[#a3471c]">faltan {falta} para salir</span> : <span className="text-[#2f6b3a]">sale seguro</span>) : s.estado}</div>
                </div>
                <div className="mt-3"><Barra va={s.apuntados} plazas={s.plazas} minimo={s.minimo} /></div>
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px] text-[#6b5c48]">
                  {s.por_confirmar > 0 && <span className="rounded-full bg-[#fde6d6] px-2 py-0.5 text-[#a3471c]">{s.por_confirmar} reserva(s) por confirmar</span>}
                  {s.apuntados_fuera > 0 && <span>{s.apuntados_fuera} apuntados fuera de la web</span>}
                  {s.nota && <span>· {s.nota}</span>}
                  {socio && <span>· final en <b>{socio.nombre}</b> <span className={s.socio_estado === 'confirmado' ? 'text-[#2f6b3a]' : s.socio_estado === 'no_puede' ? 'text-[#a33]' : ''}>({s.socio_estado === 'confirmado' ? 'confirmado' : s.socio_estado === 'no_puede' ? 'no puede' : 'sin confirmar'})</span></span>}
                </div>
                {v.n > 0 && (
                  <div className="mt-3 rounded-xl bg-[#f6efe2] p-3 text-[14px]">
                    <b>Votos del grupo</b> <span className="text-[#6b5c48]">({v.n} reserva{v.n === 1 ? '' : 's'}{v.idiomas.length ? ` · ${v.idiomas.join(' / ')}` : ''})</span>
                    <p className="mt-1">Paradas: {v.paradas.map(([id, n]) => `${nombreParada(id)} ${n}`).join(' · ') || '—'}</p>
                    {v.finales.length > 0 && <p>Para acabar: {v.finales.map(([id, n]) => `${nombreFinal(id)} ${n}`).join(' · ')}</p>}
                  </div>
                )}
                <div className="mt-3 flex flex-wrap items-center gap-2 text-[14px] text-[#6b5c48]">
                  {socio && (() => { const url = avisoSocio(s, socio, v); return url ? <a className={B2} href={url} target="_blank" rel="noreferrer">Avisar al socio</a> : null; })()}
                  <span className="ml-auto flex gap-2">
                    <button className={B2} onClick={() => setEdit({ ...s })}>Editar</button>
                    {s.estado === 'abierta' ? <button className={B2} onClick={() => guardar({ id: s.id, estado: 'cerrada' })}>Cerrar</button> : <button className={B2} onClick={() => guardar({ id: s.id, estado: 'abierta' })}>Reabrir</button>}
                    <button className={B2} onClick={() => borrar(s)}>Borrar</button>
                  </span>
                </div>
              </>)}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Pasaporte({ r }) {
  let p = {};
  try { p = JSON.parse(r.pasaporte); } catch {}
  return (
    <div className="rounded-xl bg-[#f6efe2] p-4 text-[14px]">
      <b className="font-titulo text-[17px]">{r.nombre_ruta || 'Ruta'}</b>
      <p className="mt-1">Paradas: {(p.paradas || []).map(nombreParada).join(' → ') || '—'}</p>
      {p.final && <p>Final: {nombreFinal(p.final)}</p>}
      <p>{[p.quien, p.plan && `plan ${p.plan}`, p.idioma && `idioma ${p.idioma}`, p.rol && `aporta: ${p.rol}`, p.hostel && `hostel ${p.hostel}`].filter(Boolean).join(' · ')}</p>
    </div>
  );
}

function Reservas({ datos, salidas, recargar, aviso }) {
  const [filtro, setFiltro] = useState('nueva');
  const [abierta, setAbierta] = useState(null);
  const lista = datos.filter((r) => filtro === 'todas' || r.estado === filtro || (filtro === 'senal' && r.senal === 'pendiente'));
  const guardar = async (fila) => { try { await api('reservas', { accion: 'guardar', fila }); aviso('Reserva guardada'); recargar(); } catch (e) { aviso(e.message, true); } };
  const n = (k) => datos.filter((r) => r.estado === k).length;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {[['nueva', `Por confirmar (${n('nueva')})`], ['confirmada', `Confirmadas (${n('confirmada')})`], ['senal', `Señal pendiente (${datos.filter((r) => r.senal === 'pendiente').length})`], ['cancelada', 'Canceladas'], ['todas', 'Todas']].map(([k, l]) => (
          <button key={k} className={`${B2} ${filtro === k ? 'border-[#db662c] bg-[#fde6d6]' : ''}`} onClick={() => setFiltro(k)}>{l}</button>
        ))}
      </div>
      {lista.length === 0 && <p className="text-[#6b5c48]">Nada aquí. Cada vez que alguien pulsa «Reservar por WhatsApp» en el cuestionario, su pasaporte entra como «Por confirmar».</p>}
      <ul className="flex flex-col gap-3">
        {lista.map((r) => (
          <li key={r.id} className="rounded-2xl bg-white p-5">
            <button className="flex w-full flex-wrap items-baseline justify-between gap-2 text-left" onClick={() => setAbierta(abierta === r.id ? null : r.id)}>
              <span><b className="font-mono">{r.codigo}</b> <span className="text-[#6b5c48]">· {fechaLarga(r.fecha)} · {FRANJA[r.franja] || ''} · {MODO[r.modo] || r.modo} · {r.personas} pers.</span></span>
              <span className="text-[14px]">{r.salida_plan ? `Salida: ${PLANES[r.salida_plan]?.es}` : r.compartida ? 'Compartida (sin salida)' : 'Privada'} · {ESTADO_R[r.estado]} · {SENAL[r.senal]}</span>
            </button>
            {abierta === r.id && <FichaReserva r={r} salidas={salidas} guardar={guardar} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FichaReserva({ r, salidas, guardar }) {
  const [v, setV] = useState({ id: r.id, estado: r.estado, salida_id: r.salida_id || '', personas: r.personas, contacto: r.contacto || '', importe: r.importe ?? '', senal: r.senal, nota: r.nota || '' });
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.2fr]">
      <Pasaporte r={r} />
      <form onSubmit={(e) => { e.preventDefault(); guardar(v); }} className="grid grid-cols-2 gap-3">
        <Campo label="Estado"><select className={C} value={v.estado} onChange={(e) => setV({ ...v, estado: e.target.value })}>{Object.entries(ESTADO_R).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Campo>
        <Campo label="Salida"><select className={C} value={v.salida_id} onChange={(e) => setV({ ...v, salida_id: e.target.value })}><option value="">— Privada / sin salida</option>{salidas.map((s) => <option key={s.id} value={s.id}>{fechaLarga(s.fecha)} · {FRANJA[s.franja]} · {PLANES[s.plan]?.es}</option>)}</select></Campo>
        <Campo label="Personas"><input className={C} type="number" min="1" max="30" value={v.personas} onChange={(e) => setV({ ...v, personas: +e.target.value })} /></Campo>
        <Campo label="Importe total (€)"><input className={C} type="number" min="0" step="1" value={v.importe} onChange={(e) => setV({ ...v, importe: e.target.value })} /></Campo>
        <Campo label="Contacto (nombre, WhatsApp)"><input className={C} value={v.contacto} onChange={(e) => setV({ ...v, contacto: e.target.value })} /></Campo>
        <Campo label="Señal"><select className={C} value={v.senal} onChange={(e) => setV({ ...v, senal: e.target.value })}>{Object.entries(SENAL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Campo>
        <Campo label="Nota"><input className={C} value={v.nota} onChange={(e) => setV({ ...v, nota: e.target.value })} /></Campo>
        <div className="flex items-end"><button className={B}>Guardar</button></div>
        <p className="col-span-2 text-[13px] text-[#6b5c48]">Al confirmarla, sus personas cuentan en «ya van» de la salida. Hostel: {r.hostel_codigo || '—'} · entró el {new Date(`${r.creada}Z`).toLocaleString('es-ES')}</p>
      </form>
    </div>
  );
}

// QR del hostel: vista pequeña y descarga en PNG grande para imprimir.
function QR({ enlace, codigo }) {
  const [src, setSrc] = useState('');
  useEffect(() => { QRCode.toDataURL(enlace, { width: 1200, margin: 2, color: { dark: '#1f1a14', light: '#ffffff' } }).then(setSrc).catch(() => {}); }, [enlace]);
  if (!src) return null;
  return (
    <a href={src} download={`qr-true-${codigo}.png`} className={`${B2} flex items-center gap-2`} title="Descargar QR para imprimir">
      <img src={src} alt={`QR de ${codigo}`} width="40" height="40" /> Descargar QR
    </a>
  );
}

// Enlace privado del portal de cada colaborador: copiar, mandar por WhatsApp o cambiar.
function Portal({ c, recargar, aviso }) {
  const url = c.token ? `${window.location.origin}/portal?k=${c.token}` : '';
  const tel = String(c.contacto || '').replace(/\D/g, '');
  const num = tel.length === 9 ? `34${tel}` : tel;
  const nuevo = async () => {
    if (c.token && !confirm(`¿Cambiar el enlace de ${c.nombre}? El anterior deja de funcionar.`)) return;
    await api('colaboradores', { accion: 'nuevo_token', fila: { id: c.id } }); aviso('Enlace nuevo creado'); recargar();
  };
  if (!url) return <button className={B2} onClick={nuevo}>Crear enlace del portal</button>;
  return (<>
    <button className={B2} onClick={() => { navigator.clipboard.writeText(url); aviso('Enlace del portal copiado'); }}>Copiar enlace del portal</button>
    {num.length >= 10 && <a className={B2} target="_blank" rel="noreferrer" href={`https://wa.me/${num}?text=${encodeURIComponent(`Hola ${c.nombre}, este es tu portal de TRUE: ${c.tipo === 'hostel' ? 'tu QR, las reservas que nos traes y tu comisión del mes' : 'los grupos que te llegan, para confirmarlos, y lo que hemos acordado'}. Es solo tuyo: ${url}`)}`}>Mandar por WhatsApp</a>}
    <button className={B2} onClick={nuevo}>Cambiar enlace</button>
  </>);
}

function Colaboradores({ datos, acuerdos, recargar, aviso }) {
  const vacio = { tipo: 'hostel', nombre: '', codigo: '', contacto: '', comision: 10 };
  const [f, setF] = useState(vacio);
  const [a, setA] = useState({ colaborador_id: '', dia: '', hora: '', plazas: '', precio: '', nota: '' });
  const guardar = async (ruta, fila, ok) => { try { await api(ruta, { accion: 'guardar', fila }); aviso('Guardado'); ok?.(); recargar(); } catch (e) { aviso(e.message, true); } };
  const origen = typeof window !== 'undefined' ? window.location.origin : '';
  const socios = datos.filter((c) => c.tipo === 'socio');
  return (
    <div className="flex flex-col gap-6">
      <section className="rounded-2xl bg-white p-5">
        <h2 className="mb-3 font-titulo text-[20px]">Dar de alta</h2>
        <form onSubmit={(e) => { e.preventDefault(); guardar('colaboradores', f, () => setF(vacio)); }} className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <Campo label="Tipo"><select className={C} value={f.tipo} onChange={(e) => setF({ ...f, tipo: e.target.value })}><option value="hostel">Hostel</option><option value="socio">Socio (bar, taller…)</option></select></Campo>
          <Campo label="Nombre"><input className={C} value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} required /></Campo>
          {f.tipo === 'hostel' && <Campo label="Código (3-4 letras)"><input className={C} value={f.codigo} maxLength={4} onChange={(e) => setF({ ...f, codigo: e.target.value.toUpperCase() })} required /></Campo>}
          <Campo label="Contacto"><input className={C} value={f.contacto} onChange={(e) => setF({ ...f, contacto: e.target.value })} /></Campo>
          {f.tipo === 'hostel' && <Campo label="Comisión %"><input className={C} type="number" min="0" max="50" value={f.comision} onChange={(e) => setF({ ...f, comision: +e.target.value })} /></Campo>}
          <div className="flex items-end"><button className={B}>Dar de alta</button></div>
        </form>
      </section>
      <section>
        <h2 className="mb-3 font-titulo text-[20px]">Hostels</h2>
        <ul className="flex flex-col gap-3">
          {datos.filter((c) => c.tipo === 'hostel').map((c) => {
            const enlace = `${origen}/disena?hostel=${c.codigo}`;
            return (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5">
                <div><b className="font-titulo text-[18px]">{c.nombre}</b> <span className="text-[#6b5c48]">· {c.codigo} · {c.contacto || 'sin contacto'}</span>
                  <p className="text-[14px] text-[#6b5c48]">{c.reservas_total} reservas en total · este mes {c.confirmadas_mes} confirmadas, {Math.round(c.importe_mes)} € · <b className="text-[#1f1a14]">comisión del mes {Math.round((c.importe_mes * c.comision) / 100)} €</b> ({c.comision} %)</p></div>
                <div className="flex flex-wrap gap-2">
                  <QR enlace={enlace} codigo={c.codigo} />
                  <Portal c={c} recargar={recargar} aviso={aviso} />
                  <button className={B2} onClick={() => { navigator.clipboard.writeText(enlace); aviso('Enlace copiado'); }}>Copiar enlace</button>
                  <button className={B2} onClick={() => guardar('colaboradores', { id: c.id, activo: c.activo ? 0 : 1 })}>{c.activo ? 'Pausar' : 'Activar'}</button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 font-titulo text-[20px]">Socios y acuerdos</h2>
        <ul className="flex flex-col gap-3">
          {socios.map((c) => (
            <li key={c.id} className="rounded-2xl bg-white p-5">
              <div className="flex flex-wrap items-center gap-2"><b className="font-titulo text-[18px]">{c.nombre}</b> <span className="text-[#6b5c48]">· {c.contacto || 'sin contacto'}</span>
                <span className="ml-auto flex flex-wrap gap-2"><Portal c={c} recargar={recargar} aviso={aviso} /></span></div>
              <ul className="mt-2 text-[14px]">
                {acuerdos.filter((x) => x.colaborador_id === c.id).map((x) => (
                  <li key={x.id} className="flex items-center gap-2 border-t border-[#eee5d6] py-2">{x.dia} {x.hora} · {x.plazas ? `${x.plazas} plazas` : ''} · {x.precio || ''} {x.nota && `· ${x.nota}`}
                    <button className="ml-auto text-[#a33]" onClick={async () => { await api('acuerdos', { accion: 'borrar', id: x.id }); recargar(); }}>Quitar</button></li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        {socios.length > 0 && (
          <form onSubmit={(e) => { e.preventDefault(); guardar('acuerdos', a, () => setA({ ...a, dia: '', hora: '', plazas: '', precio: '', nota: '' })); }} className="mt-3 grid grid-cols-2 gap-3 rounded-2xl bg-white p-5 md:grid-cols-6">
            <Campo label="Socio"><select className={C} value={a.colaborador_id} onChange={(e) => setA({ ...a, colaborador_id: e.target.value })} required><option value="">—</option>{socios.map((s) => <option key={s.id} value={s.id}>{s.nombre}</option>)}</select></Campo>
            <Campo label="Día"><input className={C} placeholder="Martes" value={a.dia} onChange={(e) => setA({ ...a, dia: e.target.value })} required /></Campo>
            <Campo label="Hora"><input className={C} type="time" value={a.hora} onChange={(e) => setA({ ...a, hora: e.target.value })} /></Campo>
            <Campo label="Plazas"><input className={C} type="number" min="1" value={a.plazas} onChange={(e) => setA({ ...a, plazas: e.target.value })} /></Campo>
            <Campo label="Precio"><input className={C} value={a.precio} onChange={(e) => setA({ ...a, precio: e.target.value })} /></Campo>
            <div className="flex items-end"><button className={B}>Añadir acuerdo</button></div>
          </form>
        )}
      </section>
    </div>
  );
}

function Solicitudes({ datos, recargar }) {
  const marcar = async (id, estado) => { await api('solicitudes', { accion: 'guardar', fila: { id, estado } }); recargar(); };
  if (!datos.length) return <p className="text-[#6b5c48]">Sin solicitudes. Llegan desde «Quiero colaborar» en /colaboradores/socios.</p>;
  return (
    <ul className="flex flex-col gap-3">
      {datos.map((s) => (
        <li key={s.id} className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5 ${s.estado !== 'nueva' ? 'opacity-60' : ''}`}>
          <div><b className="font-titulo text-[18px]">{s.nombre}</b> <span className="text-[#6b5c48]">· {s.tipo} · {s.dias || 'sin días'} · {s.grupo}</span>
            <p className="text-[13px] text-[#6b5c48]">{new Date(`${s.creada}Z`).toLocaleString('es-ES')} · {s.estado}</p></div>
          <div className="flex gap-2">{['vista', 'alta', 'descartada'].map((e) => <button key={e} className={B2} onClick={() => marcar(s.id, e)}>{e === 'alta' ? 'Dado de alta' : e === 'vista' ? 'Vista' : 'Descartar'}</button>)}</div>
        </li>
      ))}
    </ul>
  );
}

const TABS = [['salidas', 'Salidas'], ['reservas', 'Reservas'], ['colaboradores', 'Colaboradores'], ['solicitudes', 'Solicitudes']];

export default function AdminClient() {
  const [sesion, setSesion] = useState(null); // null cargando, false fuera, email dentro
  const [tab, setTab] = useState('salidas');
  const [d, setD] = useState({ salidas: [], reservas: [], colaboradores: [], acuerdos: [], solicitudes: [] });
  const [msg, setMsg] = useState(null);
  const aviso = (texto, error) => { setMsg({ texto, error }); setTimeout(() => setMsg(null), 2600); };

  const recargar = useCallback(async () => {
    try {
      const [salidas, reservas, colaboradores, acuerdos, solicitudes] = await Promise.all(['salidas', 'reservas', 'colaboradores', 'acuerdos', 'solicitudes'].map((r) => api(r)));
      setD({ salidas, reservas, colaboradores, acuerdos, solicitudes });
    } catch (e) { if (e.message === '401') setSesion(false); }
  }, []);

  useEffect(() => {
    fetch('/api/admin/sesion', { cache: 'no-store' }).then((r) => r.json()).then((x) => { setSesion(x.email || false); if (x.email) recargar(); }).catch(() => setSesion(false));
  }, [recargar]);

  if (sesion === null) return <main className="min-h-screen bg-[#f3ede2]" />;
  if (sesion === false) return <main className="min-h-screen bg-[#f3ede2] px-4"><Login alEntrar={() => { setSesion(true); recargar(); fetch('/api/admin/sesion').then((r) => r.json()).then((x) => setSesion(x.email)); }} /></main>;

  const pendientes = { reservas: d.reservas.filter((r) => r.estado === 'nueva').length, solicitudes: d.solicitudes.filter((s) => s.estado === 'nueva').length };
  const abiertas = d.salidas.filter((s) => s.estado === 'abierta' && s.fecha >= new Date().toISOString().slice(0, 10));
  return (
    <main className="min-h-screen bg-[#f3ede2] text-[#1f1a14]">
      <header className="sticky top-0 z-10 border-b border-[#e2d8c6] bg-[#f3ede2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 px-4 py-3">
          <b className="font-titulo text-[22px]">Panel TRUE</b>
          <nav className="flex flex-wrap gap-1">
            {TABS.map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`rounded-full px-4 py-1.5 text-[15px] ${tab === k ? 'bg-[#1f1a14] text-white' : 'hover:bg-[#e6dccb]'}`}>
                {l}{pendientes[k] ? <span className="ml-1.5 rounded-full bg-[#db662c] px-1.5 text-[12px] text-black">{pendientes[k]}</span> : null}
              </button>
            ))}
          </nav>
          <span className="ml-auto text-[13px] text-[#6b5c48]">{sesion} · <button className="underline" onClick={async () => { await fetch('/api/admin/sesion', { method: 'POST', body: JSON.stringify({ salir: true }) }); setSesion(false); }}>Salir</button></span>
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-4 py-6">
        {tab === 'salidas' && <Salidas datos={d.salidas} socios={d.colaboradores.filter((c) => c.tipo === 'socio')} reservas={d.reservas} recargar={recargar} aviso={aviso} />}
        {tab === 'reservas' && <Reservas datos={d.reservas} salidas={abiertas} recargar={recargar} aviso={aviso} />}
        {tab === 'colaboradores' && <Colaboradores datos={d.colaboradores} acuerdos={d.acuerdos} recargar={recargar} aviso={aviso} />}
        {tab === 'solicitudes' && <Solicitudes datos={d.solicitudes} recargar={recargar} />}
      </div>
      {msg && <div role="status" className={`fixed bottom-5 left-1/2 -translate-x-1/2 rounded-full px-5 py-2.5 text-[15px] shadow-lg ${msg.error ? 'bg-[#a33] text-white' : 'bg-[#1f1a14] text-white'}`}>{msg.texto}</div>}
    </main>
  );
}
