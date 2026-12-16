'use client';

import { Fragment, useEffect, useRef, useState } from 'react';
import Link from '@/i18n/Link';

// Hero del plano (sección 1): apertura con billete + el vídeo de betrue.es de fondo.
// Las historias en abanico se guardaron como idea en ./ideas/HistoriasAbanico.jsx.
const TITULAR = 'Granada no se visita. Se vive con gente.';
// Las 4 etiquetas de antes se quitan (auditoría 16 dic): lo esencial va en una sola línea bajo el titular.
const BAJADA = 'Salidas en e-bike desde Plaza Larga, con guía local y gente de todo el mundo.';

export default function Hero({ live, onVer }) {
  const raiz = useRef(null);
  const [intro, setIntro] = useState('espera'); // espera → go → open → fuera
  const video = useRef(null);

  // La apertura sale una vez por visita; con menos movimiento, nunca.
  useEffect(() => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visto = false;
    try { visto = sessionStorage.getItem('true-intro') === '1'; } catch {}
    if (rm || visto) { setIntro('fuera'); return; }
    try { sessionStorage.setItem('true-intro', '1'); } catch {}
    const a = requestAnimationFrame(() => setIntro('go'));
    const t = setTimeout(() => setIntro('open'), 1750);
    // Red de seguridad: pase lo que pase (pestaña en segundo plano, animación parada), la apertura se quita sola.
    const f = setTimeout(() => setIntro('fuera'), 4200);
    return () => { cancelAnimationFrame(a); clearTimeout(t); clearTimeout(f); };
  }, []);
  useEffect(() => {
    if (intro !== 'open') return;
    const t = setTimeout(() => setIntro('fuera'), 1100);
    return () => clearTimeout(t);
  }, [intro]);
  useEffect(() => {
    if (intro === 'fuera' || intro === 'open') raiz.current?.closest('.pt')?.classList.add('ready');
  }, [intro]);

  // El vídeo arranca cuando se abre el billete.
  useEffect(() => {
    if (intro === 'fuera' || intro === 'open') video.current?.play().catch(() => {});
  }, [intro]);

  // Zoom suave del vídeo al bajar (GSAP + ScrollTrigger), sin él si se pide menos movimiento.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let limpiar = () => {};
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      gsap.registerPlugin(ScrollTrigger);
      const ctx = gsap.context(() => {
        gsap.fromTo('.pt-fondo video', { '--z': 1.04 }, { '--z': 1.16, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.pt-copy', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: raiz.current, start: 'center center', end: 'bottom top', scrub: true } });
      }, raiz);
      limpiar = () => ctx.revert();
    })();
    return () => limpiar();
  }, []);

  return (
    <>
      {intro !== 'fuera' && (
        <div className={`pt-intro ${intro === 'go' ? 'go' : ''} ${intro === 'open' ? 'go open' : ''}`} aria-hidden="true" onClick={() => setIntro('open')}>
          <div className="half top" /><div className="half bot" />
          <div className="perf" /><div className="ink" />
          <div className="seal"><img src="/images/cabra-sello.webp" alt="" width="145" height="194" /></div>
        </div>
      )}
      <header className="pt-hero fondo" ref={raiz}>
        <div className="pt-fondo">
          <video ref={video} src="/video/portada-1280.mp4" poster="/video/portada-poster.jpg" muted loop playsInline preload="auto" aria-hidden="true" />
        </div>
        <div className="pt-shade" />
        <div className="pt-copy">
          <h1 aria-label={TITULAR}>
            {TITULAR.split(' ').map((w, i) => (
              <Fragment key={i}><span className="w" aria-hidden="true"><span style={{ '--i': i }}>{w}</span></span>{' '}</Fragment>
            ))}
          </h1>
          {live && <button type="button" className="pt-live" onClick={onVer} style={{ border: 0, cursor: 'pointer' }}><span className="pt-dot" />{live}</button>}
          <p className="pt-bajada">{BAJADA}</p>
          <div className="pt-btns">
            <button type="button" className="pt-btn main" onClick={onVer}>Ver esta semana</button>
            <Link className="pt-btn" href="/disena">Diseña tu ruta</Link>
          </div>
        </div>
      </header>
    </>
  );
}
