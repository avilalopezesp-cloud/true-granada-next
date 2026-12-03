'use client';

import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: { kicker: 'Vive Granada', title: 'Experiencias en Granada, diseñadas por locales' },
  en: { kicker: 'Live Granada', title: 'Things to do in Granada, designed by locals' },
};

export default function ExperienciasHero() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  return (
    <section className="bg-ink px-7 pb-16 pt-32 text-center">
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.22em] text-gold">{c.kicker}</p>
      <h1 className="mx-auto max-w-[640px] font-serif text-[clamp(2rem,4.5vw,3.2rem)] font-bold leading-[1.1] text-white">
        {c.title}
      </h1>
    </section>
  );
}
