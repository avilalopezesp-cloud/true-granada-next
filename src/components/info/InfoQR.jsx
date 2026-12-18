'use client';

// Páginas del QR de la cargo bike (/info y subpáginas).
// El QR impreso en la bici lleva a https://www.betrue.es/info?src=bici, así que esta ruta
// tiene que existir tal cual. Quien escanea suele ser turista: idioma automático
// (español si el móvil está en español, si no inglés) con botón ES/EN.
// El inglés del resto de la web está escondido, por eso aquí va dentro de la misma página.

import './info.css';
import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { whatsappLink } from '@/lib/whatsapp';

const INSTAGRAM = 'https://instagram.com/betrue.esp';
const MAPS = 'https://www.google.com/maps/search/?api=1&query=Plaza+Larga%2C+Albaic%C3%ADn%2C+Granada';
const MAPA_EMBED = 'https://maps.google.com/maps?q=Plaza%20Larga%2C%20Granada&z=17&output=embed';

const T = {
  es: {
    kicker: 'Nos has pillado',
    titulo: <>¿Has visto la bici? <em>Somos TRUE.</em></>,
    lead: 'Salidas en e-bike por el Albaicín, barranquismo y vía ferrata en grupos pequeños, con gente local. Aquí lo tienes todo en un minuto.',
    tarjetas: {
      'que-hacemos': ['Qué hacemos', 'E-bike, barranquismo y vía ferrata'],
      'quienes-somos': ['Quiénes somos', 'Nacimos en un hostel social'],
      donde: ['Dónde estamos', 'Plaza Larga, en el Albaicín'],
      crew: ['Únete a la crew', 'El hostel sin paredes de Granada'],
    },
    wa: 'Escríbenos por WhatsApp',
    waMsg: 'Hola TRUE 👋 Os he visto con la bici. ¿Me contáis más?',
    ig: 'Síguenos en Instagram',
    web: 'Ver la web completa',
    volver: '← Volver',
    desde: 'desde',
    verMas: 'Ver la salida',
    notaPrecio: 'Precios por persona. La e-bike baja de precio cuanto más grande es el grupo.',
    detalle: {
      ebike: '2 h 30 desde Plaza Larga, nivel fácil',
      barranquismo: '4–5 h en Río Verde, para principiantes',
      ferrata: '3–4 h, sin experiencia previa',
    },
    queHacemos: { kicker: 'Qué hacemos', titulo: 'Tres maneras de vivir Granada' },
    quienes: {
      kicker: 'Quiénes somos',
      titulo: 'Nacimos en un hostel social',
      p1: 'Somos Fernando y Sebas. Venimos de la recepción de hostels: Fernando llevó uno durante 7 años. Lo que mejor sabemos hacer es juntar a gente que no se conoce y que la tarde acabe con amigos.',
      p2: 'Aquí no vendemos la bici, vendemos el momento: la gente con la que vas, los rincones del barrio y cómo acaba el día.',
      trueT: 'Qué significa T.R.U.E.',
      noSomos: 'Lo que no somos',
      noSomosP: 'Ni un pub crawl de borrachera ni un free tour más. Grupos pequeños y respeto a los vecinos del Albaicín.',
      letras: [['T', 'Travel', 'Viaja'], ['R', 'Ride', 'Pedalea'], ['U', 'Unite', 'Conecta'], ['E', 'Explore', 'Explora']],
    },
    donde: {
      kicker: 'Dónde estamos',
      titulo: 'Plaza Larga, en el Albaicín',
      p1: 'Es nuestra base: las salidas en e-bike empiezan y acaban aquí. Las bicis no salen de la plaza hacia los hostels; vienes tú, y aquí conoces al grupo.',
      p2: 'El barranquismo es en Río Verde, a unos 45 minutos de Granada, y la vía ferrata, a unos 20 minutos.',
      mapa: 'Abrir en Google Maps',
    },
    crew: {
      kicker: 'TRUE Crew',
      titulo: 'Duermas donde duermas, en Granada tienes un salón',
      p1: 'Es el hostel sin paredes: planes compartidos para conocer gente de todo el mundo y gente del barrio. Vengas solo, en pareja o con amigos.',
      planesT: 'Planes que estamos preparando',
      planes: [
        ['plan-golden-hour', 'Golden Hour Ride', 'Salida en e-bike al atardecer'],
        ['plan-mesa-larga', 'La Mesa Larga', 'Cena compartida en un bar del barrio'],
        ['plan-intercambio', 'Intercambio', 'Idiomas en un mirador'],
        ['plan-ride-lento', 'Ride lento', 'Paseo tranquilo y desayuno'],
      ],
      fechas: 'Las fechas las avisamos por Instagram y WhatsApp.',
      waMsg: 'Hola TRUE 👋 Os he visto con la bici. Quiero apuntarme a la crew.',
      unirme: 'Quiero apuntarme',
    },
  },
  en: {
    kicker: 'You spotted us',
    titulo: <>Seen the bike? <em>We are TRUE.</em></>,
    lead: 'E-bike rides through the Albaicín, canyoning and via ferrata in small groups, with local people. Everything you need, in one minute.',
    tarjetas: {
      'que-hacemos': ['What we do', 'E-bike, canyoning and via ferrata'],
      'quienes-somos': ['Who we are', 'Born in a social hostel'],
      donde: ['Where we are', 'Plaza Larga, in the Albaicín'],
      crew: ['Join the crew', 'The hostel without walls in Granada'],
    },
    wa: 'Message us on WhatsApp',
    waMsg: 'Hi TRUE 👋 I saw your bike. Can you tell me more?',
    ig: 'Follow us on Instagram',
    web: 'See the full website',
    volver: '← Back',
    desde: 'from',
    verMas: 'See the ride',
    notaPrecio: 'Prices per person. The e-bike gets cheaper the bigger the group.',
    detalle: {
      ebike: '2 h 30 from Plaza Larga, easy level',
      barranquismo: '4–5 h in Río Verde, beginners welcome',
      ferrata: '3–4 h, no experience needed',
    },
    queHacemos: { kicker: 'What we do', titulo: 'Three ways to live Granada' },
    quienes: {
      kicker: 'Who we are',
      titulo: 'Born in a social hostel',
      p1: 'We are Fernando and Sebas. We come from hostel reception desks: Fernando ran one for 7 years. What we do best is bring strangers together so the evening ends with friends.',
      p2: "We don't sell the bike, we sell the moment: the people you ride with, the corners of the neighbourhood and how the day ends.",
      trueT: 'What T.R.U.E. means',
      noSomos: 'What we are not',
      noSomosP: 'Not a boozy pub crawl and not just another free tour. Small groups and respect for the people who live in the Albaicín.',
      letras: [['T', 'Travel', ''], ['R', 'Ride', ''], ['U', 'Unite', ''], ['E', 'Explore', '']],
    },
    donde: {
      kicker: 'Where we are',
      titulo: 'Plaza Larga, in the Albaicín',
      p1: 'This is our base: e-bike rides start and finish here. You come to the square, and this is where you meet the group.',
      p2: 'Canyoning is in Río Verde, about 45 minutes from Granada, and the via ferrata about 20 minutes away.',
      mapa: 'Open in Google Maps',
    },
    crew: {
      kicker: 'TRUE Crew',
      titulo: 'Wherever you sleep, Granada has a common room for you',
      p1: 'The hostel without walls: shared plans to meet travellers from all over the world and people from the neighbourhood. Solo, as a couple or with friends.',
      planesT: "Plans we're getting ready",
      planes: [
        ['plan-golden-hour', 'Golden Hour Ride', 'Sunset e-bike ride'],
        ['plan-mesa-larga', 'The Long Table', 'Shared dinner in a local bar'],
        ['plan-intercambio', 'Exchange', 'Languages at a viewpoint'],
        ['plan-ride-lento', 'Slow ride', 'Easy ride and breakfast'],
      ],
      fechas: 'We post the dates on Instagram and WhatsApp.',
      waMsg: 'Hi TRUE 👋 I saw your bike. I want to join the crew.',
      unirme: 'Count me in',
    },
  },
};

