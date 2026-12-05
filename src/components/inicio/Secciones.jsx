'use client';

import Image from 'next/image';
import Link from '@/i18n/Link';
import { useLanguage } from '@/i18n/LanguageContext';
import { ruta } from '@/i18n/rutas';
import { disenaHref } from '@/lib/disena';
import { whatsappLink } from '@/lib/whatsapp';
import { AGENDA_CREW, RESENAS } from '@/data/crew';
import CabraCamino from '@/components/CabraCamino';

const M = 'px-[clamp(20px,4.4vw,64px)]';

/* ── Así es una salida ─────────────────────────────────────── */

const SALIDA = {
  es: {
    titulo: 'Una salida tiene tres momentos.',
    pasos: [
      { cuando: 'Primero', h: 'Quedamos en Plaza Larga', p: 'Te damos bici y casco y te presentamos al resto por tu nombre. Aquí nadie se queda solo en una esquina.', img: '/images/ebike-real-1.jpg', alt: 'Dos guías de TRUE con sus e-bikes' },
      { cuando: 'Después', h: 'La ruta la eliges tú', p: 'Miradores, Sacromonte, la Alhambra vista desde arriba. La e-bike sube las cuestas; tú miras.', img: '/images/ebike-real-2.jpg', alt: 'Ciclista subiendo una calle del Albaicín' },
      { cuando: 'Al final', h: 'Acabamos juntos', p: 'Bicis devueltas y algo en común para cerrar la tarde. Lo vota el grupo.', img: '/images/ebike-real-4.jpg', alt: 'Grupo con e-bikes en un mirador sobre Granada' },
    ],
  },
  en: {
    titulo: 'A ride has three moments.',
    pasos: [
      { cuando: 'First', h: 'We meet in Plaza Larga', p: 'You get a bike and a helmet, and we introduce you to everyone by name. Nobody ends up alone in a corner.', img: '/images/ebike-real-1.jpg', alt: 'Two TRUE guides with their e-bikes' },
      { cuando: 'Then', h: 'You choose the route', p: 'Viewpoints, the Sacromonte, the Alhambra seen from above. The e-bike does the hills; you look around.', img: '/images/ebike-real-2.jpg', alt: 'Rider going up an Albaicín street' },
      { cuando: 'At the end', h: 'We finish together', p: 'Bikes returned, then something together to close the evening. The group votes on it.', img: '/images/ebike-real-4.jpg', alt: 'Group with e-bikes at a viewpoint over Granada' },
    ],
  },
};

export function AsiEsUnaSalida() {
  const { lang } = useLanguage();
  const c = SALIDA[lang];
  const formas = ['aspect-[4/5] max-md:aspect-square', 'aspect-[2/3]', 'aspect-[3/2]'];
  const desplaza = ['', 'md:mt-[clamp(40px,9vw,140px)] max-md:ml-auto max-md:w-[78%]', 'md:mt-[clamp(16px,3vw,48px)]'];

  return (
    <section className={`claro ${M} pt-[clamp(72px,11vw,170px)] pb-[clamp(40px,6vw,90px)]`}>
      <h2 className="reveal t-titulo max-w-[13em] text-[clamp(36px,5.2vw,78px)] text-white">{c.titulo}</h2>
      <ol className="reveal-group mt-[clamp(36px,5vw,72px)] grid items-start gap-[clamp(14px,2vw,30px)] max-md:gap-11 md:grid-cols-[5fr_4fr_6fr]">
        {c.pasos.map((p, i) => (
          <li key={p.h} className={`reveal ${desplaza[i]}`}>
            <div className={`relative overflow-hidden rounded-md ${formas[i]}`}>
              <Image src={p.img} alt={p.alt} fill sizes="(max-width: 768px) 100vw, 40vw" className="object-cover" />
            </div>
            <p className="mt-4 font-titulo text-[15px] text-beige">{p.cuando}</p>
            <h3 className="mt-1 font-titulo text-[clamp(22px,2.1vw,30px)] leading-[1.1] tracking-[-.015em] text-white">{p.h}</h3>
            <p className="mt-2 max-w-[26em] text-[18px] leading-[1.5] text-humo">{p.p}</p>
          </li>
        ))}
      </ol>
      <CabraCamino className="mt-[clamp(40px,6vw,90px)]" />
    </section>
  );
}

/* ── Entrada a «Diseña tu Granada» ─────────────────────────── */

