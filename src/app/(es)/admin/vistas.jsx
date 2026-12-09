'use client';

// Panel TRUE (M-016 fase 1, parte 3): las vistas del plano «Panel TRUE · lo que ve Fernando».
// Hoy, Semana, la salida con quién va, Rutas a medida y Crear plan funcionan con datos reales (D1).
// TRUE Crew es solo maqueta. Los mensajes se dejan escritos: los envía el operador.
import { useState } from 'react';
import { bandera, hoyGranada, franjaDe } from '@/lib/semana';
import {
  api, C, B, B2, CARD, Campo, Tag, Barra, leer, fechaLarga, nombreParada, nombreFinal, MODO, DIA_LARGO,
  wa, cuenta, semana, estadoSalida, filaSalida, votosDe,
} from './comun';

const quitarDato = (s) => String(s || '').replace(/\s*\[DATO\]/g, '');
const copiar = async (txt, aviso) => { try { await navigator.clipboard.writeText(txt); aviso('Mensaje copiado'); } catch { aviso('No se pudo copiar', true); } };

// ---------------- Hoy ----------------
export function Hoy({ d, abrir, ir }) {
  const { dias, inst } = semana(d.planes, d.salidas, d.reservas);
  const vivas = inst.filter((x) => x.salida?.estado !== 'cancelada');
  const personas = vivas.reduce((a, x) => a + x.van, 0);
  const senales = d.reservas.filter((r) => r.estado !== 'cancelada' && r.senal !== 'no' && r.fecha >= dias[0].fecha).reduce((a, r) => a + 5 * (r.personas || 1), 0);
  const porConfirmar = vivas.filter((x) => !x.gratis && !x.salida?.confirmada && x.van > 0);
  const rutas = d.reservas.filter((r) => !r.salida_id && r.estado === 'nueva');
  const hoy = new Date(`${dias[0].fecha}T12:00:00Z`);
  const pendientes = [];
  porConfirmar.forEach((x) => {
    if (x.van < x.minimo) pendientes.push(<>Falta {x.minimo - x.van} para confirmar <b>{x.plan.nombre}</b> · {x.dl} {x.hora}. <button className={B2} onClick={() => abrir(x.id)}>Avisar al TRUE Crew</button></>);
    else pendientes.push(<><b>{x.plan.nombre}</b> · {x.dl} {x.hora} ya tiene {x.van}. <button className={B} onClick={() => abrir(x.id)}>Confirmar</button></>);
  });
  const porWhats = d.reservas.filter((r) => r.estado === 'nueva' && r.salida_id && r.modo === 'whatsapp').length;
  if (porWhats) pendientes.push(<>{porWhats} reserva{porWhats > 1 ? 's' : ''} pedida{porWhats > 1 ? 's' : ''} por WhatsApp sin confirmar. <button className={B2} onClick={() => ir('reservas')}>Ver reservas</button></>);
  if (rutas.length) pendientes.push(<>{rutas.length} ruta{rutas.length > 1 ? 's' : ''} a medida por aceptar. <button className={B2} onClick={() => ir('rutas')}>Ver solicitudes</button></>);
  const ultimas = d.reservas.filter((r) => r.origen || r.salida_id).slice(0, 5);
  const nombrePlan = (id) => d.planes.find((p) => p.id === id)?.nombre || id || 'Ruta a medida';
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center gap-2"><h2 className="font-titulo text-[26px]">Hoy, {DIA_LARGO[hoy.getUTCDay()]} {hoy.getUTCDate()}</h2><Tag tono="fase">Fase 1</Tag></div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        {[[vivas.length, 'planes esta semana'], [personas, 'personas apuntadas'], [`${senales} €`, 'en señales (modo prueba)'], [porConfirmar.length, 'salidas por confirmar'], [rutas.length, 'rutas a medida nuevas']].map(([n, t]) => (
          <div key={t} className={CARD}><b className="block font-titulo text-[28px] leading-none">{n}</b><span className="text-[13px] text-[#6b5c48]">{t}</span></div>
        ))}
      </div>
      <section>
        <h3 className="mb-2 text-[13px] font-bold text-[#6b5c48]">Pendiente de hacer</h3>
        {pendientes.length ? <ul className="flex flex-col gap-2">{pendientes.map((p, k) => <li key={k} className={`${CARD} flex flex-wrap items-center gap-2 text-[15px]`}>{p}</li>)}</ul> : <p className="text-[#6b5c48]">Nada pendiente.</p>}
      </section>
      <section>
        <h3 className="mb-2 text-[13px] font-bold text-[#6b5c48]">Planes de hoy</h3>
        {inst.filter((x) => x.i === 0).length ? (
          <ul className="flex flex-col gap-2">
            {inst.filter((x) => x.i === 0).map((x) => { const [t, tono] = estadoSalida(x); return (
              <li key={x.id}><button className={`${CARD} flex w-full flex-wrap items-center gap-2 text-left`} onClick={() => abrir(x.id)}>{x.hora} · <b>{x.plan.nombre}</b> · {x.van} personas <span className="ml-auto"><Tag tono={tono}>{t}</Tag></span></button></li>
            ); })}
          </ul>
        ) : <p className="text-[#6b5c48]">Hoy no hay plan fijo.</p>}
      </section>
      <section>
        <h3 className="mb-2 text-[13px] font-bold text-[#6b5c48]">Últimas reservas</h3>
        {ultimas.length ? (
          <ul className="flex flex-col gap-2">
            {ultimas.map((r) => (
              <li key={r.id} className={`${CARD} text-[15px]`}>
                {r.estado === 'nueva' && <Tag tono="aviso">Nueva</Tag>} <b>{r.nombre || 'Sin nombre'}</b> {bandera(r.pais)} · {r.personas} pers. · {r.salida_id ? nombrePlan(r.plan || r.salida_plan) : 'Ruta a medida'} {r.fecha ? `· ${fechaLarga(r.fecha)}` : ''} · {r.hostel_codigo ? `hostel ${r.hostel_codigo}` : 'web'} · {r.senal !== 'no' ? `${5 * (r.personas || 1)} € de señal` : 'gratis'}
              </li>
            ))}
          </ul>
        ) : <p className="text-[#6b5c48]">Aún no hay reservas.</p>}
      </section>
      <p className="text-[13px] text-[#6b5c48]">Las señales están en modo prueba: no se cobra nada hasta tener el alta de turismo activo y el seguro.</p>
    </div>
  );
}

