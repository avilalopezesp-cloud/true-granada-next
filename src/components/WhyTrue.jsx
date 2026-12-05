'use client';

import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    kicker: 'Por qué TRUE',
    title: <>Salimos de Plaza Larga.<br />Tú eliges las paradas.</>,
    cards: [
      { title: 'Desde el Albaicín', text: 'Quedamos en Plaza Larga, te damos bici y casco y sales con un guía del barrio.' },
      { title: 'Tu ruta, no la de todos', text: 'En «Diseña tu Granada» eliges con quién vienes, las paradas y cómo acabar la tarde.' },
      { title: 'Grupos pequeños', text: 'Pocas personas por salida. Sin autobuses ni masificación.' },
      { title: 'WhatsApp directo', text: 'Sin formularios. Nos escribes por WhatsApp y lo organizamos contigo.' },
      { title: 'Venimos de recepción', text: 'Hemos trabajado en recepción de hostels: sabemos qué pregunta quien llega a Granada sin conocer a nadie.' },
      { title: 'Empezando, y orgullosos', text: 'Somos nuevos. Eso significa que cada cliente recibe atención de los fundadores directamente.' },
    ],
  },
  en: {
    kicker: 'Why TRUE',
    title: <>We start at Plaza Larga.<br />You choose the stops.</>,
    cards: [
      { title: 'From the Albaicín', text: 'We meet at Plaza Larga, hand you a bike and a helmet, and you ride out with a guide from the neighbourhood.' },
      { title: 'Your route, not everyone’s', text: 'In «Design your Granada» you choose who you come with, the stops and how to end the evening.' },
      { title: 'Small groups', text: 'Few people per ride. No buses, no crowds.' },
      { title: 'Straight to WhatsApp', text: 'No forms. Message us on WhatsApp and we sort it out with you.' },
      { title: 'We come from reception desks', text: 'We have worked at hostel reception desks: we know what people ask when they arrive in Granada without knowing anyone.' },
      { title: 'Just starting, and proud of it', text: "We're new. That means every client gets direct attention from the founders." },
    ],
  },
};

export default function WhyTrue() {
  const { lang } = useLanguage();
  const c = COPY[lang];

  return (
    <section className="bg-cream py-[100px]" id="why">
      <div className="mx-auto max-w-[1160px] px-7">
        <p className="mb-2.5 text-center text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{c.kicker}</p>
        <h2 className="reveal mx-auto mb-14 max-w-[480px] text-center font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold">
          {c.title}
        </h2>
        <div className="reveal-group grid grid-cols-2 gap-5 max-[600px]:grid-cols-1">
          {c.cards.map((card) => (
            <div key={card.title} className="reveal rounded-[10px] border border-black/10 bg-paper p-7 transition-all hover:border-gold hover:shadow-[0_4px_20px_rgba(30,26,20,.06)]">
              <div className="mb-2 text-[15px] font-semibold">{card.title}</div>
              <div className="text-[14.5px] leading-[1.7] text-ink2">{card.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
