'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Hero from './Hero';
import Tablon, { etiquetaDia } from './Tablon';
import './portada.css';

// Portada nueva (plano, secciones 1 y 2). Lee el tablón de /api/semana.
export default function PortadaTRUE() {
  const [dias, setDias] = useState(null);
  const lenis = useRef(null);

  const recargar = useCallback(() => {
    fetch('/api/semana', { cache: 'no-store' }).then((r) => r.json()).then((d) => setDias(d.dias)).catch(() => setDias([]));
  }, []);
  useEffect(() => { recargar(); }, [recargar]);

  // Si llega por el QR de un hostel (?hostel=ORI), se recuerda para el código de la reserva.
  useEffect(() => {
    try { const h = new URLSearchParams(location.search).get('hostel'); if (h && /^[A-Za-z]{3,4}$/.test(h)) localStorage.setItem('true-hostel', h.toUpperCase()); } catch {}
  }, []);

  // Scroll suave (Lenis) atado a GSAP ScrollTrigger. Nada si se pide menos movimiento.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let parar = () => {};
    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([import('lenis'), import('gsap'), import('gsap/ScrollTrigger')]);
      gsap.registerPlugin(ScrollTrigger);
      const l = new Lenis({ lerp: 0.1 });
      lenis.current = l;
      l.on('scroll', ScrollTrigger.update);
      const tick = (t) => l.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      parar = () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
    })();
    return () => parar();
  }, []);

  const verSemana = () => {
    const el = document.getElementById('tablon');
    if (lenis.current) lenis.current.scrollTo(el, { offset: -60 });
    else el?.scrollIntoView({ behavior: 'smooth' });
  };

  // Línea en directo: el próximo plan del tablón, con los que van de verdad.
  let live = '';
  if (dias) {
    for (let i = 0; i < dias.length && !live; i++) {
      const p = dias[i].planes[0];
      if (p) live = `${etiquetaDia(dias[i], i)} ${p.hora} · ${p.nombre}${p.van > 0 ? ` · van ${p.van}` : ''}`;
    }
  }

  return (
    <div className="pt">
      <Hero live={live} onVer={verSemana} />
      <Tablon dias={dias} recargar={recargar} lenis={lenis} />
    </div>
  );
}
