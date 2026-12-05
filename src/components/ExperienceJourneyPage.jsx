'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useLanguage } from '@/i18n/LanguageContext';
import { precio as fmt } from '@/lib/precio';
import CabraCamino from '@/components/CabraCamino';

const UI = {
  es: {
    reservar: 'Reservar por WhatsApp',
    verRecorrido: 'Ver el recorrido',
    desde: 'Desde',
    porPersona: 'por persona',
    duracion: 'Duración',
    grupo: 'Grupo',
    nivel: 'Nivel',
    parada: 'Parada',
    preciosGrupo: 'Precio por persona según el grupo',
    incluye: 'Qué incluye',
  },
  en: {
    reservar: 'Book on WhatsApp',
    verRecorrido: 'See the route',
    desde: 'From',
    porPersona: 'per person',
    duracion: 'Duration',
    grupo: 'Group',
    nivel: 'Level',
    parada: 'Stop',
    preciosGrupo: 'Price per person by group size',
    incluye: "What's included",
  },
};

// Precios de la e-bike por tamaño de grupo [H: operador 2026-11-16].
const PRECIOS_GRUPO = {
  ebike: [
    { es: '3 personas', en: '3 people', precio: 55 },
    { es: '4 o 5 personas', en: '4 or 5 people', precio: 50 },
    { es: '6 personas', en: '6 people', precio: 45 },
  ],
};

// Plantilla de ficha de experiencia (sistema 2027, M-016).
export default function ExperienceJourneyPage({ exp, headline, stopsTitle, closingTitle, closingText }) {
  const { lang } = useLanguage();
  const ui = UI[lang];
  const waHref = `https://wa.me/34689507099?text=${encodeURIComponent(exp.wa)}`;
  const precios = PRECIOS_GRUPO[exp.key];
  const M = 'px-[clamp(20px,4.4vw,64px)]';

  return (
    <div className="pagina-negra">
      <Nav transparente />

      <main>
        <section className="relative flex min-h-[92svh] flex-col justify-end overflow-hidden pt-28">
          <Image src={exp.cover} alt={exp.name} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5)_0,rgba(0,0,0,0)_25%,rgba(0,0,0,.2)_45%,rgba(0,0,0,.88)_88%,#000_100%)]" />
          <div className={`relative pb-8 ${M}`}>
            <p className="font-titulo text-[18px] text-beige">{exp.name}</p>
            <h1 className="t-titulo mt-2 max-w-[14em] text-[clamp(44px,6vw,100px)] text-white">{headline}</h1>
            <p className="mt-5 max-w-[30em] text-[clamp(18px,1.5vw,22px)] leading-[1.5] text-hueso">{exp.tagline}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href={waHref} target="_blank" rel="noreferrer" className="boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">
                {ui.reservar}
              </a>
              <a href="#recorrido" className="font-titulo text-[17px] text-white underline underline-offset-[6px]">{ui.verRecorrido}</a>
            </div>
          </div>
          <dl className={`relative mx-[clamp(20px,4.4vw,64px)] grid grid-cols-4 gap-4 border-t border-white/30 pb-6 pt-4 max-md:grid-cols-2`}>
            <Dato t={ui.desde} v={fmt(exp.price, lang)} s={ui.porPersona} />
            <Dato t={ui.duracion} v={exp.dur} />
            <Dato t={ui.grupo} v={exp.group} />
            <Dato t={ui.nivel} v={exp.level} />
          </dl>
        </section>

        <div className="claro">
        <section className={`${M} grid gap-[clamp(30px,6vw,110px)] py-[clamp(72px,10vw,150px)] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}>
          <div>
            <p className="text-[clamp(22px,2.1vw,30px)] leading-[1.45] text-white">{exp.desc}</p>
            <p className="mt-6 max-w-[34em] text-[19px] italic leading-[1.55] text-hueso">{exp.why}</p>
          </div>
          <div>
            {precios && (
              <div className="mb-10">
                <h2 className="font-titulo text-[18px] text-beige">{ui.preciosGrupo}</h2>
                <dl className="mt-3 border-t border-raya">
                  {precios.map((p) => (
                    <div key={p.es} className="flex items-baseline justify-between border-b border-raya py-3.5">
                      <dt className="text-[18px] text-hueso">{p[lang]}</dt>
                      <dd className="font-titulo text-[22px] text-white">{fmt(p.precio, lang)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            <h2 className="font-titulo text-[18px] text-beige">{ui.incluye}</h2>
            <ul className="mt-3 border-t border-raya">
              {exp.includes.map((i) => (
                <li key={i} className="border-b border-raya py-3 text-[17px] leading-[1.45] text-hueso">{i}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="recorrido" className={`${M} pb-[clamp(72px,10vw,150px)]`}>
          <h2 className="reveal t-titulo text-[clamp(36px,5vw,78px)] text-white">{stopsTitle}</h2>
          <CabraCamino className="mt-6" />
          <ol className="mt-[clamp(36px,5vw,72px)] flex flex-col gap-[clamp(56px,8vw,120px)]">
            {exp.journey.stops.map((stop, i) => (
              <li key={stop.n} className="reveal grid items-center gap-[clamp(20px,4vw,72px)] md:grid-cols-2">
                <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                  <Media stop={stop} name={exp.name} />
                </div>
                <div>
                  <p className="font-titulo text-[16px] text-naranja">{ui.parada} {stop.n}</p>
                  <h3 className="mt-1 font-titulo text-[clamp(26px,2.6vw,38px)] leading-[1.08] tracking-[-.02em] text-white">{stop.title}</h3>
                  <p className="mt-3 max-w-[30em] text-[18px] leading-[1.6] text-humo">{stop.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
        </div>

        <section className={`${M} py-[clamp(72px,10vw,140px)]`}>
          <h2 className="reveal t-titulo max-w-[12em] text-[clamp(40px,5.4vw,84px)] text-white">{closingTitle}</h2>
          <p className="mt-5 max-w-[30em] text-[19px] leading-[1.55] text-hueso">{closingText}</p>
          <a href={waHref} target="_blank" rel="noreferrer" className="mt-7 boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">
            {ui.reservar}
          </a>
        </section>
      </main>

      <Footer />
    </div>
  );
}

function Dato({ t, v, s }) {
  return (
    <div>
      <dt className="text-[15px] text-humo">{t}</dt>
      <dd className="font-titulo text-[21px] leading-[1.15] text-white max-md:text-[18px]">
        {v}
        {s && <span className="ml-1.5 font-serif text-[15px] text-humo">{s}</span>}
      </dd>
    </div>
  );
}

function Media({ stop, name }) {
  if (stop.media.type === 'video') {
    return <VideoAlVerlo src={stop.media.src} poster={stop.media.poster} />;
  }
  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-md">
      <Image src={stop.media.src} alt={`${name}: ${stop.title}`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
    </div>
  );
}

// El vídeo solo se descarga cuando está a punto de entrar en pantalla.
function VideoAlVerlo({ src, poster }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        v.src = src;
        v.play().catch(() => {});
        io.disconnect();
      }
    }, { rootMargin: '300px' });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return <video ref={ref} muted loop playsInline preload="none" poster={poster} className="aspect-[4/5] w-full rounded-md object-cover" />;
}
