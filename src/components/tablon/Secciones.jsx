'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from '@/i18n/Link';
import { whatsappLink } from '@/lib/whatsapp';
import { MURO } from '@/data/muro';
import './secciones.css';

// Portada nueva, secciones 3 a 10 del plano (docs/true/plano/plano-web.html, pestaña «Página»).
// Textos copiados tal cual. Lo que en el plano es [DATO] se oculta hasta tenerlo (lista en
// docs/true/sugerencias-de-texto.md). Fotos: solo reales de TRUE; ilustración de la Cabra donde no hay foto.

/* Revela cada bloque al entrar en pantalla (data-rev). Nada si se pide menos movimiento. */
export function Revelar() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-rev]');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}

/* 3 · Cómo es una tarde TRUE: general, sirve para cualquier actividad (auditoría 16 dic) */
const TARDE = [
  { h: 'Quedamos en Plaza Larga', p: 'Empieza y acaba aquí, en el Albaicín. Te presentamos al grupo por tu nombre: nadie se queda solo en un rincón.', img: '/images/ebike-real-1.jpg', alt: 'Guías de TRUE con las e-bikes en Plaza Larga' },
  { h: 'La aventura', p: 'E-bike por el Albaicín, barranco o vía ferrata. Grupo pequeño y guía local.', img: '/images/ebike-real-2.jpg', alt: 'Calle del Albaicín en e-bike' },
  { h: 'El momento TRUE', p: 'Un minuto sin móviles y la foto de grupo que acaba en nuestro muro.', img: '/images/ebike-real-4.jpg', alt: 'Grupo de TRUE con las e-bikes en un mirador sobre Granada' },
  { h: 'El final juntos', p: 'Tapas, flamenco, taller o intercambio: lo vota el grupo. Llegas como turista y te vas con amigos.', img: '/images/cabra/plan-mesa-larga.webp', alt: 'Ilustración: la Cabra de TRUE en una mesa larga con el grupo', ilus: true },
];

