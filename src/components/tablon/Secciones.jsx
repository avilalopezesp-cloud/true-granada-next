'use client';

import Image from 'next/image';
import Link from '@/i18n/Link';
import { whatsappLink } from '@/lib/whatsapp';
import './secciones.css';

// Portada nueva, secciones 3 a 10 del plano (docs/true/plano/plano-web.html, pestaña «Página»).
// Textos copiados tal cual. Lo que en el plano es [DATO] se oculta hasta tenerlo (lista en
// docs/true/sugerencias-de-texto.md). Fotos: solo reales de TRUE; ilustración de la Cabra donde no hay foto.

/* 3 · Cómo es una tarde TRUE */
const TARDE = [
  { h: 'Presentación en Plaza Larga', p: 'Nombre, país y qué aportas al grupo. Te damos bici y casco y te presentamos al resto. Nadie se queda solo en un rincón.', img: '/images/ebike-real-1.jpg', alt: 'Guías de TRUE con las e-bikes en Plaza Larga' },
  { h: 'La parada secreta', p: 'Un sitio que no sale en Google.', img: '/images/ebike-real-2.jpg', alt: 'Calle del Albaicín en e-bike' },
  { h: 'El minuto del atardecer', p: 'Un minuto sin móviles y foto de grupo con la Alhambra.', img: '/images/ebike-real-4.jpg', alt: 'Grupo de TRUE con las e-bikes en un mirador sobre Granada' },
  { h: 'El final juntos', p: 'Tapas, flamenco, taller o intercambio. Lo vota el grupo. La cerveza, siempre al final y con las bicis ya devueltas.', img: '/images/cabra/plan-mesa-larga.webp', alt: 'Ilustración: la Cabra de TRUE en una mesa larga con el grupo', ilus: true },
];