const DISENA = {
  es: {
    titulo: 'Granada no se visita. Se diseña.',
    texto: 'Dinos con quién vienes y qué te apetece ver: miradores, el Sacromonte, la Alhambra desde arriba. Te proponemos la ruta con duración y precio.',
    boton: 'Diseñar mi ruta',
    alt: 'Camiseta de TRUE con la Cabra frente a la Alhambra',
  },
  en: {
    titulo: "Granada isn't visited. It's designed.",
    texto: 'Tell us who you are coming with and what you want to see: viewpoints, the Sacromonte, the Alhambra from above. We send you the route with duration and price.',
    boton: 'Design my route',
    alt: 'TRUE t-shirt with the goat in front of the Alhambra',
  },
};

export function EntradaDisena() {
  const { lang } = useLanguage();
  const c = DISENA[lang];
  return (
    <section id="disena" className="relative flex min-h-[min(92vh,820px)] items-center overflow-hidden max-md:items-end">
      <Image src="/images/ebike-cover.jpg" alt={c.alt} fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.82),rgba(0,0,0,.5)_42%,rgba(0,0,0,0)_70%)] max-md:bg-[linear-gradient(180deg,rgba(0,0,0,.1),rgba(0,0,0,.85)_62%)]" />
      <div className={`relative w-full max-w-[700px] py-16 ${M}`}>
        <h2 className="reveal t-titulo text-[clamp(40px,5.4vw,84px)] text-white">{c.titulo}</h2>
        <p className="reveal mb-7 mt-5 max-w-[24em] text-[19px] leading-[1.5] text-hueso">{c.texto}</p>
        <a href={ruta(lang, disenaHref())} className="boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">
          {c.boton}
        </a>
      </div>
    </section>
  );
}

/* ── TRUE Crew ─────────────────────────────────────────────── */

const CREW = {
  es: {
    titulo: 'El hostel sin paredes.',
    texto: 'Plaza Larga es el salón y el grupo de WhatsApp, el tablón de recepción. Duermas donde duermas, aquí conoces gente: salidas compartidas en e-bike y planes que se proponen en el propio grupo.',
    regla: 'Nuestra regla de recepción: nadie se queda solo en un rincón.',
    agenda: 'Esta semana',
    boton: 'Entrar al TRUE Crew',
    mensaje: 'Hola TRUE, quiero entrar al TRUE Crew.',
  },
  en: {
    titulo: 'The hostel without walls.',
    texto: "Plaza Larga is the common room and the WhatsApp group is the reception board. Wherever you're sleeping, this is where you meet people: shared e-bike rides and plans the group comes up with.",
    regla: 'Our reception rule: nobody is left alone in a corner.',
    agenda: 'This week',
    boton: 'Join the TRUE Crew',
    mensaje: "Hi TRUE, I'd like to join the TRUE Crew.",
  },
};