export function Tarde() {
  return (
    <section className="ps ps-tarde" aria-labelledby="ps-tarde" data-bg="#efe4cc">
      <div className="ps-tarde-pin">
        <div className="ps-tarde-cab">
          <h2 id="ps-tarde" className="ps-h2" data-split>Cómo es una tarde TRUE</h2>
          <p className="ps-lead">De Plaza Larga a Plaza Larga, en cuatro momentos.</p>
        </div>
        <div className="ps-tarde-cuerpo">
        <div className="ps-rail" aria-hidden="true">
          <span className="ps-rail-fill" />
          <img className="ps-rail-cabra" src="/images/true-goat-160.png" alt="" width="44" height="44" />
        </div>
        <ol className="ps-track">
          {TARDE.map((t) => (
            <li key={t.h} className="ps-paso">
              <div className={`ps-foto${t.ilus ? ' ilus' : ''}`}>
                <Image src={t.img} alt={t.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              </div>
              <div className="ps-paso-txt">
                <h3>{t.h}</h3>
                <p>{t.p}</p>
              </div>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}

/* 4 · TRUE Crew, el hostel sin paredes */
export function Crew() {
  return (
    <section className="ps ps-crew" aria-labelledby="ps-crew" data-bg="#efe4cc">
      <div className="ps-crew-cab">
        <h2 id="ps-crew" className="ps-h2" data-split>TRUE Crew, el hostel sin paredes</h2>
        <p className="ps-lead">Plaza Larga es el punto de salida y el grupo de WhatsApp, el tablón de recepción. Duermas donde duermas, aquí conoces gente. Llegas solo y te vas con amigos.</p>
      </div>
      <div className="ps-notas">
        <article className="ps-nota">
          <h3>La Comunidad de WhatsApp</h3>
          <p>Un tablón de avisos con los planes de cada semana y un grupo por salida, que sigue vivo después: fotos y «¿quién viene mañana?».</p>
        </article>
        <article className="ps-nota">
          <h3>Tu pasaporte TRUE</h3>
          <p>Con tu nombre de cabra y tu ruta. Cada plan que haces deja su sello.</p>
          <span className="ps-sellos" aria-hidden="true"><i className="ok" /><i /><i /></span>
        </article>
        <article className="ps-nota">
          <h3>El muro TRUE</h3>
          <p>Al final de cada plan, foto de grupo. Si quieres, sales en el muro y tu país suma una chincheta en el mapa.</p>
        </article>
      </div>
      <div className="ps-btns">
        <Link href="/crew" className="ps-btn">Entrar al TRUE Crew</Link>
      </div>
    </section>
  );
}

/* 4b · El muro TRUE: fotos reales de grupos y países. Solo personas que han dado permiso (src/data/muro.js). */
export function Muro() {
  const fotos = MURO.fotos.length ? MURO.fotos : MURO.inicio;
  return (
    <section className="ps ps-muro" aria-labelledby="ps-muro" data-bg="#e6d7b6">
      <div className="ps-muro-cab">
        <h2 id="ps-muro" className="ps-h2" data-split>El muro TRUE</h2>
        <p className="ps-lead">La gente que ya ha salido con nosotros. La próxima foto puede ser la tuya.</p>
      </div>
      {MURO.paises.length > 0 && (
        <ul className="ps-paises" data-rev aria-label="Países que han venido">
          {MURO.paises.map((p) => <li key={p.pais} title={`${p.personas} de ${p.nombre}`}><span aria-hidden="true">{p.bandera}</span> {p.nombre} <b>{p.personas}</b></li>)}
        </ul>
      )}
      <div className="ps-collage">
        {fotos.map((f, i) => (
          <figure key={f.src} className="ps-polaroid" style={{ '--r': `${((i * 41) % 9) - 4}deg` }} data-tilt>
            <div className="ps-foto"><Image src={f.src} alt={f.alt} fill sizes="(max-width: 900px) 50vw, 25vw" /></div>
            {f.pie && <figcaption>{f.pie}</figcaption>}
          </figure>
        ))}
      </div>
    </section>
  );
}

/* 5 · Diseña tu Granada, con el aspecto del cuestionario de betrue.es */
export function Disena() {
  return (
    <section className="ps ps-disena2" aria-labelledby="ps-disena" data-bg="#0e0c0a">
      <p className="ps-ante" data-rev>Diseña tu Granada</p>
      <h2 id="ps-disena" className="ps-h2 ps-centro" data-rev>Cuéntanos cómo eres.<br /><em>Nosotros hacemos el plan.</em></h2>
      <div className="ps-quiz">
        <Image src="/images/ebike-cover.jpg" alt="" fill sizes="100vw" className="ps-quiz-fondo" />
        <div className="ps-quiz-txt">
          <p>¿Venís en pareja, con amigos o en familia? Eliges día, paradas y final, y te llevas tu pasaporte TRUE. Desde 45 € por persona.</p>
          <Link href="/disena" className="ps-btn main">Empezar →</Link>
        </div>
        <div className="ps-quiz-cabra">
          <span className="ps-bocadillo">Prometo no hacer preguntas raras.</span>
          <img src="/images/cabra-sello.webp" alt="" width="145" height="194" />
        </div>
        <ul className="ps-quiz-sellos">
          <li><b>Guía local</b><span>Del Albaicín</span></li>
          <li><b>Grupos pequeños</b><span>Nadie se queda solo</span></li>
          <li><b>Señal de 5 €</b><span>Se devuelve si cancelas con 24 h</span></li>
        </ul>
      </div>
    </section>
  );
}

/* 6 · Más aventuras + semanas y findes de aventura (sustituye a Winter Escape) */
const AVENTURA = [
  { h: 'E-bike por el Albaicín', p: '2 h 30 desde Plaza Larga. 55 € por persona si sois 3, 50 € si sois 4 o 5 y 45 € si sois 6. E-bike y casco incluidos.', img: '/images/ebike-real-3.jpg', href: '/experiencias/ebike' },
  { h: 'Barranquismo', p: 'Río Verde, a unos 45 min en coche. 4–5 h, para principiantes.', img: '/images/canyoning-cover.jpg', href: '/experiencias/barranquismo' },
  { h: 'Vía ferrata', p: 'Quéntar, a unos 20 min en coche. 3–4 h, sin experiencia previa.', img: '/images/ferrata-cover.jpg', href: '/experiencias/ferrata' },
];

export function MasAventura() {
  return (
    <section className="ps ps-aventura" aria-labelledby="ps-aventura" data-bg="#171411">
      <h2 id="ps-aventura" className="ps-h2" data-split>Más aventuras</h2>
      <div className="ps-av">
        {AVENTURA.map((a) => (
          <Link key={a.h} href={a.href} className="ps-av-card" data-tilt>
            <div className="ps-foto"><Image src={a.img} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" /></div>
            <h3>{a.h} <span aria-hidden="true">→</span></h3>
            <p>{a.p}</p>
          </Link>
        ))}
        <article className="ps-av-card ps-winter" id="packs">
          <div className="ps-foto"><Image src="/images/winter-escape-strip.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
          <div>
            <h3>Semanas y findes de aventura</h3>
            <p>Diseñamos tu fin de semana o tu semana de aventura en Granada, con alojamiento: e-bike, barranco, vía ferrata, sierra y lo que os apetezca. Cuéntanos fechas y cuántos sois.</p>
            <a className="ps-btn main" href={whatsappLink('Hola TRUE, queremos una semana o un fin de semana de aventura en Granada. Fechas: … Somos: …')} target="_blank" rel="noreferrer">Diseñad mi aventura</a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* Cinta: T.R.U.E. en grande, se desliza con el scroll */
export function Cinta() {
  const txt = 'Travel · Ride · Unite · Explore · ';
  return (
    <div className="ps-cinta" aria-hidden="true">
      <div className="ps-cinta-in">{txt.repeat(4)}</div>
    </div>
  );
}

/* 8 · Naturaleza + «¿tienes una idea?» (sustituye a hostels y socios, que salen de la portada) */
export function Naturaleza() {
  return (
    <section className="ps ps-natura" aria-labelledby="ps-natura" data-bg="#e3ead9">
      <div className="ps-natura-in" data-rev>
        <p className="ps-ante">Nuestro compromiso</p>
        <h2 id="ps-natura" className="ps-h2" data-split>Granada nos lo da todo. Le devolvemos una parte.</h2>
        <p className="ps-lead">Parte de cada actividad irá a reforestar los montes de Granada, y quien quiera podrá venir a plantar con nosotros. Muy pronto, el proyecto con el que lo hacemos.</p>
      </div>
      <article className="ps-idea" data-rev style={{ '--d': '150ms' }}>
        <h3>¿Tienes una idea en la cabeza?</h3>
        <p>Cuéntanosla y te ayudamos a crear tu actividad perfecta, para ti o para tu grupo.</p>
        <a className="ps-btn" href={whatsappLink('Hola TRUE, tengo una idea de actividad: …')} target="_blank" rel="noreferrer">Contadnos vuestra idea</a>
      </article>
    </section>
  );
}

/* 9 · Quiénes somos */
export function Quienes() {
  return (
    <section className="ps ps-quienes" aria-labelledby="ps-quienes" data-bg="#0e0c0a">
      <div className="ps-foto ps-quienes-foto" data-parallax><Image src="/images/team-1.jpg" alt="El equipo de TRUE con sus e-bikes" fill sizes="(max-width: 900px) 100vw, 55vw" /></div>
      <div data-rev style={{ '--d': '150ms' }}>
        <h2 id="ps-quienes" className="ps-h2" data-split>Nacimos en un hostel social.</h2>
        <p className="ps-lead">Fernando trabajó siete años en un hostel de Granada y Sebas ayudó a crear allí la experiencia social. Detrás del mostrador aprendimos lo que más pregunta quien llega: qué hago hoy y con quién. T.R.U.E. es Travel, Ride, Unite, Explore.</p>
        <a className="ps-btn" href={whatsappLink()} target="_blank" rel="noreferrer">Escríbenos</a>
      </div>
    </section>
  );
}

/* Colabora: discreto, al final. Los hostels y bares los contactamos nosotros. */
export function Colabora() {
  return (
    <section className="ps ps-colabora" aria-label="Colabora con TRUE">
      <p>¿Tienes un alojamiento, un hostel, un bar o un taller en Granada? <Link href="/colabora">Colabora con nosotros →</Link></p>
    </section>
  );
}

/* 10 · Preguntas frecuentes */
const FAQ = [
  ['¿Puedo ir solo?', 'Sí. La mayoría de planes son compartidos y te presentamos al resto en Plaza Larga.'],
  ['¿Qué incluye la ruta en e-bike?', 'E-bike, casco y guía local. El final (tapas, flamenco, taller…) se paga aparte.'],
  ['¿Cuánto cuesta?', 'La e-bike: 55 € por persona si sois 3, 50 € si sois 4 o 5 y 45 € si sois 6. Si sois menos, te lo confirmamos por WhatsApp. Los planes gratis son gratis; en la Mesa Larga cada uno paga lo suyo.'],
  ['¿Cómo reservo y qué pasa si cancelo?', 'Pagas una señal de 5 € por persona. Se devuelve si no se llega al mínimo de 2 personas o si cancelas con 24 h.'],
  ['¿Dónde quedamos?', 'En Plaza Larga, en el Albaicín. Las bicis no se llevan a los hostels.'],
  ['¿Qué llevo?', 'Calzado cómodo y agua. La e-bike y el casco los ponemos nosotros.'],
  ['¿En qué idioma es?', 'En español o en inglés.'],
  ['¿Pueden venir niños?', 'Sí, en ruta de familia.'],
];

export function Preguntas() {
  return (
    <section className="ps ps-faq" aria-labelledby="ps-faq">
      <h2 id="ps-faq" className="ps-h2" data-rev>Preguntas frecuentes</h2>
      <div className="ps-faq-lista">
        {FAQ.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
