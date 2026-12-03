'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/i18n/LanguageContext';
import { OPCIONES_CON, disenaHref } from '@/lib/disena';

const COPY = {
  es: {
    titulo: <>Granada en <span className="whitespace-nowrap">e-bike,</span> <br className="max-md:hidden" />con gente de todo el mundo.</>,
    texto: 'Salimos de Plaza Larga con un guía del Albaicín. Tú eliges las paradas; el grupo decide dónde acaba la tarde.',
    pregunta: '¿Con quién vienes?',
    pie: 'Elige una y seguimos por WhatsApp, con el mensaje ya escrito.',
    cabra: 'La Cabra de TRUE',
    datos: [
      { b: 'Desde 45 €', s: 'por persona, e-bike y casco incluidos' },
      { b: '2 h 30', s: 'con paradas' },
      { b: 'Plaza Larga', s: 'Albaicín, grupos de hasta 6' },
    ],
  },
  en: {
    titulo: <>Granada by <span className="whitespace-nowrap">e-bike,</span> <br className="max-md:hidden" />with people from all over the world.</>,
    texto: 'We leave from Plaza Larga with a guide from the Albaicín. You pick the stops; the group decides how the evening ends.',
    pregunta: 'Who are you coming with?',
    pie: 'Pick one and we carry on over WhatsApp, with the message already written.',
    cabra: 'The TRUE goat',
    datos: [
      { b: 'From €45', s: 'per person, e-bike and helmet included' },
      { b: '2 h 30', s: 'with stops' },
      { b: 'Plaza Larga', s: 'Albaicín, groups of up to 6' },
    ],
  },
};

export default function Portada() {
  const { lang } = useLanguage();
  const c = COPY[lang];

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-[110px] max-md:pt-[96px]">
      <div className="absolute inset-0" aria-hidden="true">
        <Image src="/video/portada-poster.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
        <VideoDiferido />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.55)_0,rgba(0,0,0,0)_22%,rgba(0,0,0,0)_36%,rgba(0,0,0,.86)_86%,#000_100%)]" />
      </div>

      <div className="relative px-[clamp(20px,4.4vw,64px)] pb-8">
        <h1 className="t-titulo text-[clamp(44px,5.6vw,92px)] text-white">{c.titulo}</h1>
        <p className="entra entra-1 mt-5 max-w-[33em] text-[clamp(18px,1.55vw,23px)] leading-[1.5] text-hueso">{c.texto}</p>

        <div className="entra entra-2 mt-7 max-md:mt-5">
          <p id="con-quien" className="flex items-center gap-3 text-[clamp(21px,1.8vw,26px)] italic text-white">
            <span className="cabra-asoma h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-2 border-beige bg-negro max-md:h-11 max-md:w-11">
              <Image src="/images/true-goat-160.png" alt={c.cabra} width={104} height={104} sizes="52px" className="h-full w-full object-cover" />
            </span>
            {c.pregunta}
          </p>
          <ul aria-labelledby="con-quien" className="mt-3.5 flex flex-wrap gap-2.5 max-md:gap-2">
            {OPCIONES_CON.map((o) => (
              <li key={o.key}>
                <a
                  href={disenaHref(o.key, lang)}
                  target="_blank"
                  rel="noreferrer"
                  className={`boton border px-5 py-3 text-[17px] hover:border-naranja hover:bg-naranja hover:text-black max-md:px-4 max-md:py-[11px] max-md:text-[16px] ${
                    o.key === 'hostel' ? 'border-beige bg-beige text-black' : 'vidrio border-white/45 text-white'
                  }`}
                >
                  {o[lang]}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-3.5 text-[16px] text-humo">{c.pie}</p>
        </div>
      </div>

      <dl className="entra entra-3 relative mx-[clamp(20px,4.4vw,64px)] grid grid-cols-3 border-t border-white/30 pb-6 pt-4 max-md:grid-cols-2 max-md:gap-x-4 max-md:gap-y-3">
        {c.datos.map((d, i) => (
          <div key={d.b} className={i === 2 ? 'max-md:col-span-2' : ''}>
            <dt className="font-titulo text-[22px] tracking-[-.01em] text-white max-md:text-[19px]">{d.b}</dt>
            <dd className="text-[16px] text-humo">{d.s}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// El vídeo empieza a bajar cuando la página ya ha cargado, para que no le
// quite ancho de banda al titular y la foto. Con «reducir movimiento» no se carga.
function VideoDiferido() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const v = ref.current;
    const arrancar = () => {
      if (!v || v.src) return;
      v.src = '/video/portada-1280.mp4';
      v.play().catch(() => {});
    };
    if (document.readyState === 'complete') setTimeout(arrancar, 300);
    else window.addEventListener('load', () => setTimeout(arrancar, 300), { once: true });
  }, []);
  return (
    <video
      ref={ref}
      className="video-portada absolute inset-0 h-full w-full object-cover"
      muted
      loop
      playsInline
      preload="none"
      poster="/video/portada-poster.jpg"
    />
  );
}
