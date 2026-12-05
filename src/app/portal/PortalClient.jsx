'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { PLANES } from '@/data/salidas';
import { whatsappLink } from '@/lib/whatsapp';

// Portal de colaboradores (M-016 fase 5): cada hostel o socio ve solo lo suyo con su enlace privado.
const fechaLarga = (f) => new Date(`${f}T12:00`).toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
const FRANJA = { manana: 'por la mañana', tarde: 'al atardecer' };
const ESTADO = { nueva: 'Por confirmar', confirmada: 'Confirmada' };
const Caja = ({ children, className = '' }) => <section className={`rounded-2xl border border-[#3a3229] bg-[#171411] p-6 ${className}`}>{children}</section>;
const H2 = ({ children }) => <h2 className="font-titulo text-[24px] text-[#f1e7d2]">{children}</h2>;

function Hostel({ d }) {
  const enlace = `${window.location.origin}/disena?hostel=${d.codigo}`;
  const [qr, setQr] = useState('');
  const [copiado, setCopiado] = useState(false);
  useEffect(() => { QRCode.toDataURL(enlace, { width: 1200, margin: 2, color: { dark: '#1f1a14', light: '#ffffff' } }).then(setQr); }, [enlace]);
  const confirmadas = d.reservas.filter((r) => r.estado === 'confirmada' && r.fecha?.startsWith(new Date().toISOString().slice(0, 7)));
  return (<>
    <Caja>
      <p className="text-[15px] text-[#a99b80]">Este mes</p>
      <p className="mt-1 font-titulo text-[clamp(36px,8vw,56px)] leading-none text-[#f1e7d2]">{d.comision_mes} € <span className="text-[20px] text-[#a99b80]">de comisión</span></p>
      <p className="mt-2 text-[16px] text-[#d9ccb2]">{confirmadas.length} reserva{confirmadas.length === 1 ? '' : 's'} confirmada{confirmadas.length === 1 ? '' : 's'} con tu código {d.codigo} · {d.comision} % sobre {Math.round(d.importe_mes)} €</p>
    </Caja>
    <Caja className="grid items-center gap-6 md:grid-cols-[200px_1fr]">
      {qr && <img src={qr} alt={`QR de TRUE para ${d.nombre}`} width="200" height="200" className="rounded-xl bg-white" />}
      <div>
        <H2>Tu QR y tu enlace</H2>
        <p className="mt-2 text-[16px] leading-[1.55] text-[#d9ccb2]">Ponlo en recepción o en las habitaciones. Quien lo escanea diseña su ruta y la reserva queda a tu nombre.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {qr && <a href={qr} download={`qr-true-${d.codigo}.png`} className="rounded-xl bg-[#db662c] px-5 py-3 font-semibold text-black hover:bg-white">Descargar QR</a>}
          <button onClick={() => { navigator.clipboard.writeText(enlace); setCopiado(true); }} className="rounded-xl border border-[#5a4632] px-5 py-3 text-[#f1e7d2] hover:border-[#db662c]">{copiado ? 'Enlace copiado' : 'Copiar enlace'}</button>
        </div>
      </div>
    </Caja>
    <Caja>
      <H2>Reservas que nos has traído</H2>
      {d.reservas.length === 0 ? <p className="mt-2 text-[#a99b80]">Aún ninguna. Cuando alguien reserve con tu QR, aparece aquí.</p> : (
        <ul className="mt-3 divide-y divide-[#3a3229]">
          {d.reservas.map((r) => (
            <li key={r.codigo} className="flex flex-wrap items-baseline justify-between gap-2 py-3 text-[16px]">
              <span className="text-[#f1e7d2]">{r.fecha ? fechaLarga(r.fecha) : '—'} <span className="text-[#a99b80]">· {r.personas} pers. · {r.codigo}</span></span>
              <span className={r.estado === 'confirmada' ? 'text-[#8fd19e]' : 'text-[#a99b80]'}>{ESTADO[r.estado]}{r.importe ? ` · ${Math.round(r.importe)} €` : ''}</span>
            </li>
          ))}
        </ul>
      )}
    </Caja>
  </>);
}