export function Tarde() {
  return (
    <section className="ps ps-tarde" aria-labelledby="ps-tarde">
      <h2 id="ps-tarde" className="ps-h2">Cómo es una tarde TRUE</h2>
      <ol className="ps-linea">
        {TARDE.map((t, i) => (
          <li key={t.h} className="ps-paso">
            <span className="ps-num" aria-hidden="true">{i + 1}</span>
            <div className={`ps-foto${t.ilus ? ' ilus' : ''}`}>
              <Image src={t.img} alt={t.alt} fill sizes="(max-width: 900px) 100vw, 25vw" />
            </div>
            <h3><span className="ps-sr">{i + 1}. </span>{t.h}</h3>
            <p>{t.p}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* 4 · TRUE Crew, el hostel sin paredes */
export function Crew() {
  return (
    <section className="ps ps-crew" aria-labelledby="ps-crew">
      <div className="ps-crew-cab">
        <h2 id="ps-crew" className="ps-h2">TRUE Crew, el hostel sin paredes</h2>
        <p className="ps-lead">Plaza Larga es el salón y el grupo de WhatsApp, el tablón de recepción. Duermas donde duermas, aquí conoces gente. Llegas solo y te vas con amigos de cinco países.</p>
      </div>
      <div className="ps-notas">
        <article className="ps-nota">
          <h3>El mapa de banderas</h3>
          <p>Cada persona que viene pone su chincheta en el mapa del mundo.</p>
        </article>
        <article className="ps-nota">
          <h3>La Comunidad de WhatsApp</h3>
          <p>Un tablón de avisos con los planes de cada semana y un grupo por salida, que sigue vivo después: fotos y «¿quién viene mañana?».</p>
        </article>
        <article className="ps-nota">
          <h3>Los sellos</h3>
          <p>Cada plan, un sello. Con 3 sellos tienes premio.</p>
          <span className="ps-sellos" aria-hidden="true"><i /><i /><i /></span>
        </article>
      </div>
      <div className="ps-btns">
        <Link href="/crew" className="ps-btn">Entrar al TRUE Crew</Link>
      </div>
    </section>
  );
}

/* 5 · Diseña tu Granada */
export function Disena() {
  return (
    <section className="ps-disena" aria-labelledby="ps-disena">
      <Image src="/images/ebike-cover.jpg" alt="" fill sizes="100vw" className="ps-disena-fondo" />
      <div className="ps-disena-in">
        <h2 id="ps-disena" className="ps-h2">Diseña tu Granada</h2>
        <p className="ps-lead">¿Venís en pareja, con amigos o en familia? Haced vuestra ruta: eliges día, paradas y final, y te llevas tu pasaporte TRUE. Desde 45 € por persona.</p>
        <Link href="/disena" className="ps-btn main">Diseña tu ruta</Link>
      </div>
    </section>
  );
}

/* 6 · Más aventura */
const AVENTURA = [
  { h: 'E-bike por el Albaicín', p: '2 a 2,5 h desde Plaza Larga. 55 € por persona hasta 3, 50 € de 4 a 5 y 45 € de 6 en adelante. E-bike y casco incluidos.', img: '/images/ebike-real-3.jpg', href: '/experiencias/ebike' },
  { h: 'Barranquismo', p: 'Río Verde, a unos 45 min en coche. 4–5 h, para principiantes.', img: '/images/canyoning-cover.jpg', href: '/experiencias/barranquismo' },
  { h: 'Vía ferrata', p: 'Quéntar, a unos 20 min en coche. 3–4 h, sin experiencia previa.', img: '/images/ferrata-cover.jpg', href: '/experiencias/ferrata' },
];

export function MasAventura() {
  return (
    <section className="ps ps-aventura" aria-labelledby="ps-aventura">
      <h2 id="ps-aventura" className="ps-h2">Más aventura</h2>
      <div className="ps-av">
        {AVENTURA.map((a) => (
          <Link key={a.h} href={a.href} className="ps-av-card">
            <div className="ps-foto"><Image src={a.img} alt="" fill sizes="(max-width: 900px) 100vw, 33vw" /></div>
            <h3>{a.h}</h3>
            <p>{a.p}</p>
          </Link>
        ))}
        <article className="ps-av-card ps-winter">
          <div className="ps-foto"><Image src="/images/winter-escape-strip.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
          <div>
            <h3>Winter Escape · del 18 al 24 de enero de 2027</h3>
            <p>Una semana en Granada para parejas y grupos pequeños de 40+, máximo 14 personas: vía ferrata, nieve en Sierra Nevada, e-bike y flamenco. Las plazas son pocas y aún no abrimos reservas.</p>
            <a className="ps-btn" href={whatsappLink('Hola TRUE, quiero apuntarme a la lista de espera del Winter Escape (18-24 de enero de 2027).')} target="_blank" rel="noreferrer">Apuntarme a la lista de espera</a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* 8 · Para hostels y para socios */
export function HostelsSocios() {
  return (
    <section className="ps ps-socios" aria-label="Para hostels y para socios">
      <article className="ps-socio">
        <h3>¿Tienes un hostel?</h3>
        <p>Tus huéspedes salen con gente de otros hostels y vuelven con plan para cenar. Te damos tu QR y tu código, y cobras comisión por cada reserva.</p>
        <Link href="/colaboradores" className="ps-btn">Para hostels</Link>
      </article>
      <article className="ps-socio">
        <h3>¿Tienes un bar o un taller?</h3>
        <p>Bares con música, talleres de arte e intercambios de idiomas: te llevamos grupos de 4 a 8 personas al final de la ruta.</p>
        <Link href="/colaboradores/socios" className="ps-btn">Para bares y talleres</Link>
      </article>
    </section>
  );
}

/* 9 · Quiénes somos */
export function Quienes() {
  return (
    <section className="ps ps-quienes" aria-labelledby="ps-quienes">
      <div className="ps-foto ps-quienes-foto"><Image src="/images/team-1.jpg" alt="El equipo de TRUE con sus e-bikes" fill sizes="(max-width: 900px) 100vw, 55vw" /></div>
      <div>
        <h2 id="ps-quienes" className="ps-h2">Venimos de la recepción de un hostel.</h2>
        <p className="ps-lead">Detrás del mostrador aprendimos lo que más pregunta quien llega a Granada: qué hago hoy y con quién. Fernando montó y llevó un hostel durante 7 años. T.R.U.E. es Travel, Ride, Unite, Explore.</p>
        <a className="ps-btn" href={whatsappLink()} target="_blank" rel="noreferrer">Escríbenos</a>
      </div>
    </section>
  );
}

/* 10 · Preguntas frecuentes */
const FAQ = [
  ['¿Puedo ir solo?', 'Sí. La mayoría de planes son compartidos y te presentamos al resto en Plaza Larga.'],
  ['¿Qué incluye la ruta en e-bike?', 'E-bike, casco y guía local. El final (tapas, flamenco, taller…) se paga aparte.'],
  ['¿Cuánto cuesta?', '55 € por persona hasta 3, 50 € de 4 a 5 y 45 € de 6 en adelante. Los planes gratis son gratis; en la Mesa Larga cada uno paga lo suyo.'],
  ['¿Cómo reservo y qué pasa si cancelo?', 'Pagas una señal de 5 € por persona. Se devuelve si no se llega al mínimo de 2 personas o si cancelas con 24 h.'],
  ['¿Dónde quedamos?', 'En Plaza Larga, en el Albaicín. Las bicis no se llevan a los hostels.'],
  ['¿Qué llevo?', 'Calzado cómodo y agua. La e-bike y el casco los ponemos nosotros.'],
  ['¿En qué idioma es?', 'En español o en inglés.'],
  ['¿Pueden venir niños?', 'Sí, en ruta de familia.'],
];

export function Preguntas() {
  return (
    <section className="ps ps-faq" aria-labelledby="ps-faq">
      <h2 id="ps-faq" className="ps-h2">Preguntas frecuentes</h2>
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
