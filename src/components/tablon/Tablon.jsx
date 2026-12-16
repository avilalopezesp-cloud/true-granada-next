'use client';

import { useEffect, useRef, useState } from 'react';
import Link from '@/i18n/Link';
import { whatsappLink } from '@/lib/whatsapp';
import { bandera, precioPersona } from '@/lib/semana';

// Sección 2 del plano: «Esta semana en TRUE». Ficha → «Me apunto» → confirmación.
const WD = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
export const etiquetaDia = (d, i) => (i === 0 ? 'Hoy' : i === 1 ? 'Mañana' : `${WD[d.dow]} ${Number(d.fecha.slice(8))}`);

// Foto real por plan; donde aún no hay foto real, la ilustración de la Cabra de ese plan
// (las ilustraciones de la Cabra están permitidas desde el 9 dic). Cambiar a foto real en cuanto la haya.
const FOTO = {
  'golden-hour': { src: '/images/ebike-real-1.jpg' },
  'ride-lento': { src: '/images/ebike-real-3.jpg' },
  'mesa-larga': { src: '/images/cabra/plan-mesa-larga.webp', ilus: true },
  intercambio: { src: '/images/cabra/plan-intercambio.webp', ilus: true },
  'noche-true': { src: '/images/cabra/plan-noche-true.webp', ilus: true },
};

// «Van 0» echa para atrás: sin apuntados se invita a ser el primero.
const vanTxt = (t) => (t.van > 0 ? `Van ${t.van}${t.quien.length ? ' · ' + t.quien.map((q) => bandera(q.p)).filter(Boolean).join(' ') : ''}` : 'Sé el primero');

function Billete({ t, k, on, onClick }) {
  const foto = FOTO[t.plan];
  return (
    <button type="button" className={`pt-tk${on ? ' on' : ''}${foto ? ' con-foto' : ''}`} style={{ '--i': k, '--r': `${((k * 37) % 9) - 4}deg` }} aria-pressed={on} onClick={onClick}>
      {foto && <span className={`pt-tk-foto${foto.ilus ? ' ilus' : ''}`} style={{ backgroundImage: `url(${foto.src})` }} aria-hidden="true" />}
      <span className="h">{t.hora}</span>
      <span className="b">
        <span className="n">{t.nombre}{t.nuevo && <i style={{ fontWeight: 500 }}> · Nuevo</i>}</span>
        <span className="m">{vanTxt(t)}</span>
        <span className="p">{t.precio_corto}</span>
        <span className="ver" aria-hidden="true">Ver plan →</span>
      </span>
      <span className="pt-sello"><img src="/images/cabra-sello.webp" alt="" width="40" height="54" /></span>
    </button>
  );
}

