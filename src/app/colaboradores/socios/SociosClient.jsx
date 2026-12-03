'use client';

import { useState } from 'react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';

// Página para socios de los finales (bares, talleres, intercambios).
// Sin acuerdos reales todavía: nada de precios, comisiones ni plazos inventados.
// «Quiero colaborar» abre WhatsApp con la solicitud escrita; en la fase 4 se
// guardará también en la base de datos.

const C = {
  es: {
    kicker: 'Para bares, talleres e intercambios de Granada',
    titulo: 'Te llevamos el grupo. Tú pones la noche.',
    texto: 'TRUE hace rutas en e-bike por el Albaicín y el Sacromonte desde Plaza Larga. Cada viajero elige cómo quiere acabar: un bar con música, un taller, un intercambio de idiomas. Buscamos locales que quieran recibir grupos pequeños en días fijos.',
    boton: 'Quiero colaborar',
    como: 'Cómo funciona',
    buscamosT: 'A quién buscamos',
    buscamos: [
      ['Bares con música en directo', 'Flamenco, jazz, rumba. Una noche a la semana con sitio para un grupo.'],
      ['Talleres', 'Cerámica, grafiti, azulejo. Sesiones cortas para grupos.'],
      ['Intercambios de idiomas', 'Viajeros con ganas de hablar con gente de aquí.'],
      ['Tapas, cuevas y terrazas', 'Para cerrar la ruta con algo de comer o un espectáculo en el Sacromonte.'],
    ],
    pasos: [
      ['Hablamos', 'Nos cuentas qué ofreces, qué días te encajan y cuánta gente puedes recibir.'],
      ['Cerramos un acuerdo', 'Día, hora, plazas y precio, pactados contigo.'],
      ['Sales en la web', 'Tu plan aparece como final de ruta en «Diseña tu Granada».'],
      ['Llegamos con guía', 'Te avisamos antes de cuántos vienen y llegamos juntos, a la hora pactada.'],
    ],
    pasaporteK: 'Pasaporte TRUE de un viajero',
    pasaporteN: 'Rebaño Cazamiradores del Atardecer',
    tuLocal: 'Tu local aquí',
    tuLocalS: 'el final de la ruta',
    formT: '¿Hablamos?',
    formTexto: 'Rellena esto y se abre WhatsApp con tu mensaje escrito. Unirte no cuesta nada.',
    nombre: 'Nombre del local', tipo: 'Qué ofreces',
    tipos: ['Bar con música en directo', 'Taller', 'Intercambio de idiomas', 'Tapas o restaurante', 'Espectáculo de flamenco', 'Otra cosa'],
    dias: 'Qué días te encajan', diasL: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'],
    grupo: 'Grupo que puedes recibir', grupos: ['Hasta 4 personas', 'De 4 a 8 personas', 'Más de 8 personas'],
    enviar: 'Enviar por WhatsApp',
    msg: (f) => `Hola TRUE, quiero colaborar como socio.\nLocal: ${f.nombre}\nOfrezco: ${f.tipo}\nDías: ${f.dias || 'por decidir'}\nGrupo: ${f.grupo}`,
    contacto: 'info@betrue.es · +34 689 50 70 99 · Plaza Larga, Albaicín',
  },
  en: {
    kicker: 'For bars, workshops and language exchanges in Granada',
    titulo: 'We bring the group. You bring the night.',
    texto: 'TRUE runs e-bike routes through the Albaicín and the Sacromonte from Plaza Larga. Each traveller chooses how to finish: a bar with live music, a workshop, a language exchange. We’re looking for places that want to host small groups on fixed days.',
    boton: 'I want to partner',
    como: 'How it works',
    buscamosT: 'Who we’re looking for',
    buscamos: [
      ['Bars with live music', 'Flamenco, jazz, rumba. One night a week with room for a group.'],
      ['Workshops', 'Ceramics, graffiti, tiles. Short sessions for groups.'],
      ['Language exchanges', 'Travellers keen to talk with locals.'],
      ['Tapas, caves and terraces', 'To close the route with food or a show in the Sacromonte.'],
    ],
    pasos: [
      ['We talk', 'Tell us what you offer, which days suit you and how many people you can host.'],
      ['We agree terms', 'Day, time, places and price, agreed with you.'],
      ['You’re on the website', 'Your plan shows up as a route ending in “Design your Granada”.'],
      ['We arrive with a guide', 'We tell you beforehand how many are coming and arrive together, on time.'],
    ],
    pasaporteK: 'A traveller’s TRUE passport',
    pasaporteN: 'The Viewpoint-Hunting Herd of the Sunset',
    tuLocal: 'Your place here',
    tuLocalS: 'the end of the route',
    formT: 'Shall we talk?',
    formTexto: 'Fill this in and WhatsApp opens with your message written. Joining costs nothing.',
    nombre: 'Name of your place', tipo: 'What you offer',
    tipos: ['Bar with live music', 'Workshop', 'Language exchange', 'Tapas or restaurant', 'Flamenco show', 'Something else'],
    dias: 'Which days suit you', diasL: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    grupo: 'Group size you can host', grupos: ['Up to 4 people', '4 to 8 people', 'More than 8 people'],
    enviar: 'Send on WhatsApp',
    msg: (f) => `Hi TRUE, I'd like to partner with you.\nPlace: ${f.nombre}\nI offer: ${f.tipo}\nDays: ${f.dias || 'to be decided'}\nGroup: ${f.grupo}`,
    contacto: 'info@betrue.es · +34 689 50 70 99 · Plaza Larga, Albaicín',
  },
};

