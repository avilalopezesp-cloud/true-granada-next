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
// e-bike) the price by group size — next to a real photo of the activity.
function Practical({ exp, ui }) {
  const rows = [
    { label: ui.meeting, value: exp.meeting, Icon: IconPin },
    { label: ui.bring, value: exp.bring, Icon: IconBag },
    { label: ui.language, value: exp.languages, Icon: IconChat },
  ];
  const photo = exp.journey.stops[0]?.media;
  return (
    <section className="bg-paper pb-24">
      <div className="mx-auto grid max-w-[1160px] items-stretch gap-12 px-7 lg:grid-cols-[1fr_1.15fr]">
        <div className="relative min-h-[380px] overflow-hidden rounded-[6px]">
          <Image src={photo?.type === 'image' ? photo.src : exp.cover} alt={exp.name} fill sizes="(max-width: 1024px) 100vw, 540px" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(20,17,13,.85)_0%,transparent_55%)]" />
          <p className="absolute bottom-6 left-6 right-6 font-serif text-[clamp(1.5rem,2.6vw,2rem)] font-bold leading-[1.15] text-white">{exp.tagline}</p>
        </div>

        <div className="flex flex-col justify-center">
          <h2 className="font-serif text-[clamp(1.8rem,3.5vw,2.6rem)] font-bold leading-[1.1] text-ink">{ui.practical}</h2>
          <dl className="mt-7">
            {rows.map(({ label, value, Icon }) => (
              <div key={label} className="flex gap-4 border-t border-ink/15 py-4">
                <Icon className="mt-0.5 h-6 w-6 flex-shrink-0 text-gold2" />
                <div>
                  <dt className="font-serif text-[17px] font-bold text-ink">{label}</dt>
                  <dd className="mt-0.5 text-[15px] leading-[1.6] text-ink2">{value}</dd>
                </div>
              </div>
            ))}
            <div className="flex gap-4 border-y border-ink/15 py-4">
              <IconCheck className="mt-0.5 h-6 w-6 flex-shrink-0 text-gold2" />
              <div>
                <dt className="font-serif text-[17px] font-bold text-ink">{ui.includes}</dt>
                <dd className="mt-0.5">
                  <ul className="text-[15px] leading-[1.7] text-ink2">
                    {exp.includes.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                </dd>
              </div>
            </div>
          </dl>

          {exp.priceTiers && (
            <div className="mt-8">
              <p className="font-serif text-[17px] font-bold text-ink">{ui.pricePerPerson}</p>
              <ul className="mt-3 grid grid-cols-3 gap-3">
                {exp.priceTiers.map((tier) => {
                  const people = Number(tier.people.match(/\d+(?!.*\d)/)?.[0] ?? 3);
                  return (
                    <li key={tier.people} className="rounded-[6px] bg-ink px-4 py-4 text-white">
                      <span className="flex flex-wrap gap-[3px]" aria-hidden="true">
                        {Array.from({ length: people }, (_, k) => <IconPerson key={k} className="h-4 w-3 text-gold" />)}
                      </span>
                      <span className="mt-2 block text-[13px] text-white/65">{tier.people}</span>
                      <span className="mt-1 block font-serif text-[26px] font-bold leading-none">{tier.price} €<span className="ml-1 font-sans text-[12px] font-normal text-white/55">{ui.perPerson}</span></span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 text-[13.5px] text-ink3">{ui.smallGroup}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function IconPin({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}
function IconBag({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M7 8V6.5A2.5 2.5 0 019.5 4h5A2.5 2.5 0 0117 6.5V8" />
      <rect x="4.5" y="8" width="15" height="12" rx="3" />
      <path d="M9 13h6" />
    </svg>
  );
}
function IconChat({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M4 5.5h11a2 2 0 012 2V13a2 2 0 01-2 2H9l-4 3.5V15H4a2 2 0 01-2-2V7.5a2 2 0 012-2z" />
      <path d="M17 9h3a2 2 0 012 2v5a2 2 0 01-2 2h-1v2.5L16 18h-3" />
    </svg>
  );
}
function IconCheck({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12.5l2.6 2.5L16 9.5" />
    </svg>
  );
}
function IconPerson({ className }) {
  return (
    <svg viewBox="0 0 12 16" fill="currentColor" className={className} aria-hidden="true">
      <circle cx="6" cy="3.5" r="3" />
      <path d="M0.5 16c0-3.6 2.4-6.5 5.5-6.5s5.5 2.9 5.5 6.5z" />
    </svg>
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
