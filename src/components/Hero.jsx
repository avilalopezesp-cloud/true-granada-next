'use client';

import { useEffect, useRef } from 'react';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';

const COPY = {
  es: {
    kicker: 'Granada no se visita, se vive',
    title: <>Barranquismo, vía ferrata y <em className="font-light italic text-gold">e-bike</em> en Granada</>,
    subtitle: 'Grupos pequeños desde Plaza Larga, en el Albaicín. Sin experiencia previa, en español o inglés.',
    ctaPrimary: 'Haz el test (30 s)',
    ctaSecondary: 'Escríbenos por WhatsApp',
    waMessage: 'Hola TRUE 👋 Estoy mirando vuestras experiencias en Granada. ¿Me ayudáis a elegir?',
    scroll: 'scroll',
  },
  en: {
    kicker: "Granada isn't visited, it's lived",
    title: <>Canyoning, via ferrata &amp; <em className="font-light italic text-gold">e-bike</em> in Granada</>,
    subtitle: 'Small groups from Plaza Larga, in the Albaicín. No experience needed, in English or Spanish.',
    ctaPrimary: 'Take the 30-second test',
    ctaSecondary: 'Message us on WhatsApp',
    waMessage: "Hi TRUE 👋 I'm looking at your experiences in Granada. Can you help me choose?",
    scroll: 'scroll',
  },
};

export default function Hero() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const bgRef = useRef(null);
  const videoRef = useRef(null);

  // The video is ~2.5 MB, so it isn't preloaded: the poster shows first and
  // playback starts once the page has loaded (never with reduced motion or
  // data saver on).
  useEffect(() => {
    const video = videoRef.current;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const saveData = navigator.connection?.saveData;
    if (!video || reduceMotion || saveData) return;
    const start = () => {
      video.preload = 'auto';
      video.play().catch(() => {});
    };
    if (document.readyState === 'complete') start();
    else window.addEventListener('load', start, { once: true });
    return () => window.removeEventListener('load', start);
  }, []);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !bgRef.current) return;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < window.innerHeight) bgRef.current.style.transform = `translateY(${y * 0.15}px)`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative flex min-h-screen items-end overflow-hidden px-7 pb-20 pt-24">
      <div className="absolute inset-x-0 top-0 z-[5] h-1 bg-[linear-gradient(to_right,var(--color-gold)_0%,var(--color-gold)_33%,var(--color-sage)_33%,var(--color-sage)_66%,var(--color-ink)_66%,var(--color-ink)_100%)]" />

      <div ref={bgRef} className="absolute inset-0 z-0 overflow-hidden bg-ink">
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster="/images/hero-poster.jpg"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(30,26,20,.18)_0%,rgba(30,26,20,.72)_70%,rgba(30,26,20,.92)_100%)]" />
      </div>

      <div className="relative z-[2] max-w-[720px]">
        <p className="fade-up mb-[22px] flex items-center gap-3.5 text-[15px] font-bold uppercase tracking-[.2em] text-gold [animation-delay:.1s] before:h-0.5 before:w-[34px] before:bg-gold before:content-['']">
          {c.kicker}
        </p>
        <h1 className="fade-up mb-5 font-serif text-[clamp(2.6rem,6vw,4.8rem)] font-bold leading-[1.02] tracking-[-.02em] text-white [animation-delay:.25s]">
          {c.title}
        </h1>
        <p className="fade-up mb-9 max-w-[480px] text-[17px] font-normal leading-[1.7] text-white/80 [animation-delay:.5s]">
          {c.subtitle}
        </p>
        <div className="fade-up flex flex-wrap gap-3.5 [animation-delay:.7s]">
          <a
            href="#adventure"
            className="inline-flex items-center gap-2.5 rounded bg-gold px-7 py-[15px] text-sm font-bold tracking-[.02em] text-ink transition-all hover:-translate-y-0.5 hover:bg-gold2 hover:text-white"
          >
            {c.ctaPrimary}
          </a>
          <a
            href={whatsappLink(c.waMessage)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded bg-wa px-[26px] py-[15px] text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <WhatsAppIcon size={16} />
            {c.ctaSecondary}
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-[2] flex -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] uppercase tracking-[.16em] text-white/40">
        <div className="h-9 w-px animate-[scrollPulse_2s_ease_infinite] bg-[linear-gradient(to_bottom,rgba(255,255,255,.4),transparent)]" />
        {c.scroll}
      </div>
    </section>
  );
}
