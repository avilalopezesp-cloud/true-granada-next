'use client';

import { useLanguage } from '@/i18n/LanguageContext';

// Real reviews only (from Google or messages, with the person's permission).
// While the list is empty the block is not shown at all.
// Shape: { name: 'Laura', origin: { es: 'Madrid', en: 'Madrid' }, text: { es: '…', en: '…' }, source: 'Google' }
const REVIEWS = [];

const COPY = {
  es: { kicker: 'Lo que dicen', title: 'Gente que ya lo ha vivido' },
  en: { kicker: 'What people say', title: 'People who have done it' },
};

export default function SocialProof() {
  const { lang } = useLanguage();
  if (REVIEWS.length === 0) return null;
  const c = COPY[lang];

  return (
    <section className="bg-paper py-[100px]" id="opiniones">
      <div className="mx-auto max-w-[1160px] px-7">
        <p className="mb-2.5 text-center text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{c.kicker}</p>
        <h2 className="reveal mb-12 text-center font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold">{c.title}</h2>
        <div className="reveal-group grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
          {REVIEWS.map((r) => (
            <figure key={r.name + r.source} className="reveal rounded-[10px] border border-black/10 bg-cream p-7">
              <blockquote className="font-serif text-[17px] italic leading-[1.6] text-ink">“{r.text[lang] ?? r.text.es}”</blockquote>
              <figcaption className="mt-4 text-[13px] text-ink3">
                {r.name} · {r.origin[lang] ?? r.origin.es} · {r.source}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