const FOTOS = {
  'que-hacemos': '/images/ebike-cover.jpg',
  'quienes-somos': '/images/team-1.jpg',
  donde: '/images/ebike-real-1.jpg',
  crew: '/images/ebike-real-3.jpg',
};

const ORDEN = ['ebike', 'barranquismo', 'ferrata'];

// Datos de la web nueva (rediseno-2027), copiados aquí para no tocar el resto de betrue.es.
const EXP = {
  ebike: { precio: '45', foto: '/images/ebike-cover.jpg', url: '/experiencias/ebike',
    nombre: { es: 'E-bike por el Albaicín', en: 'E-bike through the Albaicín' },
    frase: { es: 'El Albaicín al atardecer, sin esfuerzo, con vistas a la Alhambra', en: 'The Albaicín at sunset, effortless, with Alhambra views' } },
  barranquismo: { precio: '55', foto: '/images/canyoning-waterfall.jpg', url: '/experiencias/barranquismo',
    nombre: { es: 'Barranquismo en Río Verde', en: 'Canyoning in Río Verde' },
    frase: { es: 'Saltos, toboganes naturales y rápeles en aguas turquesa', en: 'Jumps, natural slides and rappels in turquoise water' } },
  ferrata: { precio: '55', foto: '/images/ferrata-cover.jpg', url: '/experiencias/ferrata',
    nombre: { es: 'Vía Ferrata Granada', en: 'Via Ferrata Granada' },
    frase: { es: 'Puentes colgantes y vistas de Sierra Nevada desde las alturas', en: 'Hanging bridges and Sierra Nevada views from up high' } },
};
const precio = (n, lang) => (lang === 'en' ? `€${n}` : `${n} €`);

