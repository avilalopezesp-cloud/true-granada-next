'use client';

import Image from 'next/image';
import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    kicker: 'Aventura sin miedo',
    title: <>¿Nunca lo has hecho? <em className="font-light italic text-gold2">Perfecto.</em></>,
    cards: [
      {
        img: '/images/canyoning-jump.jpg',
        alt: 'Salto a una poza en Río Verde',
        title: 'Los saltos son opcionales',
        text: 'En el barranco tú decides en cada momento. Nadie te obliga a nada: saltas si te apetece.',
      },
      {
        img: '/images/ferrata-9.jpg',
        alt: 'Final de la vía ferrata',
        title: 'Sin experiencia previa',
        text: 'La e-bike es fácil (el motor hace el esfuerzo), la vía ferrata es de iniciación y el barranquismo admite principiantes. El equipo va incluido.',
      },
      {
        img: '/images/canyoning-guides.jpg',
        alt: 'Guía revisando el equipo antes del barranco',
        title: 'Qué llevar',
        text: 'Ropa cómoda, agua y protección solar. Para el barranco, bañador, toalla y ropa de cambio. Al reservar te mandamos la lista exacta por WhatsApp.',
      },
    ],
    faq: 'Más dudas resueltas →',
  },
  en: {
    kicker: 'Adventure without the fear',
    title: <>Never done it before? <em className="font-light italic text-gold2">Perfect.</em></>,
    cards: [
      {
        img: '/images/canyoning-jump.jpg',
        alt: 'Jump into a pool in Río Verde',
        title: 'Every jump is optional',
        text: 'In the canyon you decide at every point. Nobody makes you do anything: you jump only if you want to.',
      },
      {
        img: '/images/ferrata-9.jpg',
        alt: 'The final stretch of the via ferrata',
        title: 'No experience needed',
        text: 'The e-bike is easy (the motor does the work), the via ferrata is beginner level and canyoning welcomes beginners. Gear is included.',
      },
      {
        img: '/images/canyoning-guides.jpg',
        alt: 'Guide checking the gear before canyoning',
        title: 'What to bring',
        text: 'Comfortable clothes, water and sun protection. For canyoning, a swimsuit, towel and a change of clothes. When you book we send you the exact list on WhatsApp.',
      },
    ],
    faq: 'More questions answered →',
  },
};

export default function FearlessAdventure() {
  const { lang, href } = useLanguage();
  const c = COPY[lang];

  return (
    <section className="bg-cream py-[100px]" id="sin-miedo">
      <div className="mx-auto max-w-[1160px] px-7">
        <p className="mb-2.5 text-center text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{c.kicker}</p>
        <h2 className="reveal mx-auto mb-14 max-w-[560px] text-center font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold">
          {c.title}
        </h2>
        <div className="reveal-group grid grid-cols-3 gap-8 max-[860px]:grid-cols-1">
          {c.cards.map((card) => (
            <figure key={card.title} className="reveal">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[6px]">
                <Image src={card.img} alt={card.alt} fill sizes="(max-width: 860px) 100vw, 360px" className="object-cover" />
              </div>
              <figcaption className="mt-5">
                <h3 className="font-serif text-[21px] font-bold text-ink">{card.title}</h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-ink2">{card.text}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-10 text-center">
          <a href={href('/preguntas-frecuentes')} className="text-[14px] font-semibold text-gold2 underline-offset-4 hover:underline">
            {c.faq}
          </a>
        </p>
      </div>
    </section>
  );
}
