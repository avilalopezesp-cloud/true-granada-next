'use client';

import { useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';

// Landing for hostels (/colaboradores, /en/partners). noindex until the
// partners say so. Commission and prices come from the 2026-11-16 decisions:
// "from €5 per person" (bigger hostels get a private offer), e-bike by group
// size, via ferrata and canyoning from €55.
const COMMISSION = 5;

const COPY = {
  es: {
    kicker: 'Para hostels y alojamientos de Granada',
    title: <>Tus huéspedes preguntan qué hacer. <em className="font-light italic text-gold">Tú ganas desde 5 €</em> por cada uno que viva una aventura.</>,
    intro: 'Somos TRUE, en Plaza Larga (Albaicín). Hemos trabajado en recepción de hostels: sabemos qué se pregunta a las 10 de la noche y qué a las 8 de la mañana. Por eso lo hemos hecho fácil para ti.',
    cta: 'Quiero colaborar',
    waMessage: 'Hola TRUE, soy de [hostel] y quiero colaborar',
    howKicker: 'Cómo funciona',
    howTitle: 'Tres pasos, cero trabajo extra',
    steps: [
      { title: 'Te damos tu QR', text: 'Un QR con el código de tu alojamiento para recepción. Así cada reserva queda a tu nombre.' },
      { title: 'Reservan por WhatsApp', text: 'El huésped escanea y nos escribe con tu código ya puesto. Nosotros le atendemos y organizamos todo.' },
      { title: 'Cobras a final de mes', text: 'Te pagamos la comisión cada mes con un informe de quién ha venido y qué ha hecho.' },
    ],
    calcKicker: 'Calculadora',
    calcTitle: '¿Cuánto puedes ganar?',
    calcLabel: 'Huéspedes al mes que hacen una actividad',
    calcResult: (n, total) => <>{n} huéspedes × {COMMISSION} € = <strong className="text-gold">{total} € al mes</strong></>,
    calcNote: 'Con la comisión estándar de 5 € por persona que hace la actividad. Si tu alojamiento mueve más volumen, te hacemos una propuesta a medida.',
    winsKicker: 'Qué gana cada uno',
    wins: [
      { who: 'Tu alojamiento', text: 'Una comisión por cada huésped que vive una aventura, una respuesta fácil a «¿qué hacemos hoy?» y huéspedes que vuelven contentos.' },
      { who: 'Tu recepción', text: 'Una salida gratis en e-bike para conocer la ruta. Si no la conoces, no la puedes recomendar.' },
      { who: 'Tu huésped', text: 'Un plan distinto en grupo pequeño, en español o inglés, sin experiencia previa y con alguien de confianza al otro lado.' },
    ],
    actKicker: 'Qué ofrecemos',
    actTitle: 'Tres experiencias desde el Albaicín',
    activities: [
      { name: 'Ruta en e-bike por el Albaicín', detail: '2,5 h · sale de Plaza Larga', prices: ['3 personas: 55 €/pers.', '4–5 personas: 50 €/pers.', '6 personas: 45 €/pers.'] },
      { name: 'Vía ferrata en Quéntar', detail: '3–4 h · a 20 min de Granada', prices: ['Desde 55 €/pers.'] },
      { name: 'Barranquismo en Río Verde', detail: '4–5 h · a 45 min de Granada', prices: ['Desde 55 €/pers.'] },
    ],
    condKicker: 'Condiciones',
    conditions: [
      { title: 'Sin exclusividad', text: 'Puedes seguir recomendando lo que quieras.' },
      { title: 'Sin coste', text: 'No pagas nada por entrar ni por el material.' },
      { title: 'TRUE atiende al huésped', text: 'Nosotros respondemos, reservamos, cobramos y hacemos la actividad.' },
    ],
    faqKicker: 'Preguntas frecuentes',
    faqs: [
      { q: '¿Cuánto cobro exactamente?', a: 'Desde 5 € por cada persona que hace una actividad. A alojamientos con más volumen les hacemos una propuesta a medida.' },
      { q: '¿Cómo sé que una reserva viene de mi alojamiento?', a: 'El QR abre WhatsApp con el código de tu alojamiento ya escrito en el mensaje. Cada reserva con tu código cuenta para ti.' },
      { q: '¿Cuándo y cómo cobro?', a: 'A final de mes, con un informe de las reservas que han llegado con tu código.' },
      { q: '¿Tengo que hacer algo más?', a: 'Tener el QR a la vista y, si quieres, contárselo a tus huéspedes. Del resto nos encargamos nosotros.' },
      { q: '¿Hay exclusividad o algún coste?', a: 'No. Ni exclusividad ni coste: puedes seguir recomendando lo que quieras.' },
    ],
    finalTitle: '¿Hablamos?',
    finalText: 'Escríbenos y pasamos por tu recepción a contártelo en persona.',
  },
  en: {
    kicker: 'For hostels and accommodation in Granada',
    title: <>Your guests ask what to do. <em className="font-light italic text-gold">You earn from €5</em> for every one who goes on an adventure.</>,
    intro: "We're TRUE, based in Plaza Larga (Albaicín). We've worked hostel reception ourselves: we know what guests ask at 10 pm and what they ask at 8 am. So we've made this easy for you.",
    cta: "I'd like to partner",
    waMessage: "Hi TRUE, I'm from [hostel] and I'd like to partner with you",
    howKicker: 'How it works',
    howTitle: 'Three steps, zero extra work',
    steps: [
      { title: 'We give you your QR', text: "A QR code with your property's code for reception, so every booking is credited to you." },
      { title: 'Guests book on WhatsApp', text: 'The guest scans and messages us with your code already filled in. We look after them and organise everything.' },
      { title: 'You get paid monthly', text: 'We pay your commission every month with a report of who came and what they did.' },
    ],
    calcKicker: 'Calculator',
    calcTitle: 'How much could you earn?',
    calcLabel: 'Guests per month who do an activity',
    calcResult: (n, total) => <>{n} guests × €{COMMISSION} = <strong className="text-gold">€{total} a month</strong></>,
    calcNote: "Based on the standard €5 commission per person who does the activity. If your property has more volume, we'll make you a tailored offer.",
    winsKicker: 'What everyone gets',
    wins: [
      { who: 'Your property', text: 'A commission for every guest who goes on an adventure, an easy answer to "what shall we do today?" and guests who come back happy.' },
      { who: 'Your reception team', text: "A free e-bike outing to get to know the route. If you haven't done it, you can't recommend it." },
      { who: 'Your guests', text: 'Something different in a small group, in English or Spanish, no experience needed, with someone reliable on the other end.' },
    ],
    actKicker: 'What we offer',
    actTitle: 'Three experiences from the Albaicín',
    activities: [
      { name: 'E-bike tour of the Albaicín', detail: '2.5 h · starts from Plaza Larga', prices: ['3 people: €55/person', '4–5 people: €50/person', '6 people: €45/person'] },
      { name: 'Via ferrata in Quéntar', detail: '3–4 h · 20 min from Granada', prices: ['From €55/person'] },
      { name: 'Canyoning in Río Verde', detail: '4–5 h · 45 min from Granada', prices: ['From €55/person'] },
    ],
    condKicker: 'Conditions',
    conditions: [
      { title: 'No exclusivity', text: 'Keep recommending whatever you like.' },
      { title: 'No cost', text: 'Nothing to pay to join or for the materials.' },
      { title: 'TRUE looks after the guest', text: 'We answer, book, take payment and run the activity.' },
    ],
    faqKicker: 'FAQ',
    faqs: [
      { q: 'How much do I earn exactly?', a: 'From €5 for every person who does an activity. Properties with more volume get a tailored offer.' },
      { q: 'How do I know a booking came from my property?', a: "The QR opens WhatsApp with your property's code already in the message. Every booking with your code counts for you." },
      { q: 'When and how do I get paid?', a: 'At the end of each month, with a report of the bookings that came in with your code.' },
      { q: 'Do I need to do anything else?', a: "Keep the QR visible and, if you like, tell your guests about it. We'll handle the rest." },
      { q: 'Is there exclusivity or any cost?', a: 'No. No exclusivity and no cost: keep recommending whatever you like.' },
    ],
    finalTitle: "Let's talk",
    finalText: "Message us and we'll drop by your reception to tell you about it in person.",
  },
};

export default function PartnersClient() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const waHref = whatsappLink(c.waMessage);
  const [guests, setGuests] = useState(20);
  const safeGuests = Math.max(0, Math.min(999, Number.isFinite(guests) ? guests : 0));

  return (
    <>
      <Nav />

      <section className="relative overflow-hidden bg-ink px-7 pb-20 pt-36">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(201,165,90,.12),transparent_60%)]" />
        <div className="relative mx-auto max-w-[860px]">
          <p className="fade-up mb-5 text-[13px] font-bold uppercase tracking-[.2em] text-gold">{c.kicker}</p>
          <h1 className="fade-up font-serif text-[clamp(2.2rem,5vw,3.8rem)] font-bold leading-[1.08] tracking-[-.01em] text-white [animation-delay:.15s]">
            {c.title}
          </h1>
          <p className="fade-up mt-6 max-w-[620px] text-[17px] leading-[1.7] text-white/75 [animation-delay:.3s]">{c.intro}</p>
          <div className="fade-up mt-9 [animation-delay:.45s]">
            <WaButton href={waHref} label={c.cta} />
          </div>
        </div>
      </section>

      <section className="bg-paper py-[90px]">
        <div className="mx-auto max-w-[1160px] px-7">
          <Heading kicker={c.howKicker} title={c.howTitle} />
          <ol className="reveal-group grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
            {c.steps.map((step, i) => (
              <li key={step.title} className="reveal rounded-[10px] border border-black/10 bg-cream p-7">
                <span className="mb-3 block font-serif text-4xl font-bold text-gold/50">{i + 1}</span>
                <h3 className="mb-2 font-serif text-[19px] font-bold text-ink">{step.title}</h3>
                <p className="text-[14.5px] leading-[1.7] text-ink2">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-[#2A231A] py-[90px]">
        <div className="reveal mx-auto max-w-[680px] px-7 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-gold">{c.calcKicker}</p>
          <h2 className="mt-3 font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold text-white">{c.calcTitle}</h2>
          <label htmlFor="guests" className="mt-8 block text-[14px] text-white/70">{c.calcLabel}</label>
          <div className="mt-3 flex items-center justify-center gap-4">
            <input
              id="guests"
              type="range"
              min="0"
              max="100"
              value={Math.min(safeGuests, 100)}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full max-w-[360px] accent-[#C9A55A]"
            />
            <input
              type="number"
              min="0"
              max="999"
              inputMode="numeric"
              aria-label={c.calcLabel}
              value={safeGuests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-20 rounded border border-white/20 bg-white/5 px-2 py-1.5 text-center text-white"
            />
          </div>
          <p className="mt-6 font-serif text-[clamp(1.4rem,3vw,2rem)] text-white" aria-live="polite">
            {c.calcResult(safeGuests, safeGuests * COMMISSION)}
          </p>
          <p className="mx-auto mt-4 max-w-[480px] text-[13px] leading-[1.6] text-white/50">{c.calcNote}</p>
        </div>
      </section>

      <section className="bg-cream py-[90px]">
        <div className="mx-auto max-w-[1160px] px-7">
          <Heading kicker={c.winsKicker} />
          <div className="reveal-group grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
            {c.wins.map((win) => (
              <div key={win.who} className="reveal rounded-[10px] border border-black/10 bg-paper p-7">
                <h3 className="mb-2 font-serif text-[19px] font-bold text-ink">{win.who}</h3>
                <p className="text-[14.5px] leading-[1.7] text-ink2">{win.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-[90px]">
        <div className="mx-auto max-w-[1160px] px-7">
          <Heading kicker={c.actKicker} title={c.actTitle} />
          <div className="reveal-group grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
            {c.activities.map((act) => (
              <div key={act.name} className="reveal rounded-[10px] bg-ink p-7 text-white">
                <h3 className="font-serif text-[19px] font-bold">{act.name}</h3>
                <p className="mt-1 text-[13px] text-white/55">{act.detail}</p>
                <ul className="mt-4 flex flex-col gap-1">
                  {act.prices.map((p) => (
                    <li key={p} className="text-[14.5px] font-semibold text-gold">{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <Heading kicker={c.condKicker} />
            <div className="reveal-group grid grid-cols-3 gap-5 max-[860px]:grid-cols-1">
              {c.conditions.map((cond) => (
                <div key={cond.title} className="reveal border-l-4 border-gold pl-4">
                  <h3 className="font-serif text-[18px] font-bold text-ink">{cond.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-[1.6] text-ink2">{cond.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-[90px]">
        <div className="mx-auto max-w-[760px] px-7">
          <Heading kicker={c.faqKicker} />
          <dl className="reveal">
            {c.faqs.map((f) => (
              <div key={f.q} className="border-b border-black/10 py-5">
                <dt className="font-serif text-[18px] font-bold text-ink">{f.q}</dt>
                <dd className="mt-2 text-[15px] leading-[1.7] text-ink2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-ink px-7 py-20 text-center">
        <div className="reveal mx-auto max-w-[560px]">
          <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold text-white">{c.finalTitle}</h2>
          <p className="mx-auto mb-8 mt-3 text-[15px] leading-[1.7] text-white/65">{c.finalText}</p>
          <WaButton href={waHref} label={c.cta} />
        </div>
      </section>

      <Footer />
    </>
  );
}

function Heading({ kicker, title }) {
  return (
    <div className="reveal mb-10 text-center">
      <p className="text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{kicker}</p>
      {title && <h2 className="mt-3 font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold text-ink">{title}</h2>}
    </div>
  );
}

function WaButton({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2.5 rounded bg-wa px-8 py-4 text-sm font-semibold tracking-[.02em] text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
    >
      <WhatsAppIcon size={16} />
      {label}
    </a>
  );
}
