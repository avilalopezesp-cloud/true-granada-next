'use client';

import Image from 'next/image';
import Link from 'next/link';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import CabraCamino from '@/components/CabraCamino';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';
import { useEffect, useState } from 'react';
import { AGENDA_CREW } from '@/data/crew';
import { SALIDAS, PLANES, salidasEjemplo, salidasAbiertas, aFecha } from '@/data/salidas';

// El enlace de la Comunidad de WhatsApp aún no existe ([DATO]): mientras
// tanto, «Entrar» abre un chat con TRUE con el mensaje escrito.
const ENLACE_COMUNIDAD = null;

const C = {
  es: {
    kicker: 'TRUE Crew',
    titulo: 'El hostel sin paredes.',
    texto: 'Duermas donde duermas, en Granada tienes un salón: Plaza Larga, en el Albaicín. El TRUE Crew es la gente que sale de allí en e-bike, se conoce en la ruta y sigue quedando después.',
    entrar: 'Entrar al TRUE Crew',
    mensaje: 'Hola TRUE, quiero entrar al TRUE Crew.',
    disena: 'Diseñar mi ruta',
    comoTitulo: 'Cómo funciona',
    como: [
      ['El salón', 'Plaza Larga. Quedamos ahí, te damos bici y casco y te presentamos al resto por tu nombre.'],
      ['El tablón', 'El grupo de WhatsApp del Crew. Ahí salen las salidas de la semana y los planes que propone la gente.'],
      ['La regla', 'La de cualquier recepción que se precie: nadie se queda solo en un rincón.'],
    ],
    agendaTitulo: 'Esta semana',
    salidas: 'Salidas abiertas', ej: 'Ejemplo: así se verán cuando haya salidas reales.', van: (n, p) => `ya van ${n} · quedan ${p - n}`, unirme: 'Unirme', manana: 'mañana', tarde: 'atardecer',
    sinAgenda: 'La agenda de cada semana se publica en el grupo del Crew.',
    hostelTitulo: '¿Trabajas en un hostel?',
    hostelTexto: 'Tus huéspedes preguntan qué hacer y con quién. Mándalos a Plaza Larga.',
    hostelBoton: 'Ver el programa para hostels',
    alt: 'El equipo de TRUE con sus e-bikes en el Albaicín',
  },
  en: {
    kicker: 'TRUE Crew',
    titulo: 'The hostel without walls.',
    texto: 'Wherever you’re sleeping, Granada has a common room for you: Plaza Larga, in the Albaicín. The TRUE Crew are the people who ride out from there by e-bike, meet on the route and keep meeting afterwards.',
    entrar: 'Join the TRUE Crew',
    mensaje: "Hi TRUE, I'd like to join the TRUE Crew.",
    disena: 'Design my route',
    comoTitulo: 'How it works',
    como: [
      ['The common room', 'Plaza Larga. We meet there, hand you a bike and a helmet and introduce you to everyone by name.'],
      ['The noticeboard', 'The Crew’s WhatsApp group. That’s where the week’s rides and the plans people suggest go up.'],
      ['The rule', 'The rule of any decent reception desk: nobody is left alone in a corner.'],
    ],
    agendaTitulo: 'This week',
    salidas: 'Open rides', ej: 'Example: this is how they will look once there are real rides.', van: (n, p) => `${n} in · ${p - n} spots left`, unirme: 'Join', manana: 'morning', tarde: 'sunset',
    sinAgenda: 'Each week’s plans are posted in the Crew group.',
    hostelTitulo: 'Do you work at a hostel?',
    hostelTexto: 'Your guests ask what to do and who with. Send them to Plaza Larga.',
    hostelBoton: 'See the hostel programme',
    alt: 'The TRUE team with their e-bikes in the Albaicín',
  },
};