// Idioma guardado si lo eligió antes; si no, el del móvil. En el servidor, español.
const EVENTO = 'true-info-lang';
function leerIdioma() {
  const guardado = window.localStorage.getItem(EVENTO);
  if (guardado === 'es' || guardado === 'en') return guardado;
  return (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
}
function suscribir(cb) {
  window.addEventListener(EVENTO, cb);
  return () => window.removeEventListener(EVENTO, cb);
}
function useIdioma() {
  const lang = useSyncExternalStore(suscribir, leerIdioma, () => 'es');
  const cambiar = (l) => {
    window.localStorage.setItem(EVENTO, l);
    window.dispatchEvent(new Event(EVENTO));
  };
  return [lang, cambiar];
}

function Arriba({ lang, cambiar }) {
  return (
    <header className="qr-top">
      <Link href="/info" aria-label="TRUE"><img src="/images/logo-true.png" alt="T.R.U.E. Albayzín" /></Link>
      <div className="qr-idioma" role="group" aria-label="Idioma / Language">
        <button type="button" aria-pressed={lang === 'es'} onClick={() => cambiar('es')}>ES</button>
        <button type="button" aria-pressed={lang === 'en'} onClick={() => cambiar('en')}>EN</button>
      </div>
    </header>
  );
}

function Barra({ t, waMsg }) {
  return (
    <nav className="qr-barra">
      <div className="qr-barra-in">
        <Link className="qr-barra-volver" href="/info">{t.volver}</Link>
        <a className="qr-boton-wa" href={whatsappLink(waMsg || t.waMsg)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
      </div>
    </nav>
  );
}

function Inicio({ t }) {
  return (
    <div className="qr-wrap">
      <section className="qr-hero">
        <img className="qr-cabra" src="/images/true-goat.png" alt="" width="150" height="150" />
        <p className="qr-kicker">{t.kicker}</p>
        <h1>{t.titulo}</h1>
        <p className="qr-lead">{t.lead}</p>
      </section>
      <div className="qr-tarjetas">
        {Object.entries(t.tarjetas).map(([slug, [titulo, sub]]) => (
          <Link key={slug} className="qr-tarjeta" href={`/info/${slug}`}>
            <img className="qr-foto" src={FOTOS[slug]} alt="" loading={slug === 'que-hacemos' ? 'eager' : 'lazy'} />
            <span className="qr-tarjeta-txt"><b>{titulo}</b><span>{sub}</span></span>
            <span className="qr-flecha" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
      <div className="qr-botones">
        <a className="qr-boton qr-boton-wa" href={whatsappLink(t.waMsg)} target="_blank" rel="noopener noreferrer">{t.wa}</a>
        <a className="qr-boton" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">{t.ig} · @betrue.esp</a>
        <Link className="qr-boton" href="/">{t.web}</Link>
      </div>
      <p className="qr-pie">TRUE Granada · Travel · Ride · Unite · Explore</p>
    </div>
  );
}

function QueHacemos({ t, lang }) {
  return (
    <div className="qr-wrap">
      <section className="qr-sub">
        <p className="qr-kicker">{t.queHacemos.kicker}</p>
        <h1>{t.queHacemos.titulo}</h1>
      </section>
      {ORDEN.map((k) => {
        const x = EXP[k];
        const e = { name: x.nombre[lang], tagline: x.frase[lang], price: x.precio, cover: x.foto, detailPage: x.url };
        return (
          <article key={k} className="qr-exp">
            <img src={e.cover} alt={e.name} loading="lazy" />
            <div className="qr-exp-txt">
              <h2>{e.name}</h2>
              <p>{t.detalle[k]}. {e.tagline}.</p>
              <div className="qr-exp-pie">
                <span className="qr-precio">{t.desde} <b>{precio(e.price, lang)}</b></span>
                <span style={{ display: 'flex', gap: 8 }}>
                  <Link className="qr-mini" href={e.detailPage}>{t.verMas}</Link>
                </span>
              </div>
            </div>
          </article>
        );
      })}
      <p className="qr-nota">{t.notaPrecio}</p>
    </div>
  );
}

function Quienes({ t }) {
  const q = t.quienes;
  return (
    <div className="qr-wrap">
      <section className="qr-sub">
        <p className="qr-kicker">{q.kicker}</p>
        <h1>{q.titulo}</h1>
      </section>
      <div className="qr-bloque"><p>{q.p1}</p><p>{q.p2}</p></div>
      <div className="qr-bloque">
        <h2>{q.trueT}</h2>
        <ul className="qr-true">
          {q.letras.map(([l, en, es]) => (
            <li key={l}><b>{l}</b><span>{en}{es && <small>{es}</small>}</span></li>
          ))}
        </ul>
      </div>
      <div className="qr-bloque"><h2>{q.noSomos}</h2><p>{q.noSomosP}</p></div>
    </div>
  );
}

function Donde({ t }) {
  const d = t.donde;
  return (
    <div className="qr-wrap">
      <section className="qr-sub">
        <p className="qr-kicker">{d.kicker}</p>
        <h1>{d.titulo}</h1>
      </section>
      <div className="qr-mapa"><iframe src={MAPA_EMBED} title="Plaza Larga" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      <div className="qr-bloque"><p>{d.p1}</p><p>{d.p2}</p></div>
      <div className="qr-botones">
        <a className="qr-boton qr-boton-naranja" href={MAPS} target="_blank" rel="noopener noreferrer">{d.mapa}</a>
      </div>
    </div>
  );
}

function Crew({ t }) {
  const c = t.crew;
  return (
    <div className="qr-wrap">
      <section className="qr-sub">
        <p className="qr-kicker">{c.kicker}</p>
        <h1>{c.titulo}</h1>
      </section>
      <div className="qr-bloque"><p>{c.p1}</p></div>
      <h2 style={{ fontFamily: 'var(--font-titulo)', fontSize: 24, fontWeight: 700, margin: '22px 0 12px' }}>{c.planesT}</h2>
      <div className="qr-planes">
        {c.planes.map(([img, nombre, que]) => (
          <div key={img} className="qr-plan">
            <img src={`/images/cabra/${img}.webp`} alt="" loading="lazy" />
            <div><b>{nombre}</b>{que}</div>
          </div>
        ))}
      </div>
      <p className="qr-nota" style={{ marginTop: 14 }}>{c.fechas}</p>
      <div className="qr-botones">
        <a className="qr-boton qr-boton-wa" href={whatsappLink(c.waMsg)} target="_blank" rel="noopener noreferrer">{c.unirme}</a>
        <a className="qr-boton" href={INSTAGRAM} target="_blank" rel="noopener noreferrer">{t.ig} · @betrue.esp</a>
      </div>
    </div>
  );
}

export default function InfoQR({ seccion = 'inicio' }) {
  const [lang, cambiar] = useIdioma();
  const t = T[lang];
  const Cuerpo = { inicio: Inicio, 'que-hacemos': QueHacemos, 'quienes-somos': Quienes, donde: Donde, crew: Crew }[seccion] || Inicio;
  return (
    <main className="qr">
      <Arriba lang={lang} cambiar={cambiar} />
      <Cuerpo t={t} lang={lang} />
      {seccion !== 'inicio' && <Barra t={t} waMsg={seccion === 'crew' ? t.crew.waMsg : undefined} />}
    </main>
  );
}
