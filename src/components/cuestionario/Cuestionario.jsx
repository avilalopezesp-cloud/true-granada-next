'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '@/i18n/Link';
import { whatsappLink } from '@/lib/whatsapp';
import { bandera } from '@/lib/semana';
import { mapaSVG } from '@/lib/mapa';
import { etiquetaDia } from '@/components/tablon/Tablon';
import { STOPS, ST, LISTAS, FINALS, FI, COMO, HOSTELS, APORTA, tier, minutos, esfuerzo, hm, nombreCabra } from '@/data/cuestionario';
import './cuestionario.css';

// «Diseña tu Granada» (plano v2, pestaña Cuestionario). Recorridos:
// inicio → como → agenda ┬→ ride  → paradas → final → gente → revela → pasaporte → reserva → ok
//                        ├→ gratis → apuntar → ok
//                        └→ mía   → cuando → paradas → final → gente* → revela → pasaporte → reserva → ok
// * pareja y familia se saltan «gente». «Que vote el grupo» y «Mi TRUE» esperan (sin enlace del grupo ni correo).

const PASOS = ['inicio', 'como', 'agenda', 'paradas', 'final', 'gente', 'revela', 'pasaporte'];
const WD = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const fmtFecha = (iso) => { const d = new Date(`${iso}T12:00:00Z`); return `${WD[d.getUTCDay()]} ${d.getUTCDate()} ${MES[d.getUTCMonth()]}`; };
const dowDe = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay();
const rnd = (n) => String(Math.floor(Math.random() * 10 ** n)).padStart(n, '0');

// Ilustraciones del mundo de la Cabra (Gemini, decisión de Sebastián del 2026-12-09). Sin fotos de fondo.
const IL = (n) => `/images/cabra/${n}.webp`;
const IMG_COMO = { solo: 'como-solo', pareja: 'como-pareja', amigos: 'como-amigos', familia: 'como-familia', hostel: 'como-hostel' };
const IMG_PLAN = { 'golden-hour': 'plan-golden-hour', 'mesa-larga': 'plan-mesa-larga', intercambio: 'plan-intercambio', 'ride-lento': 'plan-ride-lento', 'noche-true': 'plan-noche-true' };
const imgPlan = (p) => IL(IMG_PLAN[p.plan] || 'cabra-hola');
const IMG_STOP = { nicolas: 'parada-san-nicolas', tristes: 'parada-paseo-tristes', sacro: 'parada-sacromonte', abadia: 'parada-abadia', llano: 'parada-llano-perdiz', generalife: 'parada-alhambra-arriba', martires: 'parada-carmen-martires', realejo: 'parada-realejo' };
const IMG_FIN = { tapas: 'final-tapas', cueva: 'final-flamenco-cueva', jazz: 'final-flamenco-jazz', taller: 'final-taller-arte', idiomas: 'final-idiomas', mirador: 'final-mirador', nada: 'final-nada' };
const IMG_APORTA = ['aporta-conversacion', 'aporta-fotos', 'aporta-leyendas', 'aporta-bar', 'aporta-escucho'];

const inicial = () => ({
  sc: 'inicio', como: null, pareja: 'cita', amigos: 2, nombres: [], nuevo: '', ad: 2, pq: 0, my: 0, hostel: 'Oripando Hostel', hostelQR: null,
  mode: null, plan: null, ficha: null, day: null, otra: null, hora: '16:00', paradas: [], final: null, idioma: null, aporta: null, abierto: null,
  nombre: '', wa: '', acepto: false, perm: false, code: rnd(4), dice: null, codigoFinal: null, prueba: false, error: '', enviando: false, historia: false,
});

const Opt = ({ on, onClick, b, s, dis, extra, img }) => (
  <button type="button" className={`qz-opt${on ? ' on' : ''}${img ? ' con-img' : ''}`} aria-pressed={!!on} disabled={dis} onClick={onClick}>
    {img && <img className="qz-opt-img" src={IL(img)} alt="" loading="lazy" />}
    <span className="qz-opt-txt"><b>{b}</b>{s && <small>{s}</small>}</span>{extra}
  </button>
);
const Cabra = ({ children, pose = 'pensando' }) => (
  <div className="qz-cabra"><img src={IL(`cabra-${pose}`)} alt="" width="120" height="120" /><p>{children}</p></div>
);
function Contador({ label, sub, valor, min, max = 12, cambia }) {
  return (
    <div className="qz-cnt">
      <span>{label}{sub && <small> ({sub})</small>}</span>
      <button type="button" aria-label={`Menos ${label.toLowerCase()}`} disabled={valor <= min} onClick={() => cambia(Math.max(min, valor - 1))}>−</button>
      <b>{valor}</b>
      <button type="button" aria-label={`Más ${label.toLowerCase()}`} disabled={valor >= max} onClick={() => cambia(Math.min(max, valor + 1))}>+</button>
    </div>
  );
}