export default function CrewClient() {
  const { lang } = useLanguage();
  const c = C[lang];
  const agenda = AGENDA_CREW.filter((a) => a.confirmado);
  const [demo, setDemo] = useState(false);
  useEffect(() => { setDemo(new URLSearchParams(window.location.search).get('demo') === '1'); }, []);
  const salidas = salidasAbiertas(demo ? salidasEjemplo() : SALIDAS);
  const entrar = ENLACE_COMUNIDAD || whatsappLink(c.mensaje);
  const M = 'px-[clamp(20px,4.4vw,64px)]';

  return (
    <div className="pagina-negra">
      <Nav transparente />
      <main>
        <section className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden pt-28">
          <Image src="/images/ebike-real-4.jpg" alt={c.alt} fill priority sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5)_0,rgba(0,0,0,0)_28%,rgba(0,0,0,.3)_50%,rgba(0,0,0,.9)_88%,#000_100%)]" />
          <div className={`relative pb-12 ${M}`}>
            <p className="entra font-titulo text-[18px] text-naranja">{c.kicker}</p>
            <h1 className="t-titulo mt-2 max-w-[11em] text-[clamp(48px,7vw,120px)] text-white">{c.titulo}</h1>
            <p className="entra entra-1 mt-5 max-w-[32em] text-[clamp(18px,1.6vw,22px)] leading-[1.5] text-hueso">{c.texto}</p>
            <div className="entra entra-2 mt-7 flex flex-wrap gap-3">
              <a href={entrar} target="_blank" rel="noreferrer" className="boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">{c.entrar}</a>
              <Link href="/disena?con=solo" className="boton border-[1.5px] border-white px-7 py-4 text-[18px] text-white hover:border-naranja hover:bg-naranja hover:text-black">{c.disena}</Link>
            </div>
          </div>
        </section>

        <section className={`claro ${M} py-[clamp(72px,10vw,150px)]`}>
          <h2 className="reveal t-titulo text-[clamp(36px,5vw,76px)] text-white">{c.comoTitulo}</h2>
          <ul className="reveal-group mt-[clamp(32px,4vw,56px)] grid gap-[clamp(24px,3vw,48px)] md:grid-cols-3">
            {c.como.map(([h, p]) => (
              <li key={h} className="reveal border-t-[3px] border-naranja pt-4">
                <h3 className="font-titulo text-[clamp(24px,2.2vw,32px)] text-white">{h}</h3>
                <p className="mt-2 text-[18px] leading-[1.55] text-humo">{p}</p>
              </li>
            ))}
          </ul>
          <CabraCamino className="mt-[clamp(48px,7vw,100px)]" />
        </section>

        <section className={`${M} py-[clamp(72px,10vw,140px)]`}>
          {salidas.length > 0 && (<>
            <h2 className="font-titulo text-[clamp(24px,2.2vw,30px)] text-beige">{c.salidas}</h2>
            {demo && <p className="mt-1 text-[15px] text-naranja">{c.ej}</p>}
            <ul className="mb-14 mt-4 border-t border-raya">
              {salidas.map((x) => {
                const f = aFecha(x);
                return (
                  <li key={x.id} className="grid grid-cols-[10em_1fr_auto] items-center gap-6 border-b border-raya py-5 max-md:grid-cols-1 max-md:gap-2">
                    <span className="font-titulo text-[18px] text-white">{f.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'short' })} · {c[x.franja]}</span>
                    <span className="text-[18px] text-hueso">{PLANES[x.plan]?.[lang]} <span className="text-beige">· {c.van(x.apuntados, x.plazas)}</span></span>
                    <Link href={`/disena?salida=${x.id}${demo ? '&demo=1' : ''}`} className="boton bg-naranja px-5 py-3 text-[16px] text-black hover:bg-white">{c.unirme}</Link>
                  </li>
                );
              })}
            </ul>
          </>)}
          <h2 className="reveal font-titulo text-[clamp(24px,2.2vw,30px)] text-beige">{c.agendaTitulo}</h2>
          {agenda.length > 0 ? (
            <ul className="mt-4 border-t border-raya">
              {agenda.map((a) => (
                <li key={a.id} className="grid grid-cols-[8em_1fr_auto] items-baseline gap-6 border-b border-raya py-5 max-md:grid-cols-1 max-md:gap-1">
                  <span className="font-titulo text-[18px] text-white">{a.cuando[lang]}</span>
                  <span className="text-[18px] text-hueso">{a.que[lang]}</span>
                  <span className="font-titulo text-[17px] text-beige">{a.precio[lang]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="reveal mt-3 max-w-[30em] text-[clamp(22px,2vw,28px)] leading-[1.4] text-white">{c.sinAgenda}</p>
          )}
          <a href={entrar} target="_blank" rel="noreferrer" className="boton mt-8 bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">{c.entrar}</a>
        </section>

        <section className={`claro claro-papel ${M} grid gap-8 py-[clamp(64px,8vw,120px)] md:grid-cols-2 md:items-end`}>
          <h2 className="reveal t-titulo text-[clamp(34px,4.4vw,64px)] text-white">{c.hostelTitulo}</h2>
          <div className="reveal">
            <p className="text-[19px] leading-[1.55] text-hueso">{c.hostelTexto}</p>
            <Link href="/colaboradores" className="mt-5 inline-block font-titulo text-[18px] text-white underline underline-offset-[6px] hover:text-naranja">{c.hostelBoton}</Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