export default function Tablon({ dias, recargar, lenis }) {
  const [elegido, setDi] = useState(null);
  // En móvil se abre por el primer día que tiene plan, no por un «Hoy» vacío.
  const di = elegido ?? Math.max(0, dias?.findIndex((d) => d.planes.length > 0) ?? 0);
  const [sel, setSel] = useState(null); // { t, i (día) }
  const [visto, setVisto] = useState(false);
  const tablero = useRef(null);

  useEffect(() => {
    const el = tablero.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisto(true); io.disconnect(); } }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  let k = 0;

  return (
    <section className="pt-week" id="tablon">
      <h2>Esta semana en TRUE</h2>
      <p className="intro">Toca un plan para ver qué se hace y quién va. Apuntarte son dos toques.</p>
      {/* Agenda de ejemplo: el aviso [DATO] ya no se enseña al público (auditoría 16 dic). Sigue en docs/true/sugerencias-de-texto.md. */}

      {dias?.length > 0 && (
        <div className="pt-days" role="tablist" aria-label="Días">
          {dias.map((d, i) => (
            <button key={d.fecha} type="button" className="pt-day" role="tab" aria-selected={i === di} onClick={() => setDi(i)}>
              <span>{etiquetaDia(d, i)}</span>
              <span className="pips">{d.planes.map((p) => <i key={p.id} />)}</span>
            </button>
          ))}
        </div>
      )}

      <div ref={tablero} className={`pt-board${visto ? ' seen' : ''}`}>
        {!dias ? <p className="pt-empty">…</p> : !dias.length ? <p className="pt-empty">La agenda de esta semana sale muy pronto. Mientras, diseña la tuya.</p> : (
          <>
            <div className="pt-list pt-movil">
              {dias[di].planes.length ? dias[di].planes.map((t, n) => (
                <Billete key={t.id + di} t={t} k={n} on={sel?.t.id === t.id} onClick={() => setSel({ t, i: di })} />
              )) : <span className="pt-empty">Sin plan fijo</span>}
            </div>
            <div className="pt-grid7 pt-escritorio">
              {dias.map((d, i) => (
                <div key={d.fecha} className="pt-col">
                  <h3>{etiquetaDia(d, i)}</h3>
                  {d.planes.length ? d.planes.map((t) => (
                    <Billete key={t.id} t={t} k={k++} on={sel?.t.id === t.id} onClick={() => setSel({ t, i })} />
                  )) : <span className="pt-empty">Sin plan fijo</span>}
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      <div className="pt-diy">
        <img src="/images/cabra-sello.webp" alt="" aria-hidden="true" width="64" height="86" />
        <div>
          <h3>¿Ninguno te cuadra? Diseña el tuyo</h3>
          <p>Eliges día, paradas y final. Si vas solo o estás en un hostel, tu ruta se publica aquí como salida compartida y otros se pueden unir. Se confirma con 2 personas.</p>
        </div>
        <Link className="pt-btn" href="/disena">Diseña el tuyo</Link>
      </div>

      {sel && <Ficha t={sel.t} dl={etiquetaDia(dias[sel.i], sel.i)} lenis={lenis} onCerrar={() => setSel(null)} onHecho={recargar} />}
    </section>
  );
}

function Ficha({ t, dl, lenis, onCerrar, onHecho }) {
  const ebike = t.tipo === 'ebike';
  const [paso, setPaso] = useState('ficha');
  const [n, setN] = useState(1);
  const [nombre, setNombre] = useState('');
  const [contacto, setContacto] = useState('');
  const [permiso, setPermiso] = useState(false);
  const [acepto, setAcepto] = useState(false);
  const [codigo, setCodigo] = useState('');
  const [prueba, setPrueba] = useState(false);
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const caja = useRef(null);
  const cerrar = useRef(onCerrar);
  cerrar.current = onCerrar;

  // Mientras la ficha está abierta, la página de detrás no se mueve. Esc cierra.
  useEffect(() => {
    lenis?.current?.stop();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    caja.current?.focus();
    const esc = (e) => e.key === 'Escape' && cerrar.current();
    addEventListener('keydown', esc);
    return () => { lenis?.current?.start(); document.body.style.overflow = prev; removeEventListener('keydown', esc); };
  }, [lenis]);

  const hostel = () => { try { return new URLSearchParams(location.search).get('hostel')?.toUpperCase() || localStorage.getItem('true-hostel') || ''; } catch { return ''; } };

  async function enviar(modo) {
    setError(''); setEnviando(true);
    try {
      const r = await fetch('/api/apuntes', {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, keepalive: true,
        body: JSON.stringify({ plan: t.plan, fecha: t.fecha, modo, personas: n, nombre, contacto, permiso, acepto, hostel: hostel() }),
      });
      const d = await r.json().catch(() => ({}));
      if (modo === 'whatsapp') return;
      if (!d.ok) {
        setError(d.error === 'completo' ? 'No quedan plazas para tantas personas.' : d.error === 'espera' ? 'Demasiados intentos. Prueba en un minuto.' : 'No se ha podido guardar. Prueba otra vez o escríbenos por WhatsApp.');
        return;
      }
      setCodigo(d.codigo); setPrueba(modo === 'senal'); setPaso('ok'); onHecho?.();
    } finally { setEnviando(false); }
  }

  function porWhatsApp() {
    const total = precioPersona(n) * n;
    const msg = `Hola TRUE 🐐 ${nombre ? `Soy ${nombre}. ` : ''}${dl} ${t.hora} · ${n} ${n > 1 ? 'personas' : 'persona'} · ${t.nombre} desde Plaza Larga · compartida · Total aprox. ${total} €`;
    window.open(whatsappLink(msg), '_blank', 'noopener');
    enviar('whatsapp');
  }

  const foto = FOTO[t.plan] || {};
  const paradas = t.ruta ? t.ruta.split('→').map((s) => s.trim()) : [];

  return (
    <div className="pt-veil" onClick={(e) => e.target === e.currentTarget && onCerrar()}>
      <div className="pt-sheet" role="dialog" aria-modal="true" aria-label={t.nombre} tabIndex={-1} ref={caja} data-lenis-prevent>
        {paso === 'ficha' && (
          <>
            <p className="meta">{dl} · {t.hora} · {t.donde}</p>
            <h3>{t.nombre}{t.nuevo ? ' · Nuevo' : ''}</h3>
            {foto.src && <div className={`foto${foto.ilus ? ' ilus' : ''}`} style={{ backgroundImage: `url(${foto.src})` }} role="img" aria-label={t.nombre} />}
            <p>{t.que}</p>
            {paradas.length > 0 && (
              <>
                <ul className="ruta"><li>Plaza Larga</li>{paradas.map((s) => <li key={s}>{s}</li>)}</ul>
                <p className="small">Ruta propuesta. El grupo puede cambiarla.</p>
              </>
            )}
            <dl>
              <dt>Precio:</dt><dd>{t.precio}</dd>
              <dt>Para quién:</dt><dd>{t.para}</dd>
            </dl>
            {ebike && <p>E-bike y casco incluidos</p>}
            <p><b>Quién va:</b> {t.van > 0 ? `Van ${t.van}` : 'Aún nadie. Sé el primero.'}</p>
            {t.quien.length > 0 && <div className="gente">{t.quien.map((q, i) => <span key={i}>{bandera(q.p)} {q.n}</span>)}</div>}
            <div className="pt-btns">
              <button type="button" className="pt-btn main" onClick={() => setPaso('form')}>Me apunto</button>
              <button type="button" className="pt-btn dark" onClick={onCerrar}>Cerrar</button>
            </div>
          </>
        )}

        {paso === 'form' && !ebike && (
          <>
            <p>¡Genial! {t.nombre}, {dl.toLowerCase()} a las {t.hora}. Solo necesito esto:</p>
            <label className="pt-f">Tu nombre<input type="text" autoComplete="given-name" value={nombre} onChange={(e) => setNombre(e.target.value)} /></label>
            <label className="pt-f">WhatsApp o email<input type="text" autoComplete="tel" value={contacto} onChange={(e) => setContacto(e.target.value)} /></label>
            <label className="pt-check"><input type="checkbox" checked={permiso} onChange={(e) => setPermiso(e.target.checked)} /> Que los demás vean mi nombre y mi bandera en «quién va»</label>
            <p className="small">Privacidad: [DATO]</p>
            {error && <p className="pt-err" role="alert">{error}</p>}
            <div className="pt-btns">
              <button type="button" className="pt-btn main" disabled={!nombre.trim() || contacto.trim().length < 5 || enviando} onClick={() => enviar('gratis')}>Me apunto gratis</button>
              <button type="button" className="pt-btn dark" onClick={() => setPaso('ficha')}>Volver</button>
            </div>
          </>
        )}

        {paso === 'form' && ebike && (
          <>
            <p>{t.nombre} · {dl} · {t.hora}</p>
            <div className="pt-cnt">¿Cuántos venís?
              <button type="button" aria-label="Menos" onClick={() => setN(Math.max(1, n - 1))}>−</button>
              <b>{n}</b>
              <button type="button" aria-label="Más" onClick={() => setN(Math.min(12, n + 1))}>+</button>
            </div>
            <p className="small">Precio: {precioPersona(n)} € por persona con {n} (baja si se une más gente a la salida).</p>
            <label className="pt-f">Tu nombre<input type="text" autoComplete="given-name" value={nombre} onChange={(e) => setNombre(e.target.value)} /></label>
            <label className="pt-f">WhatsApp<input type="tel" autoComplete="tel" value={contacto} onChange={(e) => setContacto(e.target.value)} /></label>
            <label className="pt-check"><input type="checkbox" checked={acepto} onChange={(e) => setAcepto(e.target.checked)} /> Acepto las condiciones: la señal se devuelve si no se llega al mínimo o si cancelo con 24 h.</label>
            <p className="small">Privacidad: [DATO]</p>
            {error && <p className="pt-err" role="alert">{error}</p>}
            <div className="pt-btns">
              <button type="button" className="pt-btn main" disabled={!nombre.trim() || contacto.trim().length < 5 || !acepto || enviando} onClick={() => enviar('senal')}>Pagar señal de 5 € por persona ({5 * n} €)</button>
              <button type="button" className="pt-btn dark" onClick={porWhatsApp}>Reservar por WhatsApp</button>
              <button type="button" className="pt-btn dark" onClick={() => setPaso('ficha')}>Volver</button>
            </div>
          </>
        )}

        {paso === 'ok' && (
          <>
            <h3>¡Hecho, {nombre}!</h3>
            <p>Tu código: <span className="pt-code">{codigo}</span></p>
            {prueba && <p className="pt-aviso">Modo prueba: no se ha cobrado nada.</p>}
            <p>{ebike ? `${dl} · ${t.hora} en Plaza Larga. Trae calzado cómodo y agua; la e-bike y el casco los ponemos nosotros.` : 'Te mandamos un recordatorio el mismo día.'}</p>
            <div className="pt-btns">
              <button type="button" className="pt-btn dark" onClick={onCerrar}>Cerrar</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
