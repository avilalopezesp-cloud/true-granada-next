'use client';

import Image from 'next/image';
import Link from '@/i18n/Link';
import { getExperiences } from '@/data/experiences';
import { useLanguage } from '@/i18n/LanguageContext';
import { precio } from '@/lib/precio';

const ORDEN = ['ebike', 'barranquismo', 'ferrata'];

// Datos cortos de cada experiencia para la lista (duración y nivel).
const DETALLE = {
  ebike: { es: '2 h 30 desde Plaza Larga, nivel fácil', en: '2 h 30 from Plaza Larga, easy level' },
  barranquismo: { es: '4–5 h en Río Verde, para principiantes', en: '4–5 h in Río Verde, beginners welcome' },
  ferrata: { es: '3–4 h, sin experiencia previa', en: '3–4 h, no experience needed' },
};

const NOMBRE = {
  ebike: { es: 'E-bike por el Albaicín', en: 'E-bike through the Albaicín' },
  barranquismo: { es: 'Barranquismo', en: 'Canyoning' },
  ferrata: { es: 'Vía ferrata', en: 'Via ferrata' },
};

const COPY = {
  es: { titulo: 'Lo que hacemos', desde: 'desde', nota: 'Precios por persona. La e-bike baja de precio cuanto más grande es el grupo.' },
  en: { titulo: 'What we do', desde: 'from', nota: 'Prices per person. The e-bike gets cheaper the bigger the group.' },
};

// `fotos`: versión con imagen grande (página /experiencias).
export default function ExperienciasLista({ fotos = false, titulo = true, comoH1 = false }) {
  const { lang } = useLanguage();
  const exps = getExperiences(lang);
  const c = COPY[lang];
  const Titulo = comoH1 ? 'h1' : 'h2';

  return (
    <section id="experiencias" className="px-[clamp(20px,4.4vw,64px)] py-[clamp(72px,10vw,150px)]">
      {titulo && (
        <Titulo className={'reveal ' + (comoH1 ? 't-titulo text-[clamp(44px,6vw,96px)] text-white' : 'font-titulo text-[clamp(22px,2vw,28px)] tracking-[-.01em] text-beige')}>
          {comoH1 ? (lang === 'es' ? 'Tres maneras de vivir Granada' : 'Three ways to live Granada') : c.titulo}
        </Titulo>
      )}

      {fotos ? (
        <ul className="reveal-group mt-[clamp(30px,4vw,56px)] grid gap-x-[clamp(14px,2vw,28px)] gap-y-14 md:grid-cols-[7fr_4fr_4fr] md:items-end">
          {ORDEN.map((k, i) => {
            const e = exps[k];
            return (
              <li key={k} className="reveal">
                <Link href={e.detailPage} className="group block">
                  <div className={`relative overflow-hidden rounded-md ${i === 0 ? 'aspect-[16/10]' : 'aspect-[4/5]'}`}>
                    <Image src={e.cover} alt="" fill sizes="(max-width: 768px) 100vw, 45vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="font-titulo text-[clamp(24px,2.2vw,32px)] leading-[1.05] tracking-[-.02em] text-white group-hover:text-naranja">{NOMBRE[k][lang]}</span>
                    <span className="shrink-0 font-titulo text-[17px] text-beige">{c.desde} {precio(e.price, lang)}</span>
                  </div>
                  <p className="mt-1 text-[16px] text-humo">{DETALLE[k][lang]}</p>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="reveal-group mt-6 border-t border-raya">
          {ORDEN.map((k) => {
            const e = exps[k];
            return (
              <li key={k} className="reveal">
                <Link href={e.detailPage} className="group grid grid-cols-[1fr_auto] items-baseline gap-x-10 gap-y-2 border-b border-raya py-7 md:grid-cols-[1fr_auto_auto]">
                  <span className="font-titulo text-[clamp(32px,5vw,74px)] leading-none tracking-[-.03em] text-white transition-colors group-hover:text-naranja">{NOMBRE[k][lang]}</span>
                  <span className="text-[17px] text-humo max-md:col-span-2 max-md:row-start-2">{DETALLE[k][lang]}</span>
                  <span className="text-right font-titulo text-[clamp(18px,1.6vw,24px)] text-white md:min-w-[6.5em]">{c.desde} {precio(e.price, lang)}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
      <p className="mt-5 text-[16px] text-ceniza">{c.nota}</p>
    </section>
  );
}
