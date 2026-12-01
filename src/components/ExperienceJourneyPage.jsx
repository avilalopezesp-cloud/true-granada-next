'use client';

import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WhatsAppIcon from '@/components/icons/WhatsAppIcon';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';

const UI = {
  es: {
    bookWhatsApp: 'Reservar por WhatsApp',
    seeJourney: 'Ver el recorrido ↓',
    from: 'Desde',
    duration: 'Duración',
    group: 'Grupo',
    level: 'Nivel',
    theExperience: 'La experiencia',
    theJourney: 'El recorrido',
    practical: 'Lo práctico',
    meeting: 'Punto de encuentro',
    bring: 'Qué llevar',
    language: 'Idioma',
    includes: 'Qué incluye',
    pricePerPerson: 'Precio por persona',
    perPerson: '/pers.',
    smallGroup: '¿Sois menos de 3? Escríbenos y vemos opciones.',
  },
  en: {
    bookWhatsApp: 'Book on WhatsApp',
    seeJourney: 'See the journey ↓',
    from: 'From',
    duration: 'Duration',
    group: 'Group',
    level: 'Level',
    theExperience: 'The experience',
    theJourney: 'The journey',
    practical: 'Good to know',
    meeting: 'Meeting point',
    bring: 'What to bring',
    language: 'Language',
    includes: "What's included",
    pricePerPerson: 'Price per person',
    perPerson: '/person',
    smallGroup: 'Fewer than 3 of you? Message us and we will look at options.',
  },
};

// Shared "recorrido" detail-page template for a single bookable experience —
// each experience's own route file just supplies its data + bespoke hero/
// closing copy, so the layout only lives in one place.
export default function ExperienceJourneyPage({ exp, headline, stopsTitle, closingTitle, closingText }) {
  const { lang } = useLanguage();
  const ui = UI[lang];
  const waHref = whatsappLink(exp.wa);
  const { journey } = exp;

  return (
    <>
      <Nav />

      <section className="relative flex min-h-[92vh] items-end overflow-hidden px-7 pb-16 pt-24">
        <div className="absolute inset-0 z-0 overflow-hidden bg-ink">
          <Image src={exp.cover} alt={exp.name} fill priority className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(30,26,20,.22)_0%,rgba(30,26,20,.72)_70%,rgba(30,26,20,.92)_100%)]" />
        </div>

        <div className="relative z-[2] mx-auto w-full max-w-[1160px]">
          <p className="fade-up mb-[18px] flex items-center gap-3.5 text-[13px] font-bold uppercase tracking-[.2em] text-gold before:h-0.5 before:w-[34px] before:bg-gold before:content-['']">
            {exp.cat}
          </p>
          <h1 className="fade-up mb-5 max-w-[720px] font-serif text-[clamp(2.4rem,6vw,4.4rem)] font-bold leading-[1.05] tracking-[-.02em] text-white [animation-delay:.15s]">
            {headline}
          </h1>
          <p className="fade-up mb-8 max-w-[520px] text-[17px] font-normal leading-[1.7] text-white/80 [animation-delay:.3s]">
            {exp.tagline}
          </p>

          <div className="fade-up mb-9 flex flex-wrap gap-x-8 gap-y-3 border-y border-white/15 py-4 [animation-delay:.4s]">
            <Fact label={ui.from} value={`${exp.price}€`} />
            <Fact label={ui.duration} value={exp.dur} />
            <Fact label={ui.group} value={exp.group} />
            <Fact label={ui.level} value={exp.level} />
          </div>

          <div className="fade-up flex flex-wrap gap-3.5 [animation-delay:.55s]">
            <a
              href={waHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded bg-wa px-7 py-[15px] text-sm font-semibold tracking-[.02em] text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
            >
              <WhatsAppIcon size={16} />
              {ui.bookWhatsApp}
            </a>
            <a
              href="#recorrido"
              className="inline-flex items-center gap-2 rounded border-[1.5px] border-white/40 px-[26px] py-3.5 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:border-gold2 hover:text-gold2"
            >
              {ui.seeJourney}
            </a>
          </div>
        </div>
      </section>

      <section className="bg-paper py-20">
        <div className="reveal mx-auto max-w-[760px] px-7 text-center">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{ui.theExperience}</p>
          <p className="mb-5 text-lg font-normal leading-[1.75] text-ink">{exp.desc}</p>
          <p className="font-serif text-[19px] font-normal italic leading-[1.6] text-ink2">&quot;{exp.why}&quot;</p>
        </div>
      </section>

      <Practical exp={exp} ui={ui} />

      <section className="bg-cream py-24" id="recorrido">
        <div className="mx-auto max-w-[1160px] px-7">
          <div className="reveal mb-20 text-center">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{ui.theJourney}</p>
            <h2 className="mx-auto max-w-[560px] font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-[1.15]">
              {stopsTitle}
            </h2>
          </div>

          <div className="flex flex-col gap-20 max-[860px]:gap-14">
            {journey.stops.map((stop, i) => (
              <Stop key={stop.n} stop={stop} name={exp.name} reverse={i % 2 === 1} />
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(201,165,90,.08),transparent_65%)]" />
        <div className="reveal relative mx-auto max-w-[640px] px-7 text-center">
          <h2 className="mb-4 font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-[1.15] text-white">
            {closingTitle}
          </h2>
          <p className="mx-auto mb-8 max-w-[420px] text-[15px] leading-[1.7] text-white/60">
            {closingText}
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded bg-wa px-8 py-4 text-sm font-semibold tracking-[.02em] text-white transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <WhatsAppIcon size={16} />
            {ui.bookWhatsApp}
          </a>
        </div>
      </section>

      <Footer />
    </>
  );
}