export function TrueCrew() {
  const { lang } = useLanguage();
  const c = CREW[lang];
  const agenda = AGENDA_CREW.filter((a) => a.confirmado);

  return (
    <section id="crew" className={`${M} py-[clamp(80px,11vw,170px)]`}>
      <div className="grid gap-[clamp(30px,6vw,110px)] md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-end">
        <div className="reveal">
          <p className="font-titulo text-[18px] text-naranja">TRUE Crew</p>
          <h2 className="t-titulo mt-2 text-[clamp(44px,6.4vw,104px)] text-white">{c.titulo}</h2>
        </div>
        <div className="reveal">
          <p className="text-[19px] leading-[1.55] text-hueso">{c.texto}</p>
          <p className="mt-4 text-[19px] italic leading-[1.5] text-beige">{c.regla}</p>
          <a
            href={whatsappLink(c.mensaje)}
            target="_blank"
            rel="noreferrer"
            className="mt-7 boton border-[1.5px] border-white px-7 py-[14px] font-titulo text-[18px] text-white transition-colors hover:border-naranja hover:bg-naranja hover:text-black"
          >
            {c.boton}
          </a>
        </div>
      </div>

      {agenda.length > 0 && (
        <div className="mt-14">
          <h3 className="font-titulo text-[20px] text-beige">{c.agenda}</h3>
          <ul className="mt-4 border-t border-raya">
            {agenda.map((a) => (
              <li key={a.id} className="grid grid-cols-[8em_1fr_auto] items-baseline gap-6 border-b border-raya py-5 max-md:grid-cols-1 max-md:gap-1">
                <span className="font-titulo text-[18px] text-white">{a.cuando[lang]}</span>
                <span className="text-[18px] text-hueso">{a.que[lang]}</span>
                <span className="font-titulo text-[17px] text-beige">{a.precio[lang]}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/* ── Prueba social: oculta hasta tener reseñas reales ─────── */

export function PruebaSocial() {
  const { lang } = useLanguage();
  if (RESENAS.length === 0) return null;
  return (
    <section className={`${M} pb-[clamp(72px,10vw,150px)]`}>
      <ul className="grid gap-10 md:grid-cols-3">
        {RESENAS.map((r) => (
          <li key={r.id}>
            <blockquote className="text-[21px] italic leading-[1.45] text-hueso">«{r.texto[lang] ?? r.texto.es}»</blockquote>
            <p className="mt-3 font-titulo text-[16px] text-beige">{r.autor}, {r.fuente}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── Winter Escape: solo lista de espera ──────────────────── */

const WINTER = {
  es: {
    titulo: 'Winter Escape',
    fecha: 'Del 18 al 24 de enero de 2027',
    texto: 'Una semana en Granada para parejas y grupos pequeños: vía ferrata, nieve en Sierra Nevada, e-bike y flamenco. Las plazas son pocas y aún no abrimos reservas.',
    boton: 'Apuntarme a la lista de espera',
    ver: 'Ver el programa',
    mensaje: 'Hola TRUE, quiero apuntarme a la lista de espera del Winter Escape (18-24 de enero de 2027).',
  },
  en: {
    titulo: 'Winter Escape',
    fecha: '18 to 24 January 2027',
    texto: 'A week in Granada for couples and small groups: via ferrata, snow in Sierra Nevada, e-bikes and flamenco. Places are few and bookings are not open yet.',
    boton: 'Join the waiting list',
    ver: 'See the programme',
    mensaje: "Hi TRUE, I'd like to join the Winter Escape waiting list (18-24 January 2027).",
  },
};

export function WinterEscape() {
  const { lang } = useLanguage();
  const c = WINTER[lang];
  return (
    <section className="relative overflow-hidden">
      <Image src="/images/cta-final-bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-black/70" />
      <div className={`relative grid gap-8 py-[clamp(64px,8vw,120px)] md:grid-cols-[1fr_1fr] md:items-end ${M}`}>
        <div>
          <p className="font-titulo text-[18px] text-beige">{c.fecha}</p>
          <h2 className="t-titulo mt-2 text-[clamp(44px,6vw,96px)] text-white">{c.titulo}</h2>
        </div>
        <div>
          <p className="max-w-[30em] text-[19px] leading-[1.55] text-hueso">{c.texto}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={whatsappLink(c.mensaje)} target="_blank" rel="noreferrer" className="boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">
              {c.boton}
            </a>
            <Link href="/winter-escape" className="font-titulo text-[17px] text-white underline underline-offset-[6px]">
              {c.ver}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Quiénes somos ─────────────────────────────────────────── */

const QUIENES = {
  es: {
    titulo: 'Venimos de la recepción de un hostel.',
    texto: 'Detrás del mostrador aprendimos lo que más pregunta quien llega a Granada: qué hago hoy y con quién. TRUE es nuestra respuesta: una salida con gente, un guía local y la ciudad vista desde arriba.',
    alt: 'El equipo de TRUE con sus e-bikes',
    boton: 'Escríbenos',
  },
  en: {
    titulo: 'We come from behind a hostel reception desk.',
    texto: 'Working reception taught us what every new arrival in Granada asks: what should I do today, and who with? TRUE is our answer: a ride with people, a local guide and the city seen from above.',
    alt: 'The TRUE team with their e-bikes',
    boton: 'Message us',
  },
};

export function QuienesSomos() {
  const { lang } = useLanguage();
  const c = QUIENES[lang];
  return (
    <section className={`claro ${M} py-[clamp(80px,11vw,170px)]`}>
     <div className="grid gap-[clamp(30px,6vw,110px)] md:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] md:items-center">
      <div className="reveal relative aspect-[2048/928] overflow-hidden rounded-md max-md:aspect-[4/3]">
        <Image src="/images/team-1.jpg" alt={c.alt} fill sizes="(max-width: 768px) 100vw, 55vw" className="object-cover" />
      </div>
      <div className="reveal">
        <h2 className="t-titulo text-[clamp(36px,4.4vw,68px)] text-white">{c.titulo}</h2>
        <p className="mt-5 max-w-[28em] text-[19px] leading-[1.55] text-hueso">{c.texto}</p>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="mt-7 inline-block font-titulo text-[18px] text-white underline underline-offset-[6px] hover:text-naranja">
          {c.boton}
        </a>
      </div>
     </div>
      <CabraCamino className="mt-[clamp(48px,7vw,100px)]" inicio={0} fin={0.8} />
    </section>
  );
}
