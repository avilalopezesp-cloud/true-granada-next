'use client';
// IDEA GUARDADA (Sebastián, 2026-12-09): las historias tipo Instagram en abanico. No se usa en la portada;
// se rescatará para otra sección. Estilos: clases .pt-story / .pt-bars / .pt-backdrop en ../portada.css.

import { Fragment, useEffect, useRef, useState } from 'react';
import Link from '@/i18n/Link';

// Hero del plano (sección 1): apertura con billete + historias con vídeo real.
const HISTORIAS = [
  { v: '/video/historia-1.mp4', p: '/video/historia-1.jpg', alt: 'Ciclista de TRUE en un mirador sobre Granada' },
  { v: '/video/historia-2.mp4', p: '/video/historia-2.jpg', alt: 'Grupo de TRUE en e-bike por un sendero' },
  { v: '/video/historia-3.mp4', p: '/video/historia-3.jpg', alt: 'Dos ciclistas de TRUE parados en un puente' },
];
const TITULAR = 'Granada no se visita. Se vive con gente.';
const CHIPS = ['E-bike y casco incluidos', 'Guía local', 'Sales de Plaza Larga', 'Planes gratis cada semana'];

export default function HistoriasAbanico({ live, onVer }) {
  const raiz = useRef(null);
  const [intro, setIntro] = useState('espera'); // espera → go → open → fuera
  const [cur, setCur] = useState(0);
  const vids = useRef([]);
  const barras = useRef(null);
  const timer = useRef(0);

  // La apertura sale una vez por visita; con menos movimiento, nunca.
  useEffect(() => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visto = false;
    try { visto = sessionStorage.getItem('true-intro') === '1'; } catch {}
    if (rm || visto) { setIntro('fuera'); return; }
    try { sessionStorage.setItem('true-intro', '1'); } catch {}
    const a = requestAnimationFrame(() => setIntro('go'));
    const t = setTimeout(() => setIntro('open'), 1750);
    return () => { cancelAnimationFrame(a); clearTimeout(t); };
  }, []);
  useEffect(() => {
    if (intro !== 'open') return;
    const t = setTimeout(() => setIntro('fuera'), 1100);
    return () => clearTimeout(t);
  }, [intro]);
  useEffect(() => {
    if (intro === 'fuera' || intro === 'open') raiz.current?.closest('.pt')?.classList.add('ready');
  }, [intro]);

  // Historias: cada vídeo con su barra de progreso; al acabar pasa al siguiente.
  useEffect(() => {
    if (intro !== 'fuera' && intro !== 'open') return;
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const v = vids.current[cur];
    vids.current.forEach((x, i) => { if (x && i !== cur) x.pause(); });
    if (v) { v.currentTime = 0; v.play().catch(() => {}); }
    const dur = v && isFinite(v.duration) && v.duration ? v.duration : 4;
    raiz.current?.querySelectorAll('.pt-bars').forEach((bars) => {
      bars.querySelectorAll('b').forEach((b, i) => {
        b.style.transition = 'none';
        b.style.width = i < cur ? '100%' : '0%';
        if (i === cur) requestAnimationFrame(() => requestAnimationFrame(() => { b.style.transition = `width ${dur}s linear`; b.style.width = '100%'; }));
      });
    });
    clearTimeout(timer.current);
    if (!rm) timer.current = setTimeout(() => setCur((c) => (c + 1) % HISTORIAS.length), dur * 1000);
    return () => clearTimeout(timer.current);
  }, [cur, intro]);

  // Zoom suave del vídeo al bajar (GSAP + ScrollTrigger), sin él si se pide menos movimiento.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let limpiar = () => {};
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.fromTo('.pt-story', { '--z': 1.04 }, { '--z': 1.16, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.pt-copy', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'center center', end: 'bottom top', scrub: true } });
      }, raiz);
      limpiar = () => ctx.revert();
    })();
    return () => limpiar();
  }, []);

  const pos = (i) => (i - cur + HISTORIAS.length) % HISTORIAS.length;

  return (
    <>
      {intro !== 'fuera' && (
        <div className={`pt-intro ${intro === 'go' ? 'go' : ''} ${intro === 'open' ? 'go open' : ''}`} aria-hidden="true" onClick={() => setIntro('open')}>
          <div className="half top" /><div className="half bot" />
          <div className="perf" /><div className="ink" />
          <div className="seal"><img src="/images/cabra-sello.webp" alt="" width="145" height="194" /></div>
        </div>
      )}
      <header className="pt-hero" ref={raiz}>
        <div className="pt-backdrop" style={{ backgroundImage: `url(${HISTORIAS[cur].p})` }} />
        <div className="pt-stage">
          {HISTORIAS.map((h, i) => (
            <div key={h.v} className={`pt-story${i === cur ? ' on' : ''}`} data-p={pos(i)} onClick={() => setCur(i)}>
              <div className="pt-bars">{HISTORIAS.map((_, k) => <i key={k}><b /></i>)}</div>
              <video ref={(el) => { vids.current[i] = el; }} src={h.v} poster={h.p} muted playsInline preload={i === 0 ? 'auto' : 'metadata'} aria-label={h.alt} />
            </div>
          ))}
        </div>
        <div className="pt-shade" />
        <div className="pt-bars top">{HISTORIAS.map((_, k) => <i key={k}><b /></i>)}</div>
        <div className="pt-copy">
          <h1 aria-label={TITULAR}>
            {TITULAR.split(' ').map((w, i) => (
              <Fragment key={i}><span className="w" aria-hidden="true"><span style={{ '--i': i }}>{w}</span></span>{' '}</Fragment>
            ))}
          </h1>
          {live && <button type="button" className="pt-live" onClick={onVer} style={{ border: 0, cursor: 'pointer' }}><span className="pt-dot" />{live}</button>}
          <div className="pt-chips">{CHIPS.map((c, i) => <span key={c} style={{ '--i': i }}>{c}</span>)}</div>
          <div className="pt-btns">
            <button type="button" className="pt-btn main" onClick={onVer}>Ver esta semana</button>
            <Link className="pt-btn" href="/disena">Diseña tu ruta</Link>
          </div>
        </div>
      </header>
    </>
  );
}
