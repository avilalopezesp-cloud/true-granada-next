'use client';

import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    kicker: 'Why TRUE',
    title: <>Honestos. Locales.<br />Obsesionados con Granada.</>,
    cards: [
      { icon: '🏡', title: 'Locales de verdad', text: 'No somos una plataforma. Vivimos y trabajamos en el Albaicín, y lo recorremos a diario.' },
      { icon: '👂', title: 'Primero te escuchamos', text: 'No te vendemos un paquete fijo. Preguntamos qué quieres y diseñamos la experiencia para ti.' },
      { icon: '👥', title: 'Grupos pequeños', text: 'Máximo 6 personas en e-bike y 8 en ferrata y barranco. Sin autobuses ni masificación.' },
      { icon: '📲', title: 'WhatsApp directo', text: 'Sin formularios. Nos escribes y te respondemos nosotros, sin intermediarios.' },
      { icon: '✅', title: 'Solo recomendamos lo que haríamos', text: 'Si no nos lo pondríamos a nosotros, no te lo recomendamos a ti. Así de simple.' },
      { icon: '🌱', title: 'Empezando, y orgullosos', text: 'Somos nuevos. Eso significa que cada cliente recibe atención de los fundadores directamente.' },
    ],
  },
  en: {
    kicker: 'Why TRUE',
    title: <>Honest. Local.<br />Obsessed with Granada.</>,
    cards: [
      { icon: '🏡', title: 'We are true locals', text: "We're not a platform. We live and work in the Albaicín and walk its streets every day." },
      { icon: '👂', title: 'We listen first', text: "We don't sell you a fixed package. We ask what you want and design the experience around you." },
      { icon: '👥', title: 'Small groups', text: 'Up to 6 people on the e-bike and 8 on the via ferrata and canyoning. No buses, no crowds.' },
      { icon: '📲', title: 'Straight to WhatsApp', text: 'No forms. You message us and we answer ourselves, no middlemen.' },
      { icon: '✅', title: "We only recommend what we'd do ourselves", text: "If we wouldn't do it, we won't recommend it to you. That simple." },
      { icon: '🌱', title: 'Just starting, and proud of it', text: "We're new. That means every client gets direct attention from the founders." },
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
              <div className="mb-3.5 text-[28px]">{card.icon}</div>
              <div className="mb-2 text-[15px] font-semibold">{card.title}</div>
              <div className="text-[14.5px] leading-[1.7] text-ink2">{card.text}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