export default function Cuestionario() {
  const [S, setS] = useState(inicial);
  const [dias, setDias] = useState(null);
  const pila = useRef([]);
  const panel = useRef(null);
  const set = (o) => setS((s) => ({ ...s, ...(typeof o === 'function' ? o(s) : o) }));

  useEffect(() => {
    fetch('/api/semana', { cache: 'no-store' }).then((r) => r.json()).then((d) => setDias(d.dias)).catch(() => setDias([]));
    // Llega por el QR de un hostel (?hostel=ORI) o con la respuesta ya marcada (?con=solo).
    try {
      const q = new URLSearchParams(location.search);
      const h = (q.get('hostel') || localStorage.getItem('true-hostel') || '').toUpperCase();
      const con = q.get('con');
      const o = {};
      if (/^[A-Z]{3,4}$/.test(h)) {
        localStorage.setItem('true-hostel', h);
        const hit = HOSTELS.find((x) => x[1] === h);
        o.hostelQR = h; o.hostel = hit ? hit[0] : 'Otro hostel';
      }
      if (COMO.some((c) => c[0] === con)) o.como = con;
      if (Object.keys(o).length) set(o);
    } catch {}
  }, []);

  // Enlaces antiguos de /crew: /disena?salida=<id> abre la agenda con esa salida.
  useEffect(() => {
    if (!dias) return;
    const id = new URLSearchParams(location.search).get('salida');
    if (id && dias.some((d) => d.planes.some((p) => p.id === id))) set((s) => ({ como: s.como || 'solo', ficha: id, sc: 'agenda' }));
  }, [dias]);

  const ir = (sc, extra = {}) => {
    pila.current.push(S.sc);
    set({ sc, dice: null, error: '', ...extra });
    requestAnimationFrame(() => panel.current?.scrollTo?.({ top: 0 }) || window.scrollTo({ top: 0 }));
  };
  const atras = () => { const sc = pila.current.pop(); if (sc) set({ sc, dice: null, error: '' }); };
  const reiniciar = () => { pila.current = []; setS((s) => ({ ...inicial(), hostelQR: s.hostelQR, hostel: s.hostel })); };

  // La revelación pasa sola al pasaporte en unos 3 s (casi al momento si se pide menos movimiento).
  useEffect(() => {
    if (S.sc !== 'revela') return;
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t = setTimeout(() => set({ sc: 'pasaporte' }), rm ? 300 : 3200);
    return () => clearTimeout(t);
  }, [S.sc]);

  useEffect(() => {
    const tecla = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      const ops = [...document.querySelectorAll('.qz-pantalla .qz-opt:not(:disabled)')];
      if (e.key === 'Escape') { setS((s) => ({ ...s, ficha: null })); return; }
      if (/^[1-9]$/.test(e.key) && ops[+e.key - 1]) { ops[+e.key - 1].click(); ops[+e.key - 1].focus(); }
      else if (e.key === 'Enter' && e.target === document.body) document.querySelector('.qz-pantalla .qz-btn.main:not(:disabled)')?.click();
    };
    addEventListener('keydown', tecla);
    return () => removeEventListener('keydown', tecla);
  }, []);

  // ---------- Derivados ----------
  const todas = dias ? dias.flatMap((d, i) => d.planes.map((p) => ({ ...p, i, dl: etiquetaDia(d, i) }))) : [];
  const tarjeta = (id) => todas.find((p) => p.id === id);
  const plan = S.plan ? tarjeta(S.plan) : null;
  const N = { solo: 1, hostel: 1, pareja: 2, amigos: S.amigos, familia: S.ad + S.pq + S.my }[S.como] || 1;
  const social = S.como === 'solo' || S.como === 'hostel' || (S.como === 'amigos' && S.abierto === true);
  const fechaMia = S.otra || (S.day != null && dias ? dias[S.day].fecha : null);
  const dayTxt = S.mode === 'mia' ? (S.otra ? fmtFecha(S.otra) : S.day != null && dias ? etiquetaDia(dias[S.day], S.day) : '') : plan ? plan.dl : '';
  const horaTxt = S.mode === 'mia' ? S.hora : plan ? plan.hora : '';
  const esMiercoles = S.mode === 'mia' ? (fechaMia ? dowDe(fechaMia) === 3 : false) : plan ? dowDe(plan.fecha) === 3 : false;
  const hostelCod = S.como === 'hostel' ? (HOSTELS.find((x) => x[0] === S.hostel)?.[1] || S.hostelQR) : S.hostelQR;
  const code = S.codigoFinal || (S.mode === 'gratis' ? `TRUE-CREW-${S.code.slice(0, 3)}` : `TRUE-${S.como === 'hostel' && hostelCod ? hostelCod + '-' : ''}${S.code}`);
  const kind = S.mode === 'ride' || social ? 'compartida' : 'privada';
  const total = tier(N) * N;
  const f = S.final ? FI(S.final) : null;
  const goat = nombreCabra(S.como, S.paradas, horaTxt || '16:00');
  const noche = !!(f?.noche || S.plan?.includes('noche-true'));
  const paradasObj = S.paradas.map(ST);
  const mineLabel = S.como === 'solo' || S.como === 'hostel' ? 'Diseñar la mía' : 'Diseñar la nuestra';
  const encaja = (p) => S.como && p.encaja.includes(S.como);

  const pasaporteDatos = () => ({
    paradas: S.paradas, final: S.final, quien: S.como, plan: S.como === 'pareja' ? S.pareja : null, personas: N,
    adultos: S.ad, peques: S.pq, mayores: S.my, nombres: S.nombres, idioma: S.idioma, rol: S.aporta, hostel: S.como === 'hostel' ? S.hostel : null,
    abierto: S.abierto, nombre_cabra: goat, lang: 'es',
  });

  // ---------- Acciones ----------
  async function enviar(modo) {
    set({ error: '', enviando: true });
    const body = { origen: 'cuestionario', modo, nombre: S.nombre, contacto: S.wa, acepto: S.acepto, permiso: S.perm, hostel: hostelCod || '', codigo: code, personas: N, pasaporte: pasaporteDatos() };
    if (S.mode === 'mia') Object.assign(body, { modo: 'ruta', fecha: fechaMia, hora: S.hora, compartida: social, nombre_ruta: goat });
    else Object.assign(body, { plan: plan.plan, fecha: plan.fecha });
    try {
      const r = await fetch('/api/apuntes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await r.json().catch(() => ({}));
      if (!d.ok) {
        set({ error: d.error === 'completo' ? 'No quedan plazas para tantas personas.' : d.error === 'espera' ? 'Demasiados intentos. Prueba en un minuto.' : 'No se ha podido guardar. Prueba otra vez o escríbenos por WhatsApp.' });
        return;
      }
      ir('ok', { codigoFinal: d.codigo, prueba: modo !== 'gratis' });
    } finally { set({ enviando: false }); }
  }

  function porWhatsApp() {
    const ruta = ['Plaza Larga', ...paradasObj.map((p) => p.n), ...(f && f.id !== 'nada' ? [f.n] : [])].join(' → ');
    const msg = `Hola TRUE 🐐 Soy «${goat}». Código ${code}. ${dayTxt} ${horaTxt} · ${N} ${N > 1 ? 'personas' : 'persona'} · Ruta en e-bike: ${ruta} · ${kind} · Total aprox. ${total} €`;
    window.open(whatsappLink(msg), '_blank', 'noopener');
    // Queda en el panel como «Por confirmar», sin datos personales (los apunta el operador).
    const cuerpo = JSON.stringify({
      codigo: code, salida_id: plan?.id || null, modo: S.como, personas: N, fecha: S.mode === 'mia' ? fechaMia : plan?.fecha,
      franja: (horaTxt || '16:00') < '12:00' ? 'manana' : 'tarde', compartida: kind === 'compartida', hostel_codigo: hostelCod || null, nombre_ruta: goat, pasaporte: pasaporteDatos(),
    });
    try { navigator.sendBeacon('/api/reservas', new Blob([cuerpo], { type: 'application/json' })); } catch {}
  }

  async function historia() {
    const W = 1080, H = 1920, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    await Promise.all([document.fonts.load('700 96px Erode'), document.fonts.load('400 40px Erode')]);
    const carga = (src) => new Promise((ok, mal) => { const im = new window.Image(); im.onload = () => ok(im); im.onerror = mal; im.src = src; });
    ctx.fillStyle = noche ? '#0d1120' : '#0e0c0a'; ctx.fillRect(0, 0, W, H);
    try { ctx.drawImage(await carga('/images/cabra-sello.webp'), W - 230, 70, 150, 200); } catch {}
    ctx.fillStyle = '#baa373'; ctx.font = '400 40px Erode'; ctx.fillText('Pasaporte TRUE · ruta en e-bike', 80, 150);
    ctx.fillStyle = '#efe4cc'; ctx.font = '700 100px Erode';
    let linea = '', y = 400;
    goat.split(' ').forEach((w) => { const p = linea ? `${linea} ${w}` : w; if (ctx.measureText(p).width > W - 160) { ctx.fillText(linea, 80, y); y += 108; linea = w; } else linea = p; });
    ctx.fillText(linea, 80, y);
    const mapa = await carga(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(mapaSVG(paradasObj, { tema: noche ? 'noche' : 'oscuro' }))}`);
    const my = y + 70, mh = Math.min((W - 120) * 520 / 720, H - my - 90 - paradasObj.length * 74 - 230), mw = mh * 720 / 520, mx = (W - mw) / 2;
    ctx.save(); ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 28); ctx.clip(); ctx.drawImage(mapa, mx, my, mw, mh); ctx.restore();
    let ly = my + mh + 90;
    paradasObj.forEach((p, i) => {
      ctx.fillStyle = '#db662c'; ctx.beginPath(); ctx.arc(104, ly - 15, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#170c05'; ctx.font = '700 30px Erode'; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), 104, ly - 4);
      ctx.textAlign = 'left'; ctx.fillStyle = '#efe4cc'; ctx.font = '400 44px Erode'; ctx.fillText(p.n, 150, ly);
      ly += 74;
    });
    ctx.fillStyle = '#a99b80'; ctx.font = '400 36px Erode'; ctx.fillText(`${dayTxt} · ${horaTxt} · ${code} · @betrue.esp`, 80, H - 80);
    const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
    const archivo = new File([blob], 'mi-granada-true.png', { type: 'image/png' });
    if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [archivo] })) {
      try { await navigator.share({ files: [archivo] }); set({ historia: true }); return; } catch {}
    }
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = 'mi-granada-true.png'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    set({ historia: true });
  }

  const togglePara = (id) => set((s) => {
    if (s.paradas.includes(id)) return { paradas: s.paradas.filter((x) => x !== id), dice: null };
    if (s.paradas.length >= 4) return {};
    return { paradas: [...s.paradas, id], dice: ST(id).f };
  });

  // ---------- Pantallas ----------
  const pantallas = {
    inicio: () => (
      <>
        <Cabra pose="hola">¡Buenas! Soy la Cabra de TRUE. Granada en e-bike y con gente de todo el mundo. Mira lo que hay esta semana o diseña tu ruta.</Cabra>
        <h2 className="qz-h qz-movil">Granada no se visita. Se vive con gente.</h2>
        <div className="qz-chips">{['E-bike y casco incluidos', 'Guía local', 'Sales de Plaza Larga', 'Planes gratis cada semana'].map((c) => <span key={c}>{c}</span>)}</div>
        <p className="qz-lbl">Esta semana en TRUE</p>
        <div className="qz-lista">
          {todas.slice(0, 4).map((p) => (
            <button key={p.id} type="button" className="qz-plan" onClick={() => ir('agenda', { ficha: p.id, como: S.como || null })}>
              <img src={imgPlan(p)} alt="" loading="lazy" /><span>{p.dl} · {p.hora}</span><i className="qz-pt"> · </i><b>{p.nombre}</b><i className="qz-pt"> · </i><span>{p.precio_corto}</span>
            </button>
          ))}
        </div>
        <p className="qz-nota">Toca un plan para verlo.</p>
        <div className="qz-btns"><button type="button" className="qz-btn main" onClick={() => ir('como')}>Empezar</button></div>
      </>
    ),

    como: () => (
      <>
        <Cabra>Primero: ¿cómo venís?</Cabra>
        <div className="qz-lista">{COMO.map(([k, t, s]) => <Opt key={k} img={IMG_COMO[k]} on={S.como === k} b={t} s={s} onClick={() => set({ como: k })} />)}</div>
        {S.como === 'solo' && <div className="qz-box"><h3>Aquí haces amigos.</h3><p>Te enseñamos los planes de esta semana con gente que también viaja sola. Llegas solo y te vas con gente para cenar.</p></div>}
        {S.como === 'pareja' && (
          <div className="qz-box"><h3>¿Qué plan es?</h3>
            <div className="qz-lista">
              <Opt img="pareja-cita" on={S.pareja === 'cita'} b="Plan cita" s="Ruta solo para vosotros, al atardecer y con un final para brindar." onClick={() => set({ pareja: 'cita' })} />
              <Opt img="pareja-colegas" on={S.pareja === 'colegas'} b="Plan colegas" s="Ruta solo para vosotros dos, a vuestro ritmo." onClick={() => set({ pareja: 'colegas' })} />
            </div>
          </div>
        )}
        {S.como === 'amigos' && (
          <div className="qz-box"><h3>Reservad juntos.</h3>
            <Contador label="Personas" sub="mín. 2, máx. 12" valor={S.amigos} min={2} cambia={(v) => set({ amigos: v })} />
            <p>¿Cómo se llaman? Así cada uno recibe su pasaporte y paga su parte.</p>
            <div className="qz-fila">
              <input className="qz-input" type="text" placeholder="Nombre" value={S.nuevo} onChange={(e) => set({ nuevo: e.target.value })}
                onKeyDown={(e) => { if (e.key === 'Enter' && S.nuevo.trim()) set((s) => ({ nombres: [...s.nombres, s.nuevo.trim()], nuevo: '' })); }} />
              <button type="button" className="qz-btn" onClick={() => S.nuevo.trim() && set((s) => ({ nombres: [...s.nombres, s.nuevo.trim()], nuevo: '' }))}>Añadir</button>
            </div>
            {S.nombres.length > 0 && <div className="qz-chips">{S.nombres.map((n, i) => <span key={i}>{n}</span>)}</div>}
          </div>
        )}
        {S.como === 'familia' && (
          <div className="qz-box"><h3>Ruta a medida de la familia.</h3>
            <Contador label="Adultos" valor={S.ad} min={1} cambia={(v) => set({ ad: v })} />
            <Contador label="Peques" sub="menores de 12 · precio por decidir" valor={S.pq} min={0} cambia={(v) => set({ pq: v })} />
            <Contador label="Mayores" sub="65 o más · e-bike, sin esfuerzo" valor={S.my} min={0} cambia={(v) => set({ my: v })} />
          </div>
        )}
        {S.como === 'hostel' && (
          <div className="qz-box"><h3>Únete a la gente de tu hostel y de otros.</h3>
            <div className="qz-lista">{HOSTELS.map(([n]) => <Opt key={n} on={S.hostel === n} b={n} onClick={() => set({ hostel: n })} />)}</div>
            <p>Cada semana hay rides, cenas e intercambios con viajeros de varios hostels de Granada.</p>
          </div>
        )}
        <div className="qz-btns"><button type="button" className="qz-btn main" disabled={!S.como} onClick={() => ir('agenda')}>Siguiente</button></div>
      </>
    ),

    agenda: () => {
      const fichaSel = S.ficha ? tarjeta(S.ficha) : null;
      const elegir = (p) => (p.tipo === 'ebike' ? ir('paradas', { mode: 'ride', plan: p.id }) : ir('apuntar', { mode: 'gratis', plan: p.id }));
      const pf = ['pareja', 'familia'].includes(S.como);
      return (
        <>
          <Cabra>{pf ? 'Estos son los planes de la semana. Os marco los que mejor os encajan, o diseñad la vuestra.' : 'Esto es lo que hay esta semana. Te marco lo que mejor te encaja. Toca uno para ver qué se hace y quién va.'}</Cabra>
          {!dias && <p className="qz-nota">…</p>}
          {fichaSel && (
            <div className="qz-pc qz-modal" onClick={() => set({ ficha: null })}>
              <div className="qz-modal-in" role="dialog" aria-modal="true" aria-label={fichaSel.nombre} onClick={(e) => e.stopPropagation()}>
                <button type="button" className="qz-cerrar" aria-label="Cerrar" onClick={() => set({ ficha: null })}>×</button>
                <FichaPlan p={fichaSel} onPick={() => elegir(fichaSel)} />
              </div>
            </div>
          )}
          <div className="qz-semana">
          {dias?.map((d, i) => {
            const ps = d.planes.filter((p) => !(S.como === 'familia' && p.adultos));
            if (!ps.length) return null;
            return (
              <div key={d.fecha} className="qz-dia">
                <p className="qz-lbl">{etiquetaDia(d, i)}</p>
                <div className="qz-lista">
                  {ps.map((p) => {
                    const fit = encaja(p), on = S.ficha === p.id;
                    return (
                      <div key={p.id}>
                        <button type="button" className={`qz-plan${fit ? ' fit' : ''}${on ? ' on' : ''}`} aria-expanded={on} onClick={() => set({ ficha: on ? null : p.id })}>
                          <img src={imgPlan(p)} alt="" loading="lazy" />{p.hora} · <b>{p.nombre}</b>{p.nuevo ? ' · Nuevo' : ''} · Van {p.van} · {p.para} · {p.precio_corto}{fit && <i> · te encaja</i>}
                        </button>
                        {on && <div className="qz-mov"><FichaPlan p={{ ...p, dl: etiquetaDia(d, i) }} onPick={() => elegir(p)} /></div>}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
          </div>
          <button type="button" className="qz-plan mia" onClick={() => ir('cuando', { mode: 'mia', plan: null, ficha: null })}>
            <b>+ {mineLabel}</b> · Eliges día, paradas y final{social || S.como === 'amigos' ? '' : ' · privada'} · desde 45 €
          </button>
        </>
      );
    },

    cuando: () => {
      const sel = S.otra ? fmtFecha(S.otra) : S.day != null && dias ? etiquetaDia(dias[S.day], S.day) : null;
      const gh = !S.otra && S.day != null && S.hora === '16:00' && dias?.[S.day].planes.find((p) => p.plan === 'golden-hour');
      const manana = dias ? new Date(Date.parse(dias[0].fecha) + 864e5 * 7).toISOString().slice(0, 10) : '';
      return (
        <>
          <Cabra>¿Qué día os viene bien?</Cabra>
          <div className="qz-chips sel">
            {dias?.map((d, i) => (
              <button key={d.fecha} type="button" className={S.day === i && !S.otra ? 'on' : ''} onClick={() => set({ day: i, otra: null })}>{etiquetaDia(d, i)}{d.dow === 3 ? ' •' : ''}</button>
            ))}
            <button type="button" className={S.otra ? 'on' : ''} onClick={() => set({ otra: manana, day: null })}>Otra fecha</button>
          </div>
          {S.otra && <input className="qz-input" type="date" aria-label="Otra fecha" min={dias?.[0].fecha} value={S.otra} onChange={(e) => e.target.value && set({ otra: e.target.value })} />}
          <p className="qz-nota">Los días con punto hay flamenco y jazz por la noche.</p>
          <div className="qz-lista">
            <Opt img="cuando-manana" on={S.hora === '10:00'} b="Mañana" s="Salida a las 10:00" onClick={() => set({ hora: '10:00' })} />
            <Opt img="cuando-atardecer" on={S.hora === '16:00'} b="Atardecer" s="Salida a las 16:00" onClick={() => set({ hora: '16:00' })} />
          </div>
          {sel && (S.como === 'solo' || S.como === 'hostel' || S.como === 'amigos'
            ? (gh
              ? <button type="button" className="qz-plan fit" onClick={() => ir('agenda', { ficha: gh.id, mode: null })}><b>Golden Hour Ride de ese día</b> · Van {gh.van} · toca para verla y unirte</button>
              : <div className="qz-box"><b>Salida compartida · {sel} {S.hora}</b><br />Serás el primero: se confirma con 2.</div>)
            : <div className="qz-box"><b>Salida privada · {sel} {S.hora}</b><br />Solo vosotros con el guía.</div>)}
          <div className="qz-btns"><button type="button" className="qz-btn main" disabled={!sel} onClick={() => ir('paradas')}>Siguiente</button></div>
        </>
      );
    },

    paradas: () => {
      const voto = S.mode === 'ride';
      return (
        <>
          <Cabra>{S.dice || (voto ? 'Esta salida la decide el grupo. Vota tus paradas (hasta 4); el guía lleva las más votadas.' : 'Arma tu línea. Toca una ruta lista o añade paradas sueltas (hasta 4).')}</Cabra>
          <div className="qz-dos"><div>
          <p className="qz-lbl">Rutas listas</p>
          <div className="qz-chips sel">{LISTAS.map(([n, ids]) => <button key={n} type="button" title={ids.map((i) => ST(i).n).join(', ')} onClick={() => set({ paradas: [...ids], dice: null })}>{n}</button>)}</div>
          <ol className="qz-metro">
            <li className="ini"><b>Plaza Larga</b> · Recoges tu e-bike</li>
            {paradasObj.map((p, k) => (
              <li key={p.id}><span>{k + 1}. {p.n} · +{p.m} min</span><button type="button" aria-label={`Quitar ${p.n}`} onClick={() => togglePara(p.id)}>×</button></li>
            ))}
            <li className="fin">{S.paradas.length < 4 ? 'Añade otra parada' : <b>Ruta completa</b>}</li>
          </ol>
          {S.paradas.length > 0 && <div className="qz-box">{hm(minutos(S.paradas))} en bici · {tier(N)} € por persona · esfuerzo {esfuerzo(S.paradas).toLowerCase()}</div>}
          </div>
          <div className="qz-stops">
            {STOPS.map((s) => {
              const on = S.paradas.includes(s.id);
              return (
                <button key={s.id} type="button" className={`qz-stop${on ? ' on' : ''}`} aria-pressed={on} disabled={!on && S.paradas.length >= 4} onClick={() => togglePara(s.id)}>
                  <img src={IL(IMG_STOP[s.id])} alt="" loading="lazy" />
                  <b>{s.n}</b>
                  <small>{s.m} min · <span aria-label={`esfuerzo ${s.e} de 3`}>{'●'.repeat(s.e)}{'○'.repeat(3 - s.e)}</span></small>
                </button>
              );
            })}
          </div>
          </div>
          <div className="qz-btns"><button type="button" className="qz-btn main" disabled={!S.paradas.length} onClick={() => ir('final')}>Siguiente</button></div>
        </>
      );
    },

    final: () => {
      const voto = S.mode === 'ride', fam = S.como === 'familia';
      const salta = ['pareja', 'familia'].includes(S.como);
      return (
        <>
          <Cabra>{voto ? '¿Dónde queréis terminar? Gana lo más votado.' : '¿Y cómo acabamos la tarde? Esto es lo que la gente recuerda.'}</Cabra>
          <div className="qz-lista">
            {FINALS.filter((x) => !(fam && x.adultos)).map((x) => {
              const dis = x.miercoles && !esMiercoles;
              return <Opt key={x.id} img={IMG_FIN[x.id]} on={S.final === x.id} b={x.n} s={dis ? 'Solo los miércoles' : x.s} dis={dis} onClick={() => set({ final: x.id })} />;
            })}
          </div>
          <div className="qz-btns"><button type="button" className="qz-btn main" disabled={!S.final} onClick={() => ir(salta ? 'revela' : 'gente')}>{salta ? 'Sellar mi pasaporte' : 'Siguiente'}</button></div>
        </>
      );
    },

    gente: () => (S.como === 'amigos' && S.mode === 'mia' ? (
      <>
        <Cabra>Sois {S.amigos}. ¿Abrimos el grupo a otros viajeros? Cuantos más, menos paga cada uno.</Cabra>
        <div className="qz-lista">
          <Opt on={S.abierto === false} b="Solo nosotros" s="Privada · 55 € por persona" onClick={() => set({ abierto: false })} />
          <Opt on={S.abierto === true} b="Grupo abierto" s="Compartida · desde 50 € por persona" onClick={() => set({ abierto: true })} />
        </div>
        <p className="qz-nota">Precio por persona: 55 € hasta 3, 50 € de 4 a 5, 45 € de 6 en adelante.</p>
        <div className="qz-btns"><button type="button" className="qz-btn main" disabled={S.abierto == null} onClick={() => ir('revela')}>Sellar mi pasaporte</button></div>
      </>
    ) : (
      <>
        <Cabra>Para juntarte con gente afín: dos cosas rápidas.</Cabra>
        <p className="qz-lbl">¿En qué idioma quieres la ruta?</p>
        <div className="qz-chips sel">{['Español', 'English'].map((x) => <button key={x} type="button" className={S.idioma === x ? 'on' : ''} onClick={() => set({ idioma: x })}>{x}</button>)}</div>
        <p className="qz-lbl">¿Qué aportas al grupo?</p>
        <div className="qz-lista">{APORTA.map((a, i) => <Opt key={a} img={IMG_APORTA[i]} on={S.aporta === a} b={a} onClick={() => set({ aporta: a })} />)}</div>
        <p className="qz-nota">El guía lo usa en Plaza Larga para presentaros.</p>
        <div className="qz-btns"><button type="button" className="qz-btn main" disabled={!S.idioma || !S.aporta} onClick={() => ir('revela')}>Sellar mi pasaporte</button></div>
      </>
    )),

    revela: () => <Revela n={S.paradas.length} onSaltar={() => set({ sc: 'pasaporte' })} />,

    pasaporte: () => {
      const corto = (n) => n.replace('Mirador de ', '').replace('Cuevas del ', '');
      const por = `${S.mode === 'ride' && plan ? plan.nombre + ': ' : ''}${paradasObj.map((p) => corto(p.n)).join(', ')}${f && f.id !== 'nada' ? `, y para acabar ${f.n.charAt(0).toLowerCase() + f.n.slice(1)}` : ''}.`;
      return (
        <>
          <article className="qz-pas">
            <div className="qz-sello">TRUE Granada · {dayTxt}</div>
            <p className="qz-lbl">Pasaporte TRUE · ruta en e-bike</p>
            <h2 className="qz-goat">{goat}</h2>
            <p>{por}</p>
            <div className="qz-mapa" dangerouslySetInnerHTML={{ __html: mapaSVG(paradasObj, { tema: noche ? 'noche' : 'papel', dibuja: true }) }} />
            <dl className="qz-datos">
              <div><dt>Duración</dt><dd>{hm(minutos(S.paradas) + (f ? f.m : 0))}</dd></div>
              <div><dt>Esfuerzo</dt><dd>{esfuerzo(S.paradas)}</dd></div>
              <div><dt>Total para {N}</dt><dd>{total} €</dd></div>
            </dl>
            {paradasObj.map((p) => <p key={p.id} className="qz-par"><b>{p.n}</b><span className="qz-f-txt"> · {p.f}</span></p>)}
            {f && <p className="qz-par"><b>Final:</b> {f.n}</p>}
            <p className="qz-linea">{dayTxt} · {horaTxt} · {kind} · <b>{code}</b></p>
            <div className="qz-barras" aria-hidden="true" />
            {kind === 'compartida' && plan?.quien?.length > 0 && (
              <p className="qz-par"><b>Quién va contigo</b> · {plan.quien.map((q) => `${bandera(q.p)} ${q.n}`).join(', ')}</p>
            )}
          </article>
          <div className="qz-btns col">
            <button type="button" className="qz-btn main" onClick={() => ir('reserva')}>Reservar aquí · señal de {5 * N} €</button>
            <button type="button" className="qz-btn" onClick={porWhatsApp}>Por WhatsApp</button>
            <button type="button" className="qz-btn" onClick={historia}>Historia de Instagram</button>
            <button type="button" className="qz-btn ghost" onClick={reiniciar}>Empezar otra vez</button>
          </div>
        </>
      );
    },

    reserva: () => (
      <>
        <Cabra>Último paso. Con la señal te guardo la plaza.</Cabra>
        <div className="qz-box">
          <p>{dayTxt} · {horaTxt} · {kind} · {code}</p>
          <p>Ruta en e-bike · {tier(N)} € × {N}</p>
          <p><b>Total: {total} €</b></p>
          <p>Hoy pagas la señal: <b>{5 * N} €</b></p>
        </div>
        <label className="qz-f">Tu nombre<input className="qz-input" type="text" autoComplete="given-name" value={S.nombre} onChange={(e) => set({ nombre: e.target.value })} /></label>
        <label className="qz-f">WhatsApp o email<input className="qz-input" type="text" autoComplete="tel" value={S.wa} onChange={(e) => set({ wa: e.target.value })} /></label>
        <label className="qz-check"><input type="checkbox" checked={S.acepto} onChange={(e) => set({ acepto: e.target.checked })} /> Acepto las condiciones: la señal se devuelve si no se llega al mínimo o si cancelo con 24 h.</label>
        <p className="qz-nota">Privacidad: [DATO]</p>
        {S.error && <p className="qz-err" role="alert">{S.error}</p>}
        <div className="qz-btns">
          <button type="button" className="qz-btn" onClick={atras}>Volver</button>
          <button type="button" className="qz-btn main" disabled={!S.nombre.trim() || S.wa.trim().length < 5 || !S.acepto || S.enviando} onClick={() => enviar('senal')}>Pagar {5 * N} € de señal</button>
        </div>
      </>
    ),

    apuntar: () => (
      <>
        <Cabra>¡Genial! {plan?.nombre}, {dayTxt.toLowerCase()} a las {horaTxt}. Solo necesito esto:</Cabra>
        <label className="qz-f">Tu nombre<input className="qz-input" type="text" autoComplete="given-name" value={S.nombre} onChange={(e) => set({ nombre: e.target.value })} /></label>
        <label className="qz-f">WhatsApp o email<input className="qz-input" type="text" autoComplete="tel" value={S.wa} onChange={(e) => set({ wa: e.target.value })} /></label>
        <label className="qz-check"><input type="checkbox" checked={S.perm} onChange={(e) => set({ perm: e.target.checked })} /> Que los demás vean mi nombre y mi bandera en «quién va»</label>
        <p className="qz-nota">Privacidad: [DATO]</p>
        {S.error && <p className="qz-err" role="alert">{S.error}</p>}
        <div className="qz-btns"><button type="button" className="qz-btn main" disabled={!S.nombre.trim() || S.wa.trim().length < 5 || S.enviando} onClick={() => enviar('gratis')}>Me apunto gratis</button></div>
      </>
    ),

    ok: () => (
      <>
        <img className="qz-ok-img" src={IL('cabra-hecho')} alt="" width="240" height="240" />
        <h2 className="qz-h">¡Hecho, {S.nombre}!</h2>
        <p>Código <b className="qz-code">{code}</b></p>
        {S.prueba && <p className="qz-aviso">Modo prueba: no se ha cobrado nada.</p>}
        <p>{S.mode === 'gratis' ? 'Te mandamos un recordatorio el mismo día.' : `${dayTxt} · ${horaTxt} en Plaza Larga. Trae calzado cómodo y agua; la e-bike y el casco los ponemos nosotros.`}</p>
        <div className="qz-btns"><button type="button" className="qz-btn" onClick={reiniciar}>Empezar otra vez</button></div>
      </>
    ),
  };

  // Ticket que se rellena paso a paso.
  const conTxt = S.como ? COMO.find((c) => c[0] === S.como)[3] + (S.como === 'hostel' ? ' · ' + S.hostel : '') + (S.como === 'pareja' ? ' · plan ' + S.pareja : '') + (['amigos', 'familia'].includes(S.como) ? ` · ${N} personas` : '') : '';
  const planTxt = S.mode === 'mia' ? (dayTxt ? `Mi ruta · ${dayTxt} ${S.hora}` : 'Mi ruta') : plan ? `${plan.nombre} · ${dayTxt} ${horaTxt}` : '';
  const filas = [['DESDE', 'Plaza Larga'], ['CON', conTxt], ['PLAN', planTxt], ['RUTA', S.paradas.length ? `${S.paradas.length} paradas` : ''], ['TARDE', f ? f.n : '']];
  if (['pasaporte', 'reserva', 'ok', 'apuntar'].includes(S.sc)) filas.push(['CÓDIGO', code]);

  const k = Math.max(0, PASOS.indexOf(S.sc === 'cuando' ? 'agenda' : S.sc === 'apuntar' ? 'pasaporte' : ['reserva', 'ok'].includes(S.sc) ? 'pasaporte' : S.sc));

  return (
    <div className={`qz${noche && ['revela', 'pasaporte', 'reserva', 'ok'].includes(S.sc) ? ' noche' : ''}`}>
      <div className="qz-fondo" aria-hidden="true" />
      <h1 className="qz-sr">Granada no se visita. Se vive con gente.</h1>
      <section className="qz-panel" ref={panel}>
        <div className="qz-prog">
          <button type="button" className="qz-atras" aria-label="Atrás" disabled={!pila.current.length} onClick={atras}>←</button>
          <div className="qz-camino" aria-hidden="true">
            <img src="/images/cabra-sello.webp" alt="" style={{ left: `${(k / (PASOS.length - 1)) * 100}%` }} />
          </div>
          <span className="qz-meta">PASAPORTE</span>
        </div>
        <div className="qz-pantalla" data-sc={S.sc} key={S.sc}>{pantallas[S.sc]()}</div>
        <dl className="qz-ticket" aria-label="Tu ticket">
          {filas.map(([t, v]) => <div key={t} className={v ? 'lleno' : ''}><dt>{t}</dt><dd>{v || '—'}</dd></div>)}
        </dl>
        <p className="qz-volver"><Link href="/">Volver a la portada</Link></p>
      </section>
    </div>
  );
}

function FichaPlan({ p, onPick }) {
  const paradas = p.ruta ? p.ruta.split('→').map((s) => s.trim()) : [];
  return (
    <div className="qz-ficha">
      <img className="qz-ficha-img" src={imgPlan(p)} alt="" />
      <p className="qz-meta2">{p.dl} · {p.hora} · {p.donde}</p>
      <h3>{p.nombre}</h3>
      <p>{p.que}</p>
      <p>{p.precio}<br />{p.para}{p.tipo === 'ebike' && <><br />E-bike y casco incluidos</>}</p>
      {paradas.length > 0 && <p className="qz-nota">Plaza Larga → {paradas.join(' → ')}. El grupo puede cambiarla.</p>}
      <p>Van {p.van}{p.quien.length > 0 && ` · ${p.quien.map((q) => `${bandera(q.p)} ${q.n}`).join(', ')}`}</p>
      <Opt b={p.tipo === 'ebike' ? 'Me apunto y voto la ruta' : 'Me apunto gratis'} onClick={onPick} />
    </div>
  );
}

function Revela({ n, onSaltar }) {
  const frases = ['Un momento…', `Juntando tus ${n} paradas`, 'Buscando tu nombre de cabra', 'Dibujando el mapa'];
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => Math.min(x + 1, frases.length - 1)), 750);
    return () => clearInterval(t);
  }, [frases.length]);
  return (
    <div className="qz-revela">
      <img className="qz-estampa" src={IL('cabra-sello')} alt="" width="300" height="300" />
      <p aria-live="polite">{frases[i]}</p>
      <button type="button" className="qz-btn ghost" onClick={onSaltar}>Saltar</button>
    </div>
  );
}
