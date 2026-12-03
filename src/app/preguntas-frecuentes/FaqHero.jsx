'use client';

import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    titulo: 'Preguntas frecuentes',
    texto: 'Lo que más nos preguntáis antes de venir. Si falta algo, escríbenos por WhatsApp.',
  },
  en: {
    titulo: 'Frequently asked questions',
    texto: 'What people ask us most before coming. If something is missing, message us on WhatsApp.',
  },
};

export default function FaqHero() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="px-[clamp(20px,4.4vw,64px)] pb-12 pt-[clamp(130px,14vw,200px)]">
      <h1 className="t-titulo max-w-[12em] text-[clamp(44px,6vw,96px)] text-white">{c.titulo}</h1>
      <p className="mt-5 max-w-[30em] text-[19px] leading-[1.55] text-hueso">{c.texto}</p>
    </section>
  );
}
