'use client';

import { useCallback, useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { bandera } from '@/lib/semana';
import { api, C, B, B2, Campo, Tag, fechaLarga, nombreParada, nombreFinal, MODO, ESTADO_R, SENAL } from './comun';
import { Hoy, Semana, Salida, Rutas, CrearPlan, Crew } from './vistas';

// Panel TRUE (M-016 fase 1): lo que ve Fernando. Datos en D1 vía /api/admin/*.
const FRANJA = { manana: 'Mañana', tarde: 'Atardecer' };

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

function Reservas({ datos, salidas, planes, recargar, aviso }) {
  const planDe = (r) => planes.find((p) => p.id === (r.plan || r.salida_plan))?.nombre || (r.salida_id ? r.salida_plan : 'Ruta a medida');
  const [filtro, setFiltro] = useState('todas');
  const [abierta, setAbierta] = useState(null);
  const FILTROS = {
    todas: (r) => r.estado !== 'cancelada', nueva: (r) => r.estado === 'nueva', senal: (r) => r.senal !== 'no' && r.estado !== 'cancelada',
    gratis: (r) => r.senal === 'no' && r.estado !== 'cancelada', hostels: (r) => !!r.hostel_codigo, bajas: (r) => r.estado === 'cancelada',
  };
  const lista = datos.filter(FILTROS[filtro]);
  const guardar = async (fila) => { try { await api('reservas', { accion: 'guardar', fila }); aviso('Reserva guardada'); recargar(); } catch (e) { aviso(e.message, true); } };
  const n = (k) => datos.filter((r) => r.estado === k).length;
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        {[['todas', 'Todas'], ['nueva', `Por confirmar (${n('nueva')})`], ['senal', 'Con señal'], ['gratis', 'Gratis'], ['hostels', 'De hostels'], ['bajas', 'Bajas']].map(([k, l]) => (
          <button key={k} className={`${B2} ${filtro === k ? 'border-[#db662c] bg-[#fde6d6]' : ''}`} onClick={() => setFiltro(k)}>{l}</button>
        ))}
      </div>
      {lista.length === 0 && <p className="text-[#6b5c48]">Nada aquí. Lo que entra por el tablón y el cuestionario aparece en esta lista.</p>}
      <ul className="flex flex-col gap-3">
        {lista.map((r) => (
          <li key={r.id} className="rounded-2xl bg-white p-5">
            <button className="flex w-full flex-wrap items-baseline justify-between gap-2 text-left" onClick={() => setAbierta(abierta === r.id ? null : r.id)}>
              <span><b>{r.nombre || 'Sin nombre'}</b> {bandera(r.pais)} <span className="text-[#6b5c48]">· {planDe(r)} · {fechaLarga(r.fecha)}{r.hora ? ` ${r.hora}` : ''} · {r.personas} pers. · <span className="font-mono">{r.codigo}</span> · {r.hostel_codigo ? `hostel ${r.hostel_codigo}` : r.origen === 'mano' ? 'a mano' : r.modo === 'whatsapp' ? 'por WhatsApp' : 'web'}</span></span>
              <span className="text-[14px]">{r.senal !== 'no' ? `${5 * (r.personas || 1)} € (prueba)` : 'Sin señal'} · <Tag tono={r.estado === 'confirmada' ? 'ok' : r.estado === 'nueva' ? 'aviso' : 'gris'}>{ESTADO_R[r.estado]}</Tag></span>
            </button>
            {abierta === r.id && <FichaReserva r={r} salidas={salidas} planes={planes} guardar={guardar} />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FichaReserva({ r, salidas, planes, guardar }) {
  const [v, setV] = useState({ id: r.id, estado: r.estado, salida_id: r.salida_id || '', personas: r.personas, contacto: r.contacto || '', importe: r.importe ?? '', senal: r.senal, nota: r.nota || '' });
  return (
    <div className="mt-4 grid gap-4 md:grid-cols-[1fr_1.2fr]">
      <Pasaporte r={r} />
      <form onSubmit={(e) => { e.preventDefault(); guardar(v); }} className="grid grid-cols-2 gap-3">
        <Campo label="Estado"><select className={C} value={v.estado} onChange={(e) => setV({ ...v, estado: e.target.value })}>{Object.entries(ESTADO_R).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Campo>
        <Campo label="Salida"><select className={C} value={v.salida_id} onChange={(e) => setV({ ...v, salida_id: e.target.value })}><option value="">— Privada / sin salida</option>{salidas.map((s) => <option key={s.id} value={s.id}>{fechaLarga(s.fecha)} · {s.hora || FRANJA[s.franja]} · {planes.find((p) => p.id === s.plan)?.nombre || s.plan}</option>)}</select></Campo>
        <Campo label="Personas"><input className={C} type="number" min="1" max="30" value={v.personas} onChange={(e) => setV({ ...v, personas: +e.target.value })} /></Campo>
        <Campo label="Importe total (€)"><input className={C} type="number" min="0" step="1" value={v.importe} onChange={(e) => setV({ ...v, importe: e.target.value })} /></Campo>
        <Campo label="Contacto (WhatsApp o email)"><input className={C} value={v.contacto} onChange={(e) => setV({ ...v, contacto: e.target.value })} /></Campo>
        <Campo label="Señal"><select className={C} value={v.senal} onChange={(e) => setV({ ...v, senal: e.target.value })}>{Object.entries(SENAL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Campo>
        <Campo label="Nota"><input className={C} value={v.nota} onChange={(e) => setV({ ...v, nota: e.target.value })} /></Campo>
        <div className="flex items-end"><button className={B}>Guardar</button></div>
        <p className="col-span-2 text-[13px] text-[#6b5c48]">Señal en modo prueba: no se ha cobrado nada. Al confirmarla, sus personas cuentan en «ya van» de la salida. Hostel: {r.hostel_codigo || '—'} · entró el {new Date(`${r.creada}Z`).toLocaleString('es-ES')}</p>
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
      <div className="flex items-center gap-2"><h2 className="font-titulo text-[26px]">Hostels y socios</h2><Tag>Después</Tag></div>
      <p className="rounded-2xl border-2 border-dashed border-[#db662c] bg-[#fff7f0] p-4 text-[14px]"><b>Esta parte aún no funciona del todo.</b> El QR y el enlace de cada hostel sí funcionan y las reservas que traen se cuentan. Falta la comisión acordada [DATO]: hasta tenerla, el % de abajo es solo un ejemplo y no hay nada que pagar.</p>
      <section className="rounded-2xl bg-white p-5">
        <h2 className="mb-3 font-titulo text-[20px]">Dar de alta</h2>
        <form onSubmit={(e) => { e.preventDefault(); guardar('colaboradores', f, () => setF(vacio)); }} className="grid grid-cols-2 gap-3 md:grid-cols-5">
          <Campo label="Tipo"><select className={C} value={f.tipo} onChange={(e) => setF({ ...f, tipo: e.target.value })}><option value="hostel">Hostel</option><option value="socio">Socio (bar, taller…)</option></select></Campo>
          <Campo label="Nombre"><input className={C} value={f.nombre} onChange={(e) => setF({ ...f, nombre: e.target.value })} required /></Campo>
          {f.tipo === 'hostel' && <Campo label="Código (3-4 letras)"><input className={C} value={f.codigo} maxLength={4} onChange={(e) => setF({ ...f, codigo: e.target.value.toUpperCase() })} required /></Campo>}
          <Campo label="Contacto"><input className={C} value={f.contacto} onChange={(e) => setF({ ...f, contacto: e.target.value })} /></Campo>
          {f.tipo === 'hostel' && <Campo label="Comisión % [DATO]"><input className={C} type="number" min="0" max="50" value={f.comision} onChange={(e) => setF({ ...f, comision: +e.target.value })} /></Campo>}
          <div className="flex items-end"><button className={B}>Dar de alta</button></div>
        </form>
      </section>
      <section>
        <h2 className="mb-3 font-titulo text-[20px]">Hostels <span className="text-[14px] font-normal text-[#6b5c48]">(Hostel · Código · Reservas · Personas · Comisión [DATO] · A pagar [DATO])</span></h2>
        <ul className="flex flex-col gap-3">
          {datos.filter((c) => c.tipo === 'hostel').map((c) => {
            const enlace = `${origen}/disena?hostel=${c.codigo}`;
            return (
              <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5">
                <div><b className="font-titulo text-[18px]">{c.nombre}</b> <span className="text-[#6b5c48]">· {c.codigo} · {c.contacto || 'sin contacto'}</span>
                  <p className="text-[14px] text-[#6b5c48]">{c.reservas_total} reservas en total · este mes {c.confirmadas_mes} confirmadas, {Math.round(c.importe_mes)} € · comisión [DATO]</p></div>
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
  if (!datos.length) return null;
  return (
    <section><h2 className="mb-3 font-titulo text-[20px]">Quieren colaborar</h2>
    <ul className="flex flex-col gap-3">
      {datos.map((s) => (
        <li key={s.id} className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5 ${s.estado !== 'nueva' ? 'opacity-60' : ''}`}>
          <div><b className="font-titulo text-[18px]">{s.nombre}</b> <span className="text-[#6b5c48]">· {s.tipo} · {s.dias || 'sin días'} · {s.grupo}</span>
            <p className="text-[13px] text-[#6b5c48]">{new Date(`${s.creada}Z`).toLocaleString('es-ES')} · {s.estado}</p></div>
          <div className="flex gap-2">{['vista', 'alta', 'descartada'].map((e) => <button key={e} className={B2} onClick={() => marcar(s.id, e)}>{e === 'alta' ? 'Dado de alta' : e === 'vista' ? 'Vista' : 'Descartar'}</button>)}</div>
        </li>
      ))}
    </ul></section>
  );
}

const TABS = [['hoy', 'Hoy'], ['semana', 'Semana'], ['rutas', 'Rutas a medida'], ['reservas', 'Reservas'], ['crear', 'Crear plan'], ['hostels', 'Hostels'], ['crew', 'TRUE Crew']];

export default function AdminClient() {
  const [sesion, setSesion] = useState(null); // null cargando, false fuera, email dentro
  const [tab, setTab] = useState('hoy');
  const [salida, setSalida] = useState(null);
  const [d, setD] = useState({ salidas: [], reservas: [], colaboradores: [], acuerdos: [], solicitudes: [], planes: [] });
  const [msg, setMsg] = useState(null);
  const aviso = (texto, error) => { setMsg({ texto, error }); setTimeout(() => setMsg(null), 2600); };

  const recargar = useCallback(async () => {
    try {
      const rs = ['salidas', 'reservas', 'colaboradores', 'acuerdos', 'solicitudes', 'planes'];
      const out = await Promise.all(rs.map((r) => api(r)));
      setD(Object.fromEntries(rs.map((r, i) => [r, out[i]])));
    } catch (e) { if (e.message === '401') setSesion(false); }
  }, []);

  useEffect(() => {
    fetch('/api/admin/sesion', { cache: 'no-store' }).then((r) => r.json()).then((x) => { setSesion(x.email || false); if (x.email) recargar(); }).catch(() => setSesion(false));
  }, [recargar]);

  if (sesion === null) return <main className="min-h-screen bg-[#f3ede2]" />;
  if (sesion === false) return <main className="min-h-screen bg-[#f3ede2] px-4"><Login alEntrar={() => { setSesion(true); recargar(); fetch('/api/admin/sesion').then((r) => r.json()).then((x) => setSesion(x.email)); }} /></main>;

  const ir = (t) => { setTab(t); setSalida(null); window.scrollTo({ top: 0 }); };
  const abrir = (id) => { setTab('semana'); setSalida(id); window.scrollTo({ top: 0 }); };
  const pendientes = { reservas: d.reservas.filter((r) => r.estado === 'nueva' && r.salida_id).length, rutas: d.reservas.filter((r) => !r.salida_id && r.estado === 'nueva').length };
  const hoy = new Date().toISOString().slice(0, 10);
  const abiertas = d.salidas.filter((s) => s.estado === 'abierta' && s.fecha >= hoy);
  return (
    <main className="min-h-screen bg-[#f3ede2] text-[#1f1a14]">
      <header className="sticky top-0 z-10 border-b border-[#e2d8c6] bg-[#f3ede2]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
          <b className="font-titulo text-[22px]">Panel TRUE</b>
          <span className="ml-auto text-[13px] text-[#6b5c48] md:order-last">{sesion} · <button className="underline" onClick={async () => { await fetch('/api/admin/sesion', { method: 'POST', body: JSON.stringify({ salir: true }) }); setSesion(false); }}>Salir</button></span>
          <nav className="-mx-4 flex w-[calc(100%+2rem)] gap-1 overflow-x-auto px-4 md:mx-0 md:w-auto">
            {TABS.map(([k, l]) => (
              <button key={k} onClick={() => ir(k)} className={`shrink-0 rounded-full px-4 py-1.5 text-[15px] ${tab === k ? 'bg-[#1f1a14] text-white' : 'hover:bg-[#e6dccb]'}`}>
                {l}{pendientes[k] ? <span className="ml-1.5 rounded-full bg-[#db662c] px-1.5 text-[12px] text-black">{pendientes[k]}</span> : null}
              </button>
            ))}
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-6">
        {tab === 'hoy' && <Hoy d={d} abrir={abrir} ir={ir} />}
        {tab === 'semana' && (salida ? <Salida key={salida} d={d} id={salida} volver={() => setSalida(null)} recargar={recargar} aviso={aviso} /> : <Semana d={d} abrir={abrir} ir={ir} />)}
        {tab === 'rutas' && <Rutas d={d} recargar={recargar} aviso={aviso} />}
        {tab === 'reservas' && <Reservas datos={d.reservas} salidas={abiertas} planes={d.planes} recargar={recargar} aviso={aviso} />}
        {tab === 'crear' && <CrearPlan d={d} recargar={recargar} aviso={aviso} ir={ir} />}
        {tab === 'hostels' && <div className="flex flex-col gap-6"><Colaboradores datos={d.colaboradores} acuerdos={d.acuerdos} recargar={recargar} aviso={aviso} /><Solicitudes datos={d.solicitudes} recargar={recargar} /></div>}
        {tab === 'crew' && <Crew d={d} />}
      </div>
      {msg && <div role="status" className={`fixed bottom-5 left-1/2 -translate-x-1/2 rounded-full px-5 py-2.5 text-[15px] shadow-lg ${msg.error ? 'bg-[#a33] text-white' : 'bg-[#1f1a14] text-white'}`}>{msg.texto}</div>}
    </main>
  );
}
