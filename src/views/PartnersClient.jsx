'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';

// Landing for hostels (/colaboradores, /en/partners). noindex until the
// partners say so. Commission and prices come from the 2026-11-16 decisions:
// "from €5 per person" (bigger hostels get a private offer), e-bike by group
// size, via ferrata and canyoning from €55.
//
// Design: instead of generic cards, the page shows the objects of a hostel
// reception — the QR stand on the desk, the guest's WhatsApp message with
// the hostel code, and the monthly settlement receipt (the calculator).
const COMMISSION = 5;
const EASE = [0.22, 0.61, 0.36, 1];

const COPY = {
  es: {
    kicker: 'Para hostels y alojamientos de Granada',
    title: 'Tus huéspedes preguntan qué hacer. Tú ganas desde 5 € por cada uno que viva una aventura.',
    intro: 'Somos TRUE, en Plaza Larga (Albaicín). Hemos trabajado en recepción de hostels: sabemos qué se pregunta a las 10 de la noche y qué a las 8 de la mañana. Por eso lo hemos hecho fácil para ti.',
    note: '¿Y qué hacemos hoy?',
    noteBy: 'la pregunta de cada mañana en recepción',
    cta: 'Quiero colaborar',
    how: 'Ver cómo funciona',
    waMessage: 'Hola TRUE, soy de [hostel] y quiero colaborar',
    howTitle: 'Así funciona',
    steps: [
      { title: 'Te damos tu QR', text: 'Un expositor para recepción con el código de tu alojamiento. Así cada reserva queda a tu nombre.' },
      { title: 'Reservan por WhatsApp', text: 'El huésped escanea y nos escribe con tu código ya puesto. Nosotros le atendemos y organizamos todo.' },
      { title: 'Cobras a final de mes', text: 'Te pagamos la comisión cada mes, con un informe.' },
    ],
    qrLine: 'Escanea y elige tu aventura en Granada',
    qrCode: 'Código: TU HOSTEL',
    chatGuest: 'Hola TRUE 👋 Vengo de Tu Hostel (código TU HOSTEL). ¿Hay e-bike mañana? Somos 4',
    chatTrue: '¡Hola! Te lo organizamos ahora mismo 🐐',
    calcTitle: '¿Cuánto puedes ganar?',
    calcLabel: 'Huéspedes al mes que hacen una actividad',
    calcNote: 'Con la comisión estándar de 5 € por persona que hace la actividad. Si tu alojamiento mueve más volumen, te hacemos una propuesta a medida.',
    receipt: {
      title: 'Liquidación mensual',
      property: 'Alojamiento',
      propertyName: 'Tu hostel',
      guests: 'Huéspedes con actividad',
      per: 'Comisión por persona',
      total: 'A cobrar este mes',
      stamp: 'Pagado a fin de mes',
      money: (n) => `${n.toLocaleString('es-ES', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} €`,
    },
    expTitle: 'Lo que van a vivir tus huéspedes',
    activities: [
      { name: 'Ruta en e-bike por el Albaicín', detail: '2,5 h, sale de Plaza Larga', prices: ['3 personas: 55 €/pers.', '4–5 personas: 50 €/pers.', '6 personas: 45 €/pers.'], img: '/images/ebike-real-4.jpg', alt: 'Ciclista de TRUE mirando la Alhambra junto a las e-bikes' },
      { name: 'Vía ferrata en Quéntar', detail: '3–4 h, a 20 min de Granada', prices: ['Desde 55 €/pers.'], img: '/images/ferrata-4.jpg', alt: 'Guía ajustando el arnés antes de la vía ferrata' },
      { name: 'Barranquismo en Río Verde', detail: '4–5 h, a 45 min de Granada', prices: ['Desde 55 €/pers.'], img: '/images/canyoning-celebration.jpg', alt: 'Persona celebrando dentro del agua en Río Verde' },
    ],
    winsTitle: 'Qué gana cada uno',
    wins: [
      { who: 'Tu alojamiento', text: 'Una comisión por cada huésped que vive una aventura y una respuesta fácil a «¿qué hacemos hoy?».' },
      { who: 'Tu recepción', text: 'Una salida gratis en e-bike para conocer la ruta. Si no la conoces, no la puedes recomendar.', mark: 'Salida gratis' },
      { who: 'Tu huésped', text: 'Un plan distinto en grupo pequeño, en español o inglés, sin experiencia previa y con alguien de confianza al otro lado.' },
    ],
    winsAlt: 'Ruta en e-bike por una calle del Albaicín',
    conditions: [
      { title: 'Sin exclusividad', text: 'Puedes seguir recomendando lo que quieras.' },
      { title: 'Sin coste', text: 'No pagas nada por colaborar.' },
      { title: 'Nosotros atendemos', text: 'Respondemos, reservamos, cobramos y hacemos la actividad.' },
    ],
    faqTitle: 'Preguntas de recepción',
    faqs: [
      { q: '¿Cuánto cobro exactamente?', a: 'Desde 5 € por cada persona que hace una actividad. A alojamientos con más volumen les hacemos una propuesta a medida.' },
      { q: '¿Cómo sé que una reserva viene de mi alojamiento?', a: 'El QR abre WhatsApp con el código de tu alojamiento ya escrito en el mensaje. Cada reserva con tu código cuenta para ti.' },
      { q: '¿Cuándo y cómo cobro?', a: 'A final de mes, con un informe de las reservas que han llegado con tu código.' },
      { q: '¿Tengo que hacer algo más?', a: 'Tener el QR a la vista y, si quieres, contárselo a tus huéspedes. Del resto nos encargamos nosotros.' },
      { q: '¿Hay exclusividad o algún coste?', a: 'No. Ni exclusividad ni coste: puedes seguir recomendando lo que quieras.' },
    ],
    finalTitle: '¿Hablamos?',
    finalText: 'Escríbenos y pasamos por tu recepción a contártelo en persona.',
    heroAlt: 'Las e-bikes de TRUE en un mirador frente a la Alhambra',
  },
  en: {
    kicker: 'For hostels and accommodation in Granada',
    title: 'Your guests ask what to do. You earn from €5 for every one who goes on an adventure.',
    intro: "We're TRUE, based in Plaza Larga (Albaicín). We've worked hostel reception ourselves: we know what guests ask at 10 pm and what they ask at 8 am. So we've made this easy for you.",
    note: 'So what do we do today?',
    noteBy: 'the question every morning at reception',
    cta: "I'd like to partner",
    how: 'See how it works',
    waMessage: "Hi TRUE, I'm from [hostel] and I'd like to partner with you",
    howTitle: 'How it works',
    steps: [
      { title: 'We give you your QR', text: "A stand for reception with your property's code, so every booking is credited to you." },
      { title: 'Guests book on WhatsApp', text: 'The guest scans and messages us with your code already filled in. We look after them and organise everything.' },
      { title: 'You get paid monthly', text: 'We pay your commission every month, with a report.' },
    ],
    qrLine: 'Scan and pick your adventure in Granada',
    qrCode: 'Code: YOUR HOSTEL',
    chatGuest: "Hi TRUE 👋 I'm staying at Your Hostel (code YOUR HOSTEL). Any e-bike tomorrow? There are 4 of us",
    chatTrue: "Hi! We'll sort it out right now 🐐",
    calcTitle: 'How much could you earn?',
    calcLabel: 'Guests per month who do an activity',
    calcNote: "Based on the standard €5 commission per person who does the activity. If your property has more volume, we'll make you a tailored offer.",
    receipt: {
      title: 'Monthly settlement',
      property: 'Property',
      propertyName: 'Your hostel',
      guests: 'Guests who did an activity',
      per: 'Commission per person',
      total: 'To be paid this month',
      stamp: 'Paid at month end',
      money: (n) => `€${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    },
    expTitle: 'What your guests will do',
    activities: [
      { name: 'E-bike tour of the Albaicín', detail: '2.5 h, starts from Plaza Larga', prices: ['3 people: €55/person', '4–5 people: €50/person', '6 people: €45/person'], img: '/images/ebike-real-4.jpg', alt: 'TRUE rider looking at the Alhambra next to the e-bikes' },
      { name: 'Via ferrata in Quéntar', detail: '3–4 h, 20 min from Granada', prices: ['From €55/person'], img: '/images/ferrata-4.jpg', alt: 'Guide adjusting a harness before the via ferrata' },
      { name: 'Canyoning in Río Verde', detail: '4–5 h, 45 min from Granada', prices: ['From €55/person'], img: '/images/canyoning-celebration.jpg', alt: 'Person celebrating in the water in Río Verde' },
    ],
    winsTitle: 'What everyone gets',
    wins: [
      { who: 'Your property', text: 'A commission for every guest who goes on an adventure and an easy answer to "what shall we do today?".' },
      { who: 'Your reception team', text: "A free e-bike outing to get to know the route. If you haven't done it, you can't recommend it.", mark: 'Free outing' },
      { who: 'Your guests', text: 'Something different in a small group, in English or Spanish, no experience needed, with someone reliable on the other end.' },
    ],
    winsAlt: 'E-bike tour along a street in the Albaicín',
    conditions: [
      { title: 'No exclusivity', text: 'Keep recommending whatever you like.' },
      { title: 'No cost', text: 'Nothing to pay to partner with us.' },
      { title: 'We look after guests', text: 'We answer, book, take payment and run the activity.' },
    ],
    faqTitle: 'Questions from reception',
    faqs: [
      { q: 'How much do I earn exactly?', a: 'From €5 for every person who does an activity. Properties with more volume get a tailored offer.' },
      { q: 'How do I know a booking came from my property?', a: "The QR opens WhatsApp with your property's code already in the message. Every booking with your code counts for you." },
      { q: 'When and how do I get paid?', a: 'At the end of each month, with a report of the bookings that came in with your code.' },
      { q: 'Do I need to do anything else?', a: "Keep the QR visible and, if you like, tell your guests about it. We'll handle the rest." },
      { q: 'Is there exclusivity or any cost?', a: 'No. No exclusivity and no cost: keep recommending whatever you like.' },
    ],
    finalTitle: "Let's talk",
    finalText: "Message us and we'll drop by your reception to tell you about it in person.",
    heroAlt: 'TRUE e-bikes at a viewpoint facing the Alhambra',
  },
};

export default function PartnersClient() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const waHref = whatsappLink(c.waMessage);

  return (
    <>
      <Nav />
      <Hero c={c} waHref={waHref} />
      <HowItWorks c={c} />
      <Calculator c={c} />
      <Activities c={c} />
      <Wins c={c} />
      <Conditions c={c} />
      <Faq c={c} />
      <FinalCta c={c} waHref={waHref} />
      <Footer />
    </>
  );
}

// ─── Hero ────────────────────────────────────────────────────
function Hero({ c, waHref }) {
  return (
    <section className="relative isolate flex min-h-[92vh] items-end overflow-hidden px-7 pb-16 pt-28">
      <Image
        src="/images/ebike-real-3.jpg"
        alt={c.heroAlt}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[55%_60%] motion-safe:animate-[partnersZoom_14s_ease-out_both]"
      />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,17,13,.94)_0%,rgba(20,17,13,.78)_45%,rgba(20,17,13,.15)_100%)] max-md:bg-[linear-gradient(0deg,rgba(20,17,13,.96)_10%,rgba(20,17,13,.6)_60%,rgba(20,17,13,.35)_100%)]" />

      <div className="mx-auto grid w-full max-w-[1160px] items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="fade-up font-serif text-[17px] italic text-gold">{c.kicker}</p>
          <h1 className="fade-up mt-4 max-w-[720px] font-serif text-[clamp(2.2rem,5vw,3.9rem)] font-bold leading-[1.06] tracking-[-.015em] text-white [animation-delay:.15s]">
            {c.title}
          </h1>
          <p className="fade-up mt-6 max-w-[560px] text-[17px] leading-[1.7] text-white/80 [animation-delay:.3s]">{c.intro}</p>
          <div className="fade-up mt-9 flex flex-wrap items-center gap-x-7 gap-y-4 [animation-delay:.45s]">
            <WaButton href={waHref} label={c.cta} />
            <a href="#como-funciona" className="text-[15px] font-semibold text-white/80 underline decoration-gold/60 underline-offset-[6px] transition-colors hover:text-white">
              {c.how}
            </a>
          </div>
        </div>

        {/* The question every receptionist hears, as a note stuck on the desk. */}
        <div className="fade-up hidden justify-end [animation-delay:.8s] lg:flex">
          <div className="relative w-[250px] rotate-[4deg] bg-[#F3DE92] px-6 pb-6 pt-8 text-ink shadow-[0_18px_40px_rgba(0,0,0,.45)]">
            <span className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-2 bg-white/50" aria-hidden="true" />
            <p className="font-script text-[34px] leading-[1.05]">{c.note}</p>
            <p className="mt-3 text-[13px] text-ink2">{c.noteBy}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── How it works: the three objects ─────────────────────────
function HowItWorks({ c }) {
  const reduce = useReducedMotion();
  const item = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 28 },
    show: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.25 + i * 0.35, ease: EASE } }),
  };
  const visuals = [<QrStand key="qr" c={c} />, <Chat key="chat" c={c} />, <MiniReceipt key="rc" c={c} />];

  return (
    <section className="relative bg-paper py-24" id="como-funciona">
      <div className="mx-auto max-w-[1160px] px-7">
        <h2 className="max-w-[560px] font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] text-ink">{c.howTitle}</h2>

        <motion.ol
          className="relative mt-14 grid gap-14 md:grid-cols-3 md:gap-8"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
        >
          {/* Dotted path linking the three steps. */}
          <svg className="pointer-events-none absolute left-[16%] right-[16%] top-[118px] hidden h-6 md:block" viewBox="0 0 600 24" preserveAspectRatio="none" aria-hidden="true">
            <motion.path
              d="M0 12 C 150 -6, 300 30, 600 12"
              fill="none"
              stroke="#C9A55A"
              strokeWidth="2"
              strokeDasharray="2 8"
              strokeLinecap="round"
              variants={{ hidden: { pathLength: reduce ? 1 : 0 }, show: { pathLength: 1, transition: { duration: 1.4, ease: 'easeInOut' } } }}
            />
          </svg>

          {c.steps.map((step, i) => (
            <motion.li key={step.title} custom={i} variants={item} className="relative flex flex-col">
              <div className="flex h-[250px] items-center justify-center">{visuals[i]}</div>
              <p className="mt-8 font-serif text-[15px] font-bold text-gold2">{i + 1}</p>
              <h3 className="mt-1 font-serif text-[23px] font-bold leading-[1.2] text-ink">{step.title}</h3>
              <p className="mt-2 max-w-[340px] text-[15px] leading-[1.7] text-ink2">{step.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}

// A tent card for the reception desk with a (decorative) QR code.
function QrStand({ c }) {
  return (
    <div className="relative -rotate-3">
      <div className="w-[190px] rounded-t-[14px] bg-ink px-5 pb-5 pt-4 text-center shadow-[0_22px_34px_-12px_rgba(30,26,20,.55)]">
        <Image src="/images/true-goat.png" alt="" width={40} height={40} className="mx-auto h-10 w-10" />
        <p className="mt-2 font-serif text-[13.5px] font-bold leading-[1.25] text-white">{c.qrLine}</p>
        <div className="mx-auto mt-3 w-[110px] rounded-md bg-white p-2">
          <FakeQr />
        </div>
        <p className="mt-2.5 font-mono text-[10.5px] tracking-[.04em] text-gold">{c.qrCode}</p>
      </div>
      <div className="h-3 w-[190px] origin-top bg-[#120f0b] [transform:perspective(200px)_rotateX(55deg)]" aria-hidden="true" />
    </div>
  );
}

// Decorative QR-like pattern (it doesn't encode anything).
const QR_SIZE = 21;
const QR_CELLS = (() => {
  const cells = [];
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const finder = (x, y) => [[0, 0], [QR_SIZE - 7, 0], [0, QR_SIZE - 7]].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  for (let y = 0; y < QR_SIZE; y++) for (let x = 0; x < QR_SIZE; x++) if (!finder(x, y) && rnd() > 0.52) cells.push([x, y]);
  return cells;
})();

function QrFinder({ x, y }) {
  return (
    <g>
      <rect x={x} y={y} width="7" height="7" fill="#1E1A14" />
      <rect x={x + 1} y={y + 1} width="5" height="5" fill="#fff" />
      <rect x={x + 2} y={y + 2} width="3" height="3" fill="#1E1A14" />
    </g>
  );
}

function FakeQr() {
  return (
    <svg viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`} className="block h-auto w-full" shapeRendering="crispEdges" aria-hidden="true">
      {QR_CELLS.map(([x, y]) => <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#1E1A14" />)}
      <QrFinder x={0} y={0} />
      <QrFinder x={QR_SIZE - 7} y={0} />
      <QrFinder x={0} y={QR_SIZE - 7} />
    </svg>
  );
}

function Chat({ c }) {
  return (
    <div className="w-[270px] rotate-2 rounded-[22px] bg-[#ECE5DD] p-4 shadow-[0_22px_34px_-12px_rgba(30,26,20,.45)]">
      <div className="mb-3 flex items-center gap-2.5 border-b border-black/10 pb-3">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink">
          <Image src="/images/true-goat.png" alt="" width={22} height={22} className="h-[22px] w-[22px]" />
        </span>
        <span className="text-[13.5px] font-semibold text-ink">TRUE Granada</span>
      </div>
      <p className="ml-6 rounded-[12px] rounded-tr-[3px] bg-[#D9FDD3] px-3 py-2 text-[13px] leading-[1.45] text-ink">{c.chatGuest}</p>
      <p className="mr-10 mt-2 rounded-[12px] rounded-tl-[3px] bg-white px-3 py-2 text-[13px] leading-[1.45] text-ink">{c.chatTrue}</p>
    </div>
  );
}

function MiniReceipt({ c }) {
  const r = c.receipt;
  return (
    <div className="w-[200px] -rotate-2 drop-shadow-[0_18px_22px_rgba(30,26,20,.3)]">
      <div className="receipt-edge bg-[#FBF8F1] px-4 pb-6 pt-4 font-mono text-[11px] leading-[1.6] text-ink2">
        <p className="text-center font-serif text-[13px] font-bold text-ink">{r.title}</p>
        <p className="mt-2 flex justify-between gap-2"><span>{r.guests}</span><span>12</span></p>
        <p className="flex justify-between gap-2"><span>{r.per}</span><span>{r.money(COMMISSION)}</span></p>
        <p className="mt-2 flex justify-between border-t border-dashed border-ink3 pt-2 font-bold text-ink"><span>Total</span><span>{r.money(12 * COMMISSION)}</span></p>
      </div>
    </div>
  );
}

// ─── Calculator as the month's settlement receipt ────────────
function Calculator({ c }) {
  const r = c.receipt;
  const [guests, setGuests] = useState(20);
  const safe = Math.max(0, Math.min(999, Number.isFinite(guests) ? Math.round(guests) : 0));
  const total = useMotionValue(safe * COMMISSION);
  const totalText = useTransform(total, (v) => r.money(Math.round(v)));
  const reduce = useReducedMotion();

  useEffect(() => {
    const controls = animate(total, safe * COMMISSION, { duration: reduce ? 0 : 0.45, ease: 'easeOut' });
    return () => controls.stop();
  }, [safe, total, reduce]);

  return (
    <section className="relative overflow-hidden bg-ink py-24">
      <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-[1160px] items-center gap-14 px-7 lg:grid-cols-[1fr_440px]">
        <div>
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] text-white">{c.calcTitle}</h2>
          <label htmlFor="guests" className="mt-8 block text-[15px] text-white/70">{c.calcLabel}</label>
          <div className="mt-4 flex items-center gap-5">
            <input
              id="guests"
              type="range"
              min="0"
              max="100"
              value={Math.min(safe, 100)}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-full max-w-[380px] accent-[#C9A55A]"
            />
            <input
              type="number"
              min="0"
              max="999"
              inputMode="numeric"
              aria-label={c.calcLabel}
              value={safe}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="w-[84px] rounded-md border border-white/25 bg-white/5 px-2 py-2 text-center font-serif text-[22px] font-bold text-white focus:border-gold focus:outline-none"
            />
          </div>
          <p className="mt-6 max-w-[460px] text-[14px] leading-[1.65] text-white/55">{c.calcNote}</p>
        </div>

        <div className="relative mx-auto w-full max-w-[400px] rotate-[1.5deg]" aria-live="polite">
          <div className="receipt-edge bg-[#FBF8F1] px-6 pb-12 pt-8 font-mono text-[13px] leading-[1.7] sm:px-8 sm:text-[14px] text-ink2 shadow-[0_30px_60px_rgba(0,0,0,.45)]">
            <div className="flex flex-col items-center border-b border-dashed border-ink3/60 pb-4 text-center">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-ink">
                <Image src="/images/true-goat.png" alt="" width={40} height={40} className="h-10 w-10" />
              </span>
              <p className="mt-2 font-serif text-[18px] font-bold text-ink">{r.title}</p>
            </div>
            <p className="mt-4 flex justify-between gap-4"><span>{r.property}</span><span className="text-ink">{r.propertyName}</span></p>
            <p className="flex justify-between gap-4"><span>{r.guests}</span><span className="text-ink">{safe}</span></p>
            <p className="flex justify-between gap-4"><span>{r.per}</span><span className="text-ink">{r.money(COMMISSION)}</span></p>
            <div className="mt-4 flex items-end justify-between gap-4 border-t border-dashed border-ink3/60 pt-4">
              <span className="max-w-[130px] font-bold leading-[1.3] text-ink">{r.total}</span>
              <motion.span className="whitespace-nowrap font-serif text-[28px] font-bold leading-none text-ink sm:text-[34px]">{totalText}</motion.span>
            </div>
          </div>
          <span className="absolute -bottom-3 right-6 rotate-[-12deg] rounded-full border-[3px] border-sage bg-[#FBF8F1]/80 px-4 py-2 font-script text-[22px] leading-none text-sage">
            {r.stamp}
          </span>
        </div>
      </div>
    </section>
  );
}

// ─── Activities on real photos ───────────────────────────────
function Activities({ c }) {
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto max-w-[1160px] px-7">
        <h2 className="max-w-[620px] font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] text-ink">{c.expTitle}</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {c.activities.map((act) => (
            <figure key={act.name} className="group relative isolate aspect-[3/4] overflow-hidden rounded-[6px]">
              <Image src={act.img} alt={act.alt} fill sizes="(max-width: 768px) 100vw, 380px" className="-z-10 object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]" />
              <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(20,17,13,.92)_0%,rgba(20,17,13,.35)_50%,transparent_75%)]" />
              <figcaption className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-serif text-[22px] font-bold leading-[1.2]">{act.name}</p>
                <p className="mt-1 text-[14px] text-white/70">{act.detail}</p>
                <ul className="mt-3">
                  {act.prices.map((p) => (
                    <li key={p} className="text-[15px] font-semibold text-gold">{p}</li>
                  ))}
                </ul>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Who wins: photo + three statements ──────────────────────
function Wins({ c }) {
  return (
    <section className="bg-paper py-24">
      <div className="mx-auto grid max-w-[1160px] items-center gap-12 px-7 lg:grid-cols-[1fr_1.1fr]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[6px] max-lg:aspect-[4/3]">
          <Image src="/images/ebike-real-2.jpg" alt={c.winsAlt} fill sizes="(max-width: 1024px) 100vw, 540px" className="object-cover" />
        </div>
        <div>
          <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] text-ink">{c.winsTitle}</h2>
          <dl className="mt-8">
            {c.wins.map((win) => (
              <div key={win.who} className="border-t border-ink/15 py-6 last:border-b">
                <dt className="flex flex-wrap items-center gap-3 font-serif text-[24px] font-bold text-ink">
                  {win.who}
                  {win.mark && <span className="rounded-full bg-gold px-3 py-1 text-[12.5px] font-semibold text-ink">{win.mark}</span>}
                </dt>
                <dd className="mt-2 max-w-[520px] text-[15.5px] leading-[1.7] text-ink2">{win.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

// ─── Conditions band ─────────────────────────────────────────
function Conditions({ c }) {
  return (
    <section className="bg-gold px-7 py-14">
      <div className="mx-auto grid max-w-[1160px] gap-8 md:grid-cols-3 md:gap-0 md:divide-x md:divide-ink/20">
        {c.conditions.map((cond) => (
          <div key={cond.title} className="md:px-8 md:first:pl-0">
            <p className="font-serif text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-[1.1] text-ink">{cond.title}</p>
            <p className="mt-2 text-[15px] leading-[1.6] text-ink/75">{cond.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

// ─── FAQ (accordion) ─────────────────────────────────────────
function Faq({ c }) {
  const [open, setOpen] = useState(0);
  return (
    <section className="bg-cream py-24">
      <div className="mx-auto grid max-w-[1160px] gap-10 px-7 lg:grid-cols-[1fr_1.6fr]">
        <h2 className="font-serif text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] text-ink">{c.faqTitle}</h2>
        <div>
          {c.faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className="border-b border-ink/15">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-5 text-left"
                >
                  <span className="font-serif text-[19px] font-bold text-ink">{f.q}</span>
                  <span className={`text-[26px] leading-none text-gold2 transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`} aria-hidden="true">+</span>
                </button>
                <div className="grid transition-[grid-template-rows] duration-300 ease-in-out" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                  <div className="overflow-hidden">
                    <p className="max-w-[620px] pb-6 text-[15.5px] leading-[1.75] text-ink2">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Final call over the Albaicín ────────────────────────────
function FinalCta({ c, waHref }) {
  return (
    <section className="relative isolate overflow-hidden px-7 py-28">
      <Image src="/images/cta-final-bg.jpg" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,17,13,.9)_0%,rgba(20,17,13,.6)_60%,rgba(20,17,13,.35)_100%)]" />
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-between gap-10">
        <div className="max-w-[560px]">
          <h2 className="font-serif text-[clamp(2.2rem,5vw,3.6rem)] font-bold leading-[1.05] text-white">{c.finalTitle}</h2>
          <p className="mt-4 text-[17px] leading-[1.7] text-white/75">{c.finalText}</p>
          <div className="mt-8">
            <WaButton href={waHref} label={c.cta} />
          </div>
        </div>
        <Image src="/images/true-goat.png" alt="" width={200} height={200} className="h-[170px] w-[170px] drop-shadow-[0_14px_24px_rgba(0,0,0,.5)] max-md:hidden" />
      </div>
    </section>
  );
}

function WaButton({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2.5 rounded bg-wa px-8 py-4 text-[15px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <WhatsAppIcon size={17} />
      {label}
    </a>
  );
}
