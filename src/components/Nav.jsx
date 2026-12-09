'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from '@/i18n/Link';
import { useLanguage } from '@/i18n/LanguageContext';
import { ruta } from '@/i18n/rutas';
import { whatsappLink } from '@/lib/whatsapp';

const COPY = {
  es: {
    links: [
      { href: '/disena', label: 'Diseña tu ruta' },
      { href: '/experiencias', label: 'Experiencias' },
      { href: '/crew', label: 'TRUE Crew' },
      { href: '/colaboradores', label: 'Para hostels' },
      { href: '/preguntas-frecuentes', label: 'Preguntas' },
    ],
    otroIdioma: 'English',
    whatsapp: 'WhatsApp',
    abrir: 'Abrir menú',
    cerrar: 'Cerrar menú',
    inicio: 'TRUE, inicio',
    principal: 'Principal',
  },
  en: {
    links: [
      { href: '/disena', label: 'Design your route' },
      { href: '/experiencias', label: 'Experiences' },
      { href: '/crew', label: 'TRUE Crew' },
      { href: '/colaboradores', label: 'For hostels' },
      { href: '/preguntas-frecuentes', label: 'FAQ' },
    ],
    otroIdioma: 'Español',
    whatsapp: 'WhatsApp',
    abrir: 'Open menu',
    cerrar: 'Close menu',
    inicio: 'TRUE, home',
    principal: 'Main',
  },
};

// Inglés escondido hasta que se apruebe el texto en español (M-016, 2026-12-09).
const INGLES = false;

// `transparente`: la cabecera empieza sin fondo encima de una foto o vídeo
// y se vuelve negra al bajar. Sin él, es negra desde el principio.
export default function Nav({ transparente = false }) {
  const { lang, setLang } = useLanguage();
  const c = COPY[lang];
  const [bajado, setBajado] = useState(false);
  const [abierto, setAbierto] = useState(false);

  useEffect(() => {
    const onScroll = () => setBajado(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', abierto);
  }, [abierto]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setAbierto(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const solido = !transparente || bajado || abierto;
  const cambiarIdioma = () => setLang(lang === 'es' ? 'en' : 'es');

  return (
    <header
      className={`foco fixed inset-x-0 top-0 z-[100] transition-colors duration-300 ${
        solido ? 'bg-negro/95 backdrop-blur-md' : 'bg-gradient-to-b from-black/50 to-transparent'
      }`}
    >
      <div className="flex h-[72px] items-center justify-between px-[clamp(20px,4.4vw,64px)]">
        <Link href="/" aria-label={c.inicio} onClick={() => setAbierto(false)} className="shrink-0">
          <Image src="/images/logo-true.png" alt="T.R.U.E. Albayzín" width={917} height={500} priority sizes="96px" className="h-[52px] w-auto" />
        </Link>

        <nav aria-label={c.principal} className="flex items-center gap-8 font-titulo text-[16px] text-white max-md:hidden">
          {c.links.map((l) => (
            <a key={l.href} href={ruta(lang, l.href)} className="underline-offset-[6px] hover:underline">
              {l.label}
            </a>
          ))}
          {INGLES && <button type="button" onClick={cambiarIdioma} lang={lang === 'es' ? 'en' : 'es'} className="underline-offset-[6px] hover:underline">
            {c.otroIdioma}
          </button>}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="boton border-[1.5px] border-white px-[18px] py-[8px] transition-colors hover:border-naranja hover:bg-naranja hover:text-black"
          >
            {c.whatsapp}
          </a>
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            className="boton border-[1.5px] border-white px-4 py-[7px] font-titulo text-[15px] text-white"
          >
            {c.whatsapp}
          </a>
          <button
            type="button"
            aria-label={abierto ? c.cerrar : c.abrir}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            onClick={() => setAbierto((v) => !v)}
            className="flex h-11 w-11 flex-col items-center justify-center gap-[6px]"
          >
            <span className={`block h-0.5 w-6 bg-white transition-transform ${abierto ? 'translate-y-[8px] rotate-45' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-opacity ${abierto ? 'opacity-0' : ''}`} />
            <span className={`block h-0.5 w-6 bg-white transition-transform ${abierto ? '-translate-y-[8px] -rotate-45' : ''}`} />
          </button>
        </div>
      </div>

      <nav
        id="menu-movil"
        aria-label={c.principal}
        hidden={!abierto}
        className="h-[calc(100svh-72px)] bg-negro px-5 pb-10 pt-4 md:hidden"
      >
        {c.links.map((l) => (
          <a
            key={l.href}
            href={ruta(lang, l.href)}
            onClick={() => setAbierto(false)}
            className="block border-b border-raya py-5 font-titulo text-[30px] leading-none tracking-[-.02em] text-white"
          >
            {l.label}
          </a>
        ))}
        {INGLES && <button
          type="button"
          onClick={() => { cambiarIdioma(); setAbierto(false); }}
          lang={lang === 'es' ? 'en' : 'es'}
          className="mt-6 font-titulo text-[18px] text-beige underline underline-offset-[6px]"
        >
          {c.otroIdioma}
        </button>}
      </nav>
    </header>
  );
}