export default function SociosClient() {
  const { lang } = useLanguage();
  const c = C[lang];
  const [nombre, setNombre] = useState('');
  const [tipo, setTipo] = useState(0);
  const [dias, setDias] = useState([]);
  const [grupo, setGrupo] = useState(1);
  const M = 'px-[clamp(20px,4.4vw,64px)]';
  const campo = 'mt-1.5 w-full rounded-md border border-raya bg-black px-3 py-3 text-[17px] text-white';

  const enviar = (e) => {
    e.preventDefault();
    const texto = c.msg({ nombre: nombre.trim(), tipo: c.tipos[tipo], dias: dias.sort((a, b) => a - b).map((d) => c.diasL[d].toLowerCase()).join(', '), grupo: c.grupos[grupo] });
    window.open(whatsappLink(texto), '_blank', 'noopener');
    // Además queda en la bandeja de solicitudes del panel /admin.
    fetch('/api/solicitudes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ nombre: nombre.trim(), tipo: c.tipos[tipo], dias: dias.map((d) => c.diasL[d]).join(', '), grupo: c.grupos[grupo] }) }).catch(() => {});
  };

  return (
    <div className="pagina-negra">
      <Nav />
      <main className="pt-[72px]">
        <section className={`${M} grid gap-[clamp(32px,6vw,100px)] py-[clamp(56px,8vw,120px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center`}>
          <div>
            <p className="entra font-titulo text-[17px] text-beige">{c.kicker}</p>
            <h1 className="t-titulo mt-3 text-[clamp(44px,6vw,96px)] text-white">{c.titulo}</h1>
            <p className="entra entra-1 mt-5 max-w-[32em] text-[clamp(18px,1.5vw,21px)] leading-[1.55] text-hueso">{c.texto}</p>
            <a href="#hablamos" className="entra entra-2 boton mt-7 bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">{c.boton}</a>
          </div>
          <div className="entra entra-3 rotate-[-1.5deg] rounded-md bg-[#efe4cc] p-6 text-[#1e1a14] shadow-[0_24px_60px_rgba(0,0,0,.5)]">
            <p className="text-[14px] text-[#6d5a3d]">{c.pasaporteK}</p>
            <p className="t-titulo mt-1 text-[30px]">{c.pasaporteN}</p>
            <ol className="mt-4 space-y-2.5 text-[16px]">
              {['Mirador de San Nicolás', 'Cuevas del Sacromonte'].map((s, i) => (
                <li key={s} className="flex items-center gap-2.5"><span className="grid h-7 w-7 place-items-center rounded-full bg-naranja font-titulo text-[14px] text-black">{i + 1}</span>{s}</li>
              ))}
              <li className="flex items-center gap-2.5 rounded-md bg-[#1e1a14] px-3 py-2.5 text-[#efe4cc]"><span className="grid h-7 w-7 place-items-center rounded-full bg-beige text-[13px] text-black">★</span><span><b className="font-titulo">{c.tuLocal}</b> · {c.tuLocalS}</span></li>
            </ol>
          </div>
        </section>

        <section className={`claro ${M} py-[clamp(64px,9vw,130px)]`}>
          <h2 className="reveal t-titulo text-[clamp(34px,4.6vw,68px)] text-white">{c.buscamosT}</h2>
          <ul className="reveal-group mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {c.buscamos.map(([h, p]) => (
              <li key={h} className="reveal border-t border-raya pt-4">
                <h3 className="font-titulo text-[22px] text-white">{h}</h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-humo">{p}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${M} py-[clamp(64px,9vw,130px)]`}>
          <h2 className="reveal t-titulo text-[clamp(34px,4.6vw,68px)] text-white">{c.como}</h2>
          <ol className="reveal-group mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {c.pasos.map(([h, p], i) => (
              <li key={h} className="reveal border-t-[3px] border-naranja pt-4">
                <span className="t-titulo text-[36px] text-naranja">{i + 1}</span>
                <h3 className="mt-1 font-titulo text-[21px] text-white">{h}</h3>
                <p className="mt-2 text-[17px] leading-[1.5] text-humo">{p}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="hablamos" className={`claro claro-papel ${M} grid gap-10 py-[clamp(64px,9vw,130px)] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]`}>
          <div>
            <h2 className="t-titulo text-[clamp(38px,5vw,76px)] text-white">{c.formT}</h2>
            <p className="mt-4 max-w-[26em] text-[19px] leading-[1.55] text-hueso">{c.formTexto}</p>
            <p className="mt-4 text-[16px] text-ceniza">{c.contacto}</p>
          </div>
          <form onSubmit={enviar} className="rounded-md bg-[#1e1a14] p-6 text-[#f1ece2] [--color-white:#fff] [--color-raya:#3a342b]">
            <label className="block text-[15px] text-[#cfc8ba]">{c.nombre}<input required value={nombre} onChange={(e) => setNombre(e.target.value.slice(0, 80))} className={campo} /></label>
            <label className="mt-4 block text-[15px] text-[#cfc8ba]">{c.tipo}
              <select value={tipo} onChange={(e) => setTipo(Number(e.target.value))} className={campo}>{c.tipos.map((t, i) => <option key={t} value={i}>{t}</option>)}</select>
            </label>
            <fieldset className="mt-4">
              <legend className="text-[15px] text-[#cfc8ba]">{c.dias}</legend>
              <div className="mt-2 flex flex-wrap gap-2">
                {c.diasL.map((d, i) => {
                  const on = dias.includes(i);
                  return <button key={d} type="button" aria-pressed={on} onClick={() => setDias(on ? dias.filter((x) => x !== i) : [...dias, i])} className={`rounded-md border-[1.5px] px-3.5 py-2 font-titulo text-[15px] ${on ? 'border-naranja bg-naranja text-black' : 'border-[#3a342b] text-white'}`}>{d}</button>;
                })}
              </div>
            </fieldset>
            <label className="mt-4 block text-[15px] text-[#cfc8ba]">{c.grupo}
              <select value={grupo} onChange={(e) => setGrupo(Number(e.target.value))} className={campo}>{c.grupos.map((g, i) => <option key={g} value={i}>{g}</option>)}</select>
            </label>
            <button type="submit" className="boton mt-6 bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">{c.enviar}</button>
          </form>
        </section>
      </main>
      <Footer />
    </div>
  );
}
