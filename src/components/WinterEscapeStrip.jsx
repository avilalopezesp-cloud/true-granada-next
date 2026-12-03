'use client';

import Image from 'next/image';
import Link from 'next/link';
import WhatsAppIcon from './icons/WhatsAppIcon';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';

// Not bookable yet: the price isn't public, so the only action is joining the
// waiting list on WhatsApp.
export const WINTER_COPY = {
  es: {
    kicker: 'Granada ∙ 18–24 de enero de 2027',
    title: <>TRUE <em className="font-light italic text-gold">Winter</em> Escape</>,
    text: 'Una semana de aventura, cultura y naturaleza para parejas y grupos pequeños de 40+, con alojamiento en Oripando.',
    tags: ['7 días ∙ 6 noches', 'Máx. 14 plazas', 'Parejas y grupos 40+'],
    button: 'Lista de espera por WhatsApp',
    plan: 'Ver el plan día a día →',
    waMessage: 'Hola TRUE 👋 Quiero apuntarme a la lista de espera del TRUE Winter Escape (18–24 de enero de 2027) 🐐',
    imgAlt: 'Guía de TRUE con las e-bikes frente a las vistas de Granada',
  },
  en: {
    kicker: 'Granada ∙ 18–24 January 2027',
    title: <>TRUE <em className="font-light italic text-gold">Winter</em> Escape</>,
    text: 'A week of adventure, culture and nature for couples and small groups aged 40+, staying at Oripando.',
    tags: ['7 days ∙ 6 nights', 'Up to 14 places', 'Couples and groups 40+'],
    button: 'Join the waiting list on WhatsApp',
    plan: 'See the day-by-day plan →',
    waMessage: "Hi TRUE 👋 I'd like to join the waiting list for the TRUE Winter Escape (18–24 January 2027) 🐐",
    imgAlt: 'TRUE guide with the e-bikes overlooking Granada',
  },
};

export default function WinterEscapeStrip() {
  const { lang, href } = useLanguage();
  const w = WINTER_COPY[lang];

  return (
    <section className="bg-paper px-7 py-[80px]" id="winter-escape">
      <div className="reveal mx-auto grid max-w-[1160px] overflow-hidden rounded-xl bg-ink md:grid-cols-[1.1fr_1fr]">
        <div className="flex flex-col justify-center p-10 max-md:order-2 max-[540px]:p-7">
          <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-gold">{w.kicker}</p>
          <h2 className="mt-4 font-serif text-[clamp(1.9rem,3.6vw,2.8rem)] font-bold leading-[1.08] text-white">{w.title}</h2>
          <p className="mt-3 max-w-[460px] text-[15px] leading-[1.65] text-white/75">{w.text}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {w.tags.map((tag) => (
              <li key={tag} className="rounded-[3px] border border-white/20 bg-white/[.08] px-[11px] py-[5px] text-[10px] font-semibold uppercase tracking-[.1em] text-white/85">
                {tag}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={whatsappLink(w.waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded bg-wa px-7 py-[15px] text-sm font-semibold text-white transition-all hover:brightness-110"
            >
              <WhatsAppIcon size={16} />
              {w.button}
            </a>
            <Link href={href('/winter-escape')} className="text-[13px] font-semibold text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline">
              {w.plan}
            </Link>
          </div>
        </div>
        <div className="relative min-h-[240px] max-md:order-1">
          <Image src="/images/ebike-real-4.jpg" alt={w.imgAlt} fill sizes="(max-width: 768px) 100vw, 540px" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(30,26,20,.55)_0%,transparent_45%)] max-md:bg-[linear-gradient(to_top,rgba(30,26,20,.6)_0%,transparent_50%)]" />
        </div>
      </div>
    </section>
  );
}