// Meeting point, what to bring, language, what's included and (for the
// e-bike) the price by group size.
function Practical({ exp, ui }) {
  const rows = [
    { label: ui.meeting, value: exp.meeting },
    { label: ui.bring, value: exp.bring },
    { label: ui.language, value: exp.languages },
  ];
  return (
    <section className="bg-paper pb-20">
      <div className="reveal mx-auto grid max-w-[1000px] gap-6 px-7 md:grid-cols-2">
        <div className="rounded-xl border border-black/10 bg-cream p-7">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{ui.practical}</p>
          <dl className="flex flex-col gap-4">
            {rows.map((row) => (
              <div key={row.label}>
                <dt className="text-[12px] font-semibold uppercase tracking-[.1em] text-ink3">{row.label}</dt>
                <dd className="mt-1 text-[15px] leading-[1.6] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="rounded-xl border border-black/10 bg-cream p-7">
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[.22em] text-gold2">{ui.includes}</p>
          <ul className="flex flex-col gap-2.5">
            {exp.includes.map((item) => (
              <li key={item} className="flex items-start gap-3 text-[15px] leading-[1.5] text-ink">
                <span className="font-extrabold text-gold2" aria-hidden="true">✓</span>
                {item}
              </li>
            ))}
          </ul>
          {exp.priceTiers && (
            <div className="mt-6 border-t border-black/10 pt-5">
              <p className="mb-3 text-[12px] font-semibold uppercase tracking-[.1em] text-ink3">{ui.pricePerPerson}</p>
              <ul className="flex flex-col gap-1.5">
                {exp.priceTiers.map((tier) => (
                  <li key={tier.people} className="flex justify-between text-[15px] text-ink">
                    <span>{tier.people}</span>
                    <span className="font-serif font-bold">{tier.price} € <span className="text-[12px] font-normal text-ink3">{ui.perPerson}</span></span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[13px] text-ink3">{ui.smallGroup}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value }) {
  return (
    <div>
      <span className="block text-[10.5px] uppercase tracking-[.1em] text-white/50">{label}</span>
      <span className="block font-serif text-lg font-bold text-white">{value}</span>
    </div>
  );
}

function Stop({ stop, name, reverse }) {
  return (
    <div className="reveal grid grid-cols-2 items-center gap-14 max-[860px]:grid-cols-1 max-[860px]:gap-6">
      <div className={`${reverse ? 'order-2' : 'order-1'} max-[860px]:order-1`}>
        <StopMedia stop={stop} name={name} />
      </div>
      <div className={`${reverse ? 'order-1' : 'order-2'} max-[860px]:order-2`}>
        <span className="mb-3 block font-serif text-5xl font-bold text-gold/25">{String(stop.n).padStart(2, '0')}</span>
        <h3 className="mb-3 font-serif text-2xl font-bold text-ink">{stop.title}</h3>
        <p className="text-[15px] leading-[1.8] text-ink2">{stop.text}</p>
      </div>
    </div>
  );
}

function StopMedia({ stop, name }) {
  if (stop.media.type === 'video') {
    return (
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={stop.media.poster}
        className="aspect-[4/5] w-full rounded-[10px] object-cover"
      >
        <source src={stop.media.src} type="video/mp4" />
      </video>
    );
  }
  return (
    <Image
      src={stop.media.src}
      alt={`${name} — ${stop.title}`}
      width={800}
      height={1000}
      className="aspect-[4/5] w-full rounded-[10px] object-cover"
    />
  );
}