// ---------------- Semana ----------------
export function Semana({ d, abrir, ir }) {
  const { dias, inst } = semana(d.planes, d.salidas, d.reservas);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2"><h2 className="font-titulo text-[26px]">Semana</h2><button className={`${B2} ml-auto`} onClick={() => ir('crear')}>+ Crear plan</button></div>
      <p className="text-[14px] text-[#6b5c48]">Igual que el tablón de la web, pero con quién va y el estado de cada salida. Toca una para ver la lista.</p>
      <div className="grid gap-3 md:grid-cols-7">
        {dias.map(({ fecha }, i) => {
          const del = inst.filter((x) => x.fecha === fecha);
          return (
            <div key={fecha} className="flex flex-col gap-2">
              <b className="text-[14px]">{i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : fechaLarga(fecha).replace(/ de .*/, '')}</b>
              {del.length ? del.map((x) => { const [t, tono] = estadoSalida(x); return (
                <button key={x.id} onClick={() => abrir(x.id)} className={`${CARD} flex flex-col gap-1 !p-3 text-left text-[13px] hover:ring-2 hover:ring-[#db662c] ${x.salida?.estado === 'cancelada' ? 'opacity-60' : ''}`}>
                  <span><b>{x.hora}</b> · {x.plan.nombre}</span>
                  <span>{x.van} personas</span>
                  <Tag tono={tono}>{t}</Tag>
                  {x.plan.ejemplo ? <span className="text-[11px] text-[#a3471c]">Horario de ejemplo</span> : null}
                </button>
              ); }) : <span className="text-[13px] text-[#9a8b75]">Libre</span>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---------------- Una salida: quién va ----------------
export function Salida({ d, id, volver, recargar, aviso }) {
  const { inst } = semana(d.planes, d.salidas, d.reservas);
  const x = inst.find((y) => y.id === id);
  const [m, setM] = useState({ nombre: '', pais: '', personas: 1, contacto: '' });
  const [msg, setMsg] = useState(null);
  const [aj, setAj] = useState(null);
  if (!x) return <div className="flex flex-col gap-3"><button className={`${B2} self-start`} onClick={volver}>← Semana</button><p>Esta salida ya no está en los próximos 7 días.</p></div>;
  const p = x.plan, s = x.salida, [t, tono] = estadoSalida(x);
  const senales = x.rs.filter((r) => r.senal !== 'no').reduce((a, r) => a + 5 * (r.personas || 1), 0);
  const v = votosDe(x.rs);
  const g = async (ruta, fila, ok) => { try { await api(ruta, { accion: 'guardar', fila }); if (ok) aviso(ok); await recargar(); } catch (e) { aviso(e.message, true); } };
  const donde = quitarDato(p.donde);
  const textoGrupo = `¡Hola! ${s?.confirmada ? 'Salida confirmada' : 'Os recordamos'}: ${p.nombre}, ${x.dl.toLowerCase()} a las ${x.hora} en ${donde}. ${x.gratis ? '' : 'Traed calzado cómodo y agua; la e-bike y el casco los ponemos nosotros. '}Nos vemos 🐐`;
  const textoCrew = `Falta 1 persona para la ${p.nombre} de ${x.dl.toLowerCase()} a las ${x.hora}. ¿Quién se viene? Apúntate en la web.`;
  const confirmar = async () => { await g('salidas', filaSalida(x, { confirmada: 1 }), 'Salida confirmada'); setMsg('grupo'); };
  const cancelar = async () => {
    if (!confirm(`¿Cancelar ${p.nombre} de ${x.dl.toLowerCase()}? Se marca a todos como cancelados para devolver la señal.`)) return;
    try {
      await api('salidas', { accion: 'guardar', fila: filaSalida(x, { estado: 'cancelada' }) });
      for (const r of x.rs) await api('reservas', { accion: 'guardar', fila: { id: r.id, estado: 'cancelada', nota: r.senal !== 'no' ? 'Salida cancelada: devolver la señal.' : 'Salida cancelada.' } });
      aviso('Salida cancelada'); await recargar();
    } catch (e) { aviso(e.message, true); }
  };
  const anadir = async (e) => {
    e.preventDefault();
    try { await api('reservas', { accion: 'mano', salida: { plan: p.id, fecha: x.fecha }, ...m, pais: m.pais.toUpperCase() }); setM({ nombre: '', pais: '', personas: 1, contacto: '' }); aviso('Añadido a la lista'); await recargar(); } catch (er) { aviso(er.message, true); }
  };
  return (
    <div className="flex flex-col gap-5">
      <button className={`${B2} self-start`} onClick={volver}>← Semana</button>
      <div className="flex flex-wrap items-center gap-2"><h2 className="font-titulo text-[24px]">{p.nombre} · {x.dl} · {x.hora}</h2><Tag tono={tono}>{t}</Tag></div>
      <p className="-mt-3 text-[15px] text-[#6b5c48]">{p.donde} · {p.precio}</p>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[[x.van, 'personas'], [x.gratis ? '—' : x.minimo, 'mínimo'], [x.plazas, 'plazas máx. (bicis)'], [`${senales} €`, 'en señales (prueba)']].map(([n, l]) => (
          <div key={l} className={CARD}><b className="block font-titulo text-[26px] leading-none">{n}</b><span className="text-[13px] text-[#6b5c48]">{l}</span></div>
        ))}
      </div>
      {!x.gratis && <Barra va={x.van} plazas={x.plazas} minimo={x.minimo} />}

      <section>
        <div className="mb-2 flex items-center gap-2"><h3 className="text-[13px] font-bold text-[#6b5c48]">Quién va</h3><Tag tono="fase">Fase 1</Tag></div>
        <div className="overflow-x-auto rounded-2xl bg-white">
          <table className="w-full min-w-[760px] text-left text-[14px]">
            <thead className="text-[12px] text-[#6b5c48]"><tr>{['Asistió', 'Nombre', 'País', 'Pers.', 'Contacto', 'Código', 'Viene de', 'Señal', 'Idioma', 'Aporta', 'Sale en «quién va»', ''].map((h) => <th key={h} className="border-b border-[#eee5d6] px-3 py-2 font-semibold">{h}</th>)}</tr></thead>
            <tbody>
              {x.rs.length ? x.rs.map((r) => { const ps = leer(r.pasaporte); const link = wa(r.contacto, textoGrupo); return (
                <tr key={r.id} className="border-b border-[#f3ede2] align-top">
                  <td className="px-3 py-2"><input type="checkbox" aria-label={`Asistió ${r.nombre || ''}`} checked={!!r.asistio} onChange={(e) => g('reservas', { id: r.id, asistio: e.target.checked ? 1 : 0 })} /></td>
                  <td className="px-3 py-2"><b>{r.nombre || '—'}</b>{!cuenta(r) && <><br /><Tag tono="aviso">Por confirmar</Tag></>}</td>
                  <td className="px-3 py-2">{bandera(r.pais)} {r.pais || '—'}</td>
                  <td className="px-3 py-2">{r.personas}</td>
                  <td className="px-3 py-2">{r.contacto || '—'}{link && <><br /><a className="text-[#a3471c] underline" href={link} target="_blank" rel="noreferrer">WhatsApp</a></>}</td>
                  <td className="px-3 py-2 font-mono text-[12px]">{r.codigo}</td>
                  <td className="px-3 py-2">{r.hostel_codigo ? `Hostel ${r.hostel_codigo}` : r.origen === 'mano' ? 'A mano' : r.modo === 'whatsapp' ? 'Por WhatsApp' : 'Web'}</td>
                  <td className="px-3 py-2">{r.senal !== 'no' ? `${5 * (r.personas || 1)} €` : '—'}</td>
                  <td className="px-3 py-2">{ps.idioma || '—'}</td>
                  <td className="px-3 py-2">{ps.rol || '—'}</td>
                  <td className="px-3 py-2">{r.permiso ? 'Sí' : 'No'}</td>
                  <td className="px-3 py-2 whitespace-nowrap">
                    {!cuenta(r) && <button className="mr-2 text-[#245a2e] underline" onClick={() => g('reservas', { id: r.id, estado: 'confirmada' }, 'Confirmada')}>Confirmar</button>}
                    <button className="text-[18px] text-[#a33]" aria-label={`Dar de baja a ${r.nombre || r.codigo}`} onClick={() => confirm(`¿Dar de baja a ${r.nombre || r.codigo}?`) && g('reservas', { id: r.id, estado: 'cancelada', nota: r.senal !== 'no' ? 'Baja desde el panel: devolver la señal.' : 'Baja desde el panel.' }, 'Baja hecha')}>×</button>
                  </td>
                </tr>
              ); }) : <tr><td colSpan={12} className="px-3 py-4 text-[#6b5c48]">Nadie apuntado todavía.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="mt-1 text-[13px] text-[#6b5c48]">«Asistió» se guarda para los sellos del TRUE Crew. La × da de baja; si pagó, queda anotado que hay que devolver la señal.{s?.apuntados_fuera ? ` Además hay ${s.apuntados_fuera} apuntados fuera de la web.` : ''}</p>
      </section>

      <form onSubmit={anadir} className={`${CARD} grid grid-cols-2 gap-3 md:grid-cols-5`}>
        <p className="col-span-2 text-[15px] md:col-span-5"><b>Añadir a mano</b> (reserva que llega por WhatsApp o en persona) <Tag tono="fase">Fase 1</Tag></p>
        <Campo label="Nombre"><input className={C} value={m.nombre} onChange={(e) => setM({ ...m, nombre: e.target.value })} required /></Campo>
        <Campo label="País (ES, GB…)"><input className={C} maxLength={2} value={m.pais} onChange={(e) => setM({ ...m, pais: e.target.value })} /></Campo>
        <Campo label="Personas"><input className={C} type="number" min="1" max="20" value={m.personas} onChange={(e) => setM({ ...m, personas: +e.target.value })} /></Campo>
        <Campo label="WhatsApp o email"><input className={C} value={m.contacto} onChange={(e) => setM({ ...m, contacto: e.target.value })} /></Campo>
        <div className="flex items-end"><button className={B}>Añadir a la lista</button></div>
      </form>

      {!x.gratis && (v.paradas.length > 0 || v.finales.length > 0) && (
        <section className={CARD}>
          <div className="mb-2 flex items-center gap-2"><h3 className="text-[13px] font-bold text-[#6b5c48]">Votos del grupo</h3><Tag>Después</Tag></div>
          {v.paradas.map(([pid, n]) => (
            <div key={pid} className="mb-1 text-[14px]">{nombreParada(pid)} · {n}<div className="h-1.5 rounded bg-[#efe6d6]"><i className="block h-full rounded bg-[#db662c]" style={{ width: `${(n / v.paradas[0][1]) * 100}%` }} /></div></div>
          ))}
          {v.finales.length > 0 && <p className="mt-2 text-[14px]">Final: {v.finales.map(([f, n]) => `${nombreFinal(f)} · ${n}`).join(' · ')}</p>}
          <p className="mt-1 text-[13px] text-[#6b5c48]">El guía lleva las paradas más votadas (máx. 4) y el final que gana.</p>
        </section>
      )}

      <section className={CARD}>
        <div className="mb-2 flex items-center gap-2"><h3 className="text-[13px] font-bold text-[#6b5c48]">Hoja del guía para Plaza Larga</h3><Tag>Después</Tag></div>
        {x.rs.length ? x.rs.map((r) => { const ps = leer(r.pasaporte); return <p key={r.id} className="text-[14px]">{r.nombre || '—'}{r.pais ? ` (${bandera(r.pais)} ${r.pais})` : ''}{ps.rol ? ` · ${ps.rol.toLowerCase()}` : ''}{ps.idioma ? ` · ${ps.idioma}` : ''}</p>; }) : <p className="text-[14px]">—</p>}
        <p className="mt-1 text-[13px] text-[#6b5c48]">Para la presentación: nombre, país y qué aporta cada uno.</p>
      </section>

      <section>
        <div className="mb-2 flex items-center gap-2"><h3 className="text-[13px] font-bold text-[#6b5c48]">Acciones</h3><Tag tono="fase">Fase 1</Tag></div>
        <div className="flex flex-wrap gap-2">
          {!x.gratis && !s?.confirmada && s?.estado !== 'cancelada' && <button className={B} disabled={x.van < x.minimo} onClick={confirmar}>Confirmar salida y avisar</button>}
          <button className={B2} onClick={() => setMsg(msg === 'grupo' ? null : 'grupo')}>Mensaje al grupo</button>
          {!x.gratis && x.van === x.minimo - 1 && <button className={B2} onClick={() => setMsg('crew')}>Avisar al TRUE Crew: falta 1</button>}
          {s?.estado !== 'cancelada' && <button className={B2} onClick={cancelar}>Cancelar y devolver señales</button>}
          <button className={B2} onClick={() => setAj(aj ? null : { plazas: x.plazas, minimo: x.minimo, apuntados_fuera: s?.apuntados_fuera || 0, socio_id: s?.socio_id || '', nota: s?.nota || '' })}>Ajustes de la salida</button>
        </div>
        {msg && (
          <div className={`${CARD} mt-3 text-[15px]`}>
            <b>{msg === 'grupo' ? 'Mensaje ya escrito para el grupo de la salida:' : 'Aviso para la Comunidad TRUE Crew:'}</b>
            <p className="mt-1">{msg === 'grupo' ? textoGrupo : textoCrew}</p>
            <div className="mt-2 flex flex-wrap gap-2"><button className={B2} onClick={() => copiar(msg === 'grupo' ? textoGrupo : textoCrew, aviso)}>Copiar</button></div>
            <p className="mt-1 text-[13px] text-[#6b5c48]">{msg === 'grupo' ? 'Pégalo en el grupo de la salida o mándalo a cada uno con el enlace «WhatsApp» de la lista. Enlace del grupo: [DATO].' : 'Pégalo en la Comunidad de WhatsApp del TRUE Crew ([DATO]).'}</p>
          </div>
        )}
        {aj && (
          <form onSubmit={(e) => { e.preventDefault(); g('salidas', filaSalida(x, aj), 'Salida guardada').then(() => setAj(null)); }} className={`${CARD} mt-3 grid grid-cols-2 gap-3 md:grid-cols-5`}>
            <Campo label="Plazas (bicis)"><input className={C} type="number" min="1" max="30" value={aj.plazas} onChange={(e) => setAj({ ...aj, plazas: +e.target.value })} /></Campo>
            <Campo label="Mínimo para salir"><input className={C} type="number" min="1" max="30" value={aj.minimo} onChange={(e) => setAj({ ...aj, minimo: +e.target.value })} /></Campo>
            <Campo label="Apuntados fuera de la web"><input className={C} type="number" min="0" max="30" value={aj.apuntados_fuera} onChange={(e) => setAj({ ...aj, apuntados_fuera: +e.target.value })} /></Campo>
            <Campo label="Final en socio"><select className={C} value={aj.socio_id} onChange={(e) => setAj({ ...aj, socio_id: e.target.value })}><option value="">—</option>{d.colaboradores.filter((c) => c.tipo === 'socio').map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select></Campo>
            <Campo label="Nota interna"><input className={C} value={aj.nota} onChange={(e) => setAj({ ...aj, nota: e.target.value })} /></Campo>
            <div className="col-span-2 flex gap-2 md:col-span-5"><button className={B}>Guardar</button></div>
          </form>
        )}
        <p className="mt-2 text-[13px] text-[#6b5c48]">Cancelar marca a todos y deja anotado devolver la señal (regla: si no se llega al mínimo, se devuelve). Confirmar se puede con {x.minimo} o más.</p>
      </section>
    </div>
  );
}

// ---------------- Rutas a medida ----------------
export function Rutas({ d, recargar, aviso }) {
  const lista = d.reservas.filter((r) => !r.salida_id && r.origen !== 'mano').sort((a, b) => (a.estado === 'nueva' ? -1 : 0) - (b.estado === 'nueva' ? -1 : 0));
  const g = async (ruta, fila) => api(ruta, { accion: 'guardar', fila });
  const aceptar = async (r) => {
    const ps = leer(r.pasaporte);
    const hora = r.hora || ps.hora || (r.franja === 'manana' ? '10:00' : '16:00');
    try {
      if (r.compartida && r.fecha) {
        // Compartida: sale en el tablón como salida nueva para que se una más gente.
        const planId = `ruta-${r.codigo.toLowerCase()}`;
        const paradas = (ps.paradas || []).map(nombreParada);
        const final = ps.final ? nombreFinal(ps.final) : 'Sin final';
        await g('planes', { id: planId, nombre: `Salida compartida · ruta de ${r.permiso && r.nombre ? r.nombre : 'alguien del TRUE Crew'}`, hora, dias: '', fechas: r.fecha, tipo: 'ebike',
          precio: '55 / 50 / 45 € por persona según el grupo', precio_corto: 'desde 45 €', que: `Ruta diseñada por alguien del TRUE Crew: ${paradas.join(', ')}. Final: ${final}.`,
          donde: 'Plaza Larga', para: 'Solos, hostels y amigos', ruta: paradas.join(' → '), encaja: 'solo,hostel,amigos', adultos: 0, nuevo: 1, plazas: 8, ejemplo: 0, activo: 1, orden: 9 });
        const sid = `${r.fecha}-${franjaDe(hora)}-${planId}`;
        await g('salidas', { id: sid, fecha: r.fecha, franja: franjaDe(hora), hora, plan: planId, plazas: 8 });
        await g('reservas', { id: r.id, estado: 'confirmada', salida_id: sid });
        aviso('Aceptada y publicada en el tablón');
      } else {
        await g('reservas', { id: r.id, estado: 'confirmada' });
        aviso('Ruta aceptada');
      }
      await recargar();
    } catch (e) { aviso(e.message, true); }
  };
  const rechazar = async (r) => {
    if (!confirm(`¿Rechazar la ruta ${r.codigo}?`)) return;
    try { await g('reservas', { id: r.id, estado: 'cancelada', nota: 'Rechazada desde el panel: devolver la señal.' }); aviso('Rechazada'); await recargar(); } catch (e) { aviso(e.message, true); }
  };
  const otraHora = async (r) => {
    try { await g('reservas', { id: r.id, nota: 'Otra hora propuesta por WhatsApp.' }); await recargar(); } catch {}
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2"><h2 className="font-titulo text-[26px]">Rutas a medida</h2><Tag tono="fase">Fase 1</Tag></div>
      <p className="text-[14px] text-[#6b5c48]">Lo que llega del cuestionario cuando alguien diseña su ruta. Las privadas las aceptáis vosotros (hay que tener guía y bicis ese día). Las compartidas, al aceptarlas, salen en el tablón para que se una más gente.</p>
      {lista.length === 0 && <p className="text-[#6b5c48]">No hay solicitudes.</p>}
      <ul className="flex flex-col gap-3">
        {lista.map((r) => {
          const ps = leer(r.pasaporte);
          const hora = r.hora || ps.hora || (r.franja === 'manana' ? 'mañana' : 'atardecer');
          const txt = `Hola${r.nombre ? ` ${r.nombre}` : ''}, soy Fernando de TRUE 🐐 Hemos visto tu ruta (${r.codigo}) para el ${fechaLarga(r.fecha)} a las ${hora}. Ese día no nos cuadra a esa hora: ¿te va bien a otra hora? `;
          const link = wa(r.contacto, txt);
          return (
            <li key={r.id} className={`${CARD} ${r.estado === 'cancelada' ? 'opacity-60' : ''}`}>
              <div className="flex flex-wrap items-center gap-2">
                <b className="text-[16px]">{r.nombre || 'Sin nombre'} {bandera(r.pais)} · {MODO[ps.quien] || MODO[r.modo] || 'Ruta'} · {r.personas} pers.</b>
                <span className="ml-auto">{r.estado === 'nueva' ? <Tag tono="aviso">Nueva</Tag> : r.estado === 'confirmada' ? <Tag tono="ok">Aceptada</Tag> : <Tag tono="gris">Rechazada</Tag>}</span>
              </div>
              <p className="mt-1 text-[14px]">{fechaLarga(r.fecha)} · {hora} · {r.compartida ? 'compartida' : 'privada'}<br />
                Ruta: {(ps.paradas || []).map(nombreParada).join(', ') || '—'}<br />
                Final: {ps.final ? nombreFinal(ps.final) : '—'}<br />
                {r.importe ? `Total aprox. ${r.importe} € · ` : ''}señal {5 * (r.personas || 1)} € ({r.senal === 'no' ? 'sin pagar' : 'modo prueba'}) · <span className="font-mono">{r.codigo}</span>
                {ps.nombre_cabra && <><br />«{ps.nombre_cabra}»</>}
                <br />Contacto: {r.contacto || 'llegó por WhatsApp: los datos están en el chat'}{r.nota ? ` · ${r.nota}` : ''}</p>
              {r.estado === 'nueva' && (
                <div className="mt-3 flex flex-wrap gap-2">
                  <button className={B} onClick={() => aceptar(r)}>Aceptar</button>
                  {link ? <a className={B2} href={link} target="_blank" rel="noreferrer" onClick={() => otraHora(r)}>Proponer otra hora</a> : <button className={B2} onClick={() => copiar(txt, aviso)}>Proponer otra hora (copiar mensaje)</button>}
                  <button className={B2} onClick={() => rechazar(r)}>Rechazar y devolver señal</button>
                </div>
              )}
              {r.estado === 'confirmada' && r.compartida ? <p className="mt-2 text-[13px] text-[#6b5c48]">Publicada en el tablón como salida compartida.</p> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// ---------------- Crear plan ----------------
const PRECIOS = [
  ['ebike', 'E-bike: 55 / 50 / 45 € por persona según el grupo', '55 / 50 / 45 € por persona según el grupo', 'desde 45 €'],
  ['gratis', 'Gratis', 'Gratis', 'Gratis'],
  ['suyo', 'Cada uno paga lo suyo', 'Cada uno paga lo suyo', 'Cada uno lo suyo'],
  ['otro', 'Otro (escribir)', '', ''],
];
const DSEM = [['1', 'L'], ['2', 'M'], ['3', 'X'], ['4', 'J'], ['5', 'V'], ['6', 'S'], ['0', 'D']];
const vacioPlan = () => ({ id: '', tipo_base: 'otro', nombre: '', fecha: hoyGranada(), repetir: false, dias: [], hora: '16:00', donde: 'Plaza Larga', precioSel: 'ebike', precio: '', precio_corto: '', que: '', para: '', nuevo: false, adultos: false, plazas: 8, ejemplo: false, encaja: 'solo,hostel,amigos', ruta: '' });

export function CrearPlan({ d, recargar, aviso, ir }) {
  const [f, setF] = useState(vacioPlan);
  const set = (o) => setF((v) => ({ ...v, ...o }));
  const base = (id) => {
    const p = d.planes.find((x) => x.id === id);
    if (!p) return set({ tipo_base: 'otro' });
    const sel = p.tipo === 'ebike' ? 'ebike' : p.precio === 'Gratis' ? 'gratis' : p.precio === 'Cada uno paga lo suyo' ? 'suyo' : 'otro';
    set({ tipo_base: id, nombre: p.nombre, hora: p.hora, donde: p.donde, precioSel: sel, precio: p.precio, precio_corto: p.precio_corto, que: p.que, para: p.para, adultos: !!p.adultos, plazas: p.plazas, encaja: p.encaja, ruta: p.ruta || '' });
  };
  const editar = (p) => {
    const sel = p.tipo === 'ebike' && p.precio.startsWith('55 / 50 / 45 € por persona según') ? 'ebike' : p.precio === 'Gratis' ? 'gratis' : p.precio === 'Cada uno paga lo suyo' ? 'suyo' : 'otro';
    setF({ id: p.id, tipo_base: 'otro', nombre: p.nombre, fecha: (p.fechas || '').split(',')[0] || hoyGranada(), repetir: !!p.dias, dias: String(p.dias || '').split(',').filter(Boolean), hora: p.hora, donde: p.donde, precioSel: sel, precio: p.precio, precio_corto: p.precio_corto, que: p.que, para: p.para, nuevo: !!p.nuevo, adultos: !!p.adultos, plazas: p.plazas, ejemplo: !!p.ejemplo, encaja: p.encaja, ruta: p.ruta || '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const publicar = async (e) => {
    e.preventDefault();
    const pr = PRECIOS.find((x) => x[0] === f.precioSel);
    const tipo = f.precioSel === 'ebike' ? 'ebike' : f.precioSel === 'otro' && f.id && d.planes.find((x) => x.id === f.id)?.tipo === 'ebike' ? 'ebike' : 'gratis';
    if (f.repetir && !f.dias.length) return aviso('Elige al menos un día de la semana', true);
    const fila = {
      ...(f.id ? { id: f.id } : {}), nombre: f.nombre.trim() || 'Plan nuevo', hora: f.hora, dias: f.repetir ? f.dias.join(',') : '', fechas: f.repetir ? '' : f.fecha,
      tipo, precio: f.precioSel === 'otro' ? f.precio : pr[2], precio_corto: f.precioSel === 'otro' ? (f.precio_corto || f.precio) : pr[3],
      que: f.que, donde: f.donde || 'Plaza Larga', para: f.para || 'Todos', ruta: f.ruta || null, encaja: f.encaja || 'solo,hostel,amigos',
      adultos: f.adultos ? 1 : 0, nuevo: f.nuevo ? 1 : 0, plazas: +f.plazas || 8, ejemplo: f.ejemplo ? 1 : 0, activo: 1,
    };
    try { await api('planes', { accion: 'guardar', fila }); aviso(f.id ? 'Plan guardado' : 'Publicado en el tablón'); setF(vacioPlan()); await recargar(); if (!f.id) ir('semana'); } catch (er) { aviso(er.message, true); }
  };
  const alternar = async (p, campo) => { try { await api('planes', { accion: 'guardar', fila: { id: p.id, [campo]: p[campo] ? 0 : 1 } }); await recargar(); } catch (e) { aviso(e.message, true); } };
  const diasTxt = (p) => (p.dias ? `cada ${String(p.dias).split(',').map((n) => DIA_LARGO[+n].slice(0, 3)).join(', ')}` : p.fechas ? `el ${p.fechas.split(',').map(fechaLarga).join(', ')}` : 'sin día');
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2"><h2 className="font-titulo text-[26px]">{f.id ? 'Editar plan' : 'Crear plan'}</h2><Tag tono="fase">Fase 1</Tag></div>
      <form onSubmit={publicar} className={`${CARD} grid gap-3 md:grid-cols-2`}>
        {!f.id && <Campo label="Tipo"><select className={C} value={f.tipo_base} onChange={(e) => base(e.target.value)}>{d.planes.filter((p) => !p.id.startsWith('ruta-')).map((p) => <option key={p.id} value={p.id}>{p.nombre}</option>)}<option value="otro">Otro plan</option></select></Campo>}
        <Campo label="Nombre que se ve en el tablón"><input className={C} placeholder="Por ejemplo: Golden Hour Ride" value={f.nombre} onChange={(e) => set({ nombre: e.target.value })} required /></Campo>
        <Campo label="Día">
          <div className="flex flex-wrap items-center gap-2">
            {!f.repetir && <input className={C} type="date" min={hoyGranada()} value={f.fecha} onChange={(e) => set({ fecha: e.target.value })} required />}
            {f.repetir && DSEM.map(([n, l]) => <button type="button" key={n} aria-pressed={f.dias.includes(n)} className={`h-9 w-9 rounded-full border text-[14px] ${f.dias.includes(n) ? 'border-[#db662c] bg-[#db662c] text-black' : 'border-[#cdbfa8]'}`} onClick={() => set({ dias: f.dias.includes(n) ? f.dias.filter((x) => x !== n) : [...f.dias, n] })}>{l}</button>)}
          </div>
        </Campo>
        <Campo label="Hora"><input className={C} type="time" value={f.hora} onChange={(e) => set({ hora: e.target.value })} required /></Campo>
        <Campo label="Punto de salida"><input className={C} value={f.donde} onChange={(e) => set({ donde: e.target.value })} /></Campo>
        <Campo label="Precio"><select className={C} value={f.precioSel} onChange={(e) => set({ precioSel: e.target.value })}>{PRECIOS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select></Campo>
        {f.precioSel === 'otro' && <>
          <Campo label="Precio (texto de la ficha)"><input className={C} value={f.precio} onChange={(e) => set({ precio: e.target.value })} required /></Campo>
          <Campo label="Precio corto (billete)"><input className={C} value={f.precio_corto} onChange={(e) => set({ precio_corto: e.target.value })} /></Campo>
        </>}
        <Campo label="Qué se hace" className="md:col-span-2"><input className={C} value={f.que} onChange={(e) => set({ que: e.target.value })} required /></Campo>
        <Campo label="Para quién"><input className={C} placeholder="Solos, hostels y amigos" value={f.para} onChange={(e) => set({ para: e.target.value })} /></Campo>
        <Campo label="Plazas máximas (bicis) [DATO]"><input className={C} type="number" min="1" max="40" value={f.plazas} onChange={(e) => set({ plazas: e.target.value })} /></Campo>
        <div className="flex flex-wrap gap-4 text-[14px] md:col-span-2">
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.nuevo} onChange={(e) => set({ nuevo: e.target.checked })} /> Etiqueta «Nuevo»</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.repetir} onChange={(e) => set({ repetir: e.target.checked })} /> Repetir cada semana</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.adultos} onChange={(e) => set({ adultos: e.target.checked })} /> Solo adultos</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={f.ejemplo} onChange={(e) => set({ ejemplo: e.target.checked })} /> Horario de ejemplo (por confirmar)</label>
        </div>
        <div className="flex gap-2 md:col-span-2"><button className={B}>{f.id ? 'Guardar cambios' : 'Publicar en el tablón'}</button>{f.id && <button type="button" className={B2} onClick={() => setF(vacioPlan())}>Cancelar</button>}</div>
      </form>

      <section>
        <h3 className="mb-2 text-[13px] font-bold text-[#6b5c48]">Planes del tablón</h3>
        <ul className="flex flex-col gap-2">
          {d.planes.map((p) => (
            <li key={p.id} className={`${CARD} flex flex-wrap items-center gap-2 text-[14px] ${p.activo ? '' : 'opacity-60'}`}>
              <span><b>{p.nombre}</b> · {p.hora} · {diasTxt(p)} · {p.precio_corto}</span>
              {p.ejemplo ? <Tag tono="aviso">Horario de ejemplo</Tag> : null}
              {p.nuevo ? <Tag>Nuevo</Tag> : null}
              {!p.activo && <Tag tono="gris">Oculto</Tag>}
              <span className="ml-auto flex flex-wrap gap-2">
                <button className={B2} onClick={() => editar(p)}>Editar</button>
                <button className={B2} onClick={() => alternar(p, 'ejemplo')}>{p.ejemplo ? 'Horario confirmado' : 'Marcar de ejemplo'}</button>
                <button className={B2} onClick={() => alternar(p, 'activo')}>{p.activo ? 'Ocultar' : 'Mostrar'}</button>
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[13px] text-[#6b5c48]">«Horario de ejemplo»: en la web el plan avisa de que el día y la hora están por confirmar. Quítalo cuando el horario sea el de verdad.</p>
      </section>
    </div>
  );
}

// ---------------- TRUE Crew (maqueta) ----------------
export function Crew({ d }) {
  const gente = {};
  d.reservas.filter((r) => r.estado !== 'cancelada' && r.nombre).forEach((r) => {
    const k = `${r.nombre}|${r.contacto || r.codigo}`;
    const g = gente[k] || (gente[k] = { nombre: r.nombre, pais: r.pais, planes: 0, sellos: 0 });
    g.planes += 1; if (r.asistio) g.sellos += 1;
  });
  const lista = Object.values(gente);
  const paises = {};
  lista.forEach((g) => { if (g.pais) paises[g.pais] = (paises[g.pais] || 0) + 1; });
  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-2"><h2 className="font-titulo text-[26px]">TRUE Crew</h2><Tag>Después</Tag></div>
      <p className="rounded-2xl border-2 border-dashed border-[#db662c] bg-[#fff7f0] p-4 text-[14px]"><b>Esta parte aún no funciona.</b> Es la maqueta del plano: faltan el premio de los sellos [DATO] y la Comunidad de WhatsApp [DATO]. Los números de abajo salen de las reservas reales y de lo que se marca en «Asistió».</p>
      <div className="grid grid-cols-3 gap-3">
        {[[lista.length, 'personas distintas'], [Object.keys(paises).length, 'países'], ['[DATO]', 'en la Comunidad de WhatsApp']].map(([n, t]) => <div key={t} className={CARD}><b className="block font-titulo text-[26px] leading-none">{n}</b><span className="text-[13px] text-[#6b5c48]">{t}</span></div>)}
      </div>
      <section className={CARD}><h3 className="mb-2 text-[13px] font-bold text-[#6b5c48]">Mapa de banderas</h3><p className="text-[22px]">{Object.entries(paises).map(([p, n]) => `${bandera(p)} ${n}`).join('  ') || '—'}</p></section>
      <section>
        <h3 className="mb-2 text-[13px] font-bold text-[#6b5c48]">Sellos</h3>
        <div className="overflow-x-auto rounded-2xl bg-white">
          <table className="w-full text-left text-[14px]">
            <thead className="text-[12px] text-[#6b5c48]"><tr>{['Nombre', 'País', 'Planes', 'Sellos', 'Premio'].map((h) => <th key={h} className="border-b border-[#eee5d6] px-3 py-2">{h}</th>)}</tr></thead>
            <tbody>{lista.length ? lista.map((g, k) => <tr key={k} className="border-b border-[#f3ede2]"><td className="px-3 py-2">{g.nombre}</td><td className="px-3 py-2">{bandera(g.pais)} {g.pais || '—'}</td><td className="px-3 py-2">{g.planes}</td><td className="px-3 py-2">{'●'.repeat(Math.min(3, g.sellos))}{'○'.repeat(Math.max(0, 3 - g.sellos))}</td><td className="px-3 py-2">{g.sellos >= 3 ? 'Toca premio [DATO]' : '—'}</td></tr>) : <tr><td colSpan={5} className="px-3 py-4 text-[#6b5c48]">Aún no hay nadie.</td></tr>}</tbody>
          </table>
        </div>
        <p className="mt-1 text-[13px] text-[#6b5c48]">Un sello por cada plan al que la persona va de verdad (se marca «Asistió» en la salida). Solo datos reales.</p>
      </section>
    </div>
  );
}