function Socio({ d, k, recargar }) {
  const [enviando, setEnviando] = useState(null);
  const responder = async (id, estado) => {
    setEnviando(id);
    await fetch(`/api/portal?k=${k}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ salida_id: id, estado }) });
    setEnviando(null); recargar();
  };
  return (<>
    <Caja>
      <H2>Grupos que te llegan</H2>
      {d.grupos.length === 0 ? <p className="mt-2 text-[#a99b80]">No hay grupos previstos. Cuando una salida acabe en tu local, aparece aquí para que la confirmes.</p> : (
        <ul className="mt-3 flex flex-col gap-3">
          {d.grupos.map((g) => (
            <li key={g.id} className="rounded-xl bg-[#1f1b17] p-4">
              <p className="font-titulo text-[20px] text-[#f1e7d2]">{fechaLarga(g.fecha)}, {FRANJA[g.franja]}{g.hora ? ` (${g.hora})` : ''}</p>
              <p className="mt-1 text-[16px] text-[#d9ccb2]">{g.personas} persona{g.personas === 1 ? '' : 's'} hasta ahora{g.idiomas ? ` · idioma: ${g.idiomas.replace(/,/g, ' / ')}` : ''} · {PLANES[g.plan]?.es || g.plan}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {g.socio_estado === 'pendiente' ? (<>
                  <button disabled={enviando === g.id} onClick={() => responder(g.id, 'confirmado')} className="rounded-xl bg-[#db662c] px-5 py-2.5 font-semibold text-black hover:bg-white disabled:opacity-50">Confirmo</button>
                  <button disabled={enviando === g.id} onClick={() => responder(g.id, 'no_puede')} className="rounded-xl border border-[#5a4632] px-5 py-2.5 text-[#f1e7d2]">Ese día no puedo</button>
                </>) : (
                  <span className={g.socio_estado === 'confirmado' ? 'text-[#8fd19e]' : 'text-[#e8a07a]'}>{g.socio_estado === 'confirmado' ? 'Confirmado. Gracias.' : 'Avisado: ese día no puedes. Te escribimos.'}
                    <button onClick={() => responder(g.id, g.socio_estado === 'confirmado' ? 'no_puede' : 'confirmado')} className="ml-3 text-[14px] text-[#a99b80] underline">Cambiar</button></span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Caja>
    <Caja>
      <H2>Lo que hemos acordado</H2>
      {d.acuerdos.length === 0 ? <p className="mt-2 text-[#a99b80]">Aún no hay acuerdos apuntados.</p> : (
        <ul className="mt-3 divide-y divide-[#3a3229] text-[16px] text-[#d9ccb2]">
          {d.acuerdos.map((a, i) => <li key={i} className="py-3"><b className="text-[#f1e7d2]">{a.dia}</b>{a.hora ? ` · ${a.hora}` : ''}{a.plazas ? ` · hasta ${a.plazas} personas` : ''}{a.precio ? ` · ${a.precio}` : ''}{a.nota ? ` · ${a.nota}` : ''}</li>)}
        </ul>
      )}
    </Caja>
  </>);
}

export default function PortalClient() {
  const [k, setK] = useState(null);
  const [d, setD] = useState(null);
  const [mal, setMal] = useState(false);
  const cargar = (clave) => fetch(`/api/portal?k=${clave}`, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : Promise.reject())).then(setD).catch(() => setMal(true));
  useEffect(() => {
    const clave = new URLSearchParams(window.location.search).get('k') || '';
    setK(clave); cargar(clave);
  }, []);

  return (
    <main className="min-h-screen bg-[#0e0c0a] px-4 py-10 text-[#f1e7d2]">
      <div className="mx-auto flex max-w-2xl flex-col gap-5">
        <header className="flex items-center gap-4">
          <img src="/images/true-goat-160.png" alt="" width="56" height="56" />
          <div>
            <p className="text-[14px] text-[#a99b80]">TRUE Granada · portal de colaboradores</p>
            <h1 className="font-titulo text-[clamp(28px,6vw,40px)] leading-tight">{d ? `Hola, ${d.nombre}` : mal ? 'Este enlace no funciona' : ' '}</h1>
          </div>
        </header>
        {mal && <Caja><p className="text-[17px] text-[#d9ccb2]">Puede que lo hayamos cambiado. Escríbenos y te mandamos el nuevo.</p>
          <a href={whatsappLink('Hola TRUE, mi enlace del portal de colaboradores no funciona.')} className="mt-4 inline-block rounded-xl bg-[#db662c] px-5 py-3 font-semibold text-black">Escribir por WhatsApp</a></Caja>}
        {d?.tipo === 'hostel' && <Hostel d={d} />}
        {d?.tipo === 'socio' && <Socio d={d} k={k} recargar={() => cargar(k)} />}
        {d && <p className="text-center text-[14px] text-[#a99b80]">¿Algo no cuadra? <a className="underline" href={whatsappLink(`Hola TRUE, soy ${d.nombre} (portal de colaboradores).`)}>Escríbenos por WhatsApp</a>. Este enlace es solo tuyo: no lo compartas.</p>}
      </div>
    </main>
  );
}
