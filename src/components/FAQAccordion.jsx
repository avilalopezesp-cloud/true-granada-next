'use client';

import { useState } from 'react';
import { useLanguage } from '@/i18n/LanguageContext';

const FAQS = {
  es: [
    {
      q: '¿Dónde quedamos?',
      a: 'En Plaza Larga, en el Albaicín. Todas las salidas en e-bike empiezan ahí. Para el barranquismo y la vía ferrata te contamos el punto de encuentro al reservar.',
    },
    {
      q: '¿Cuánto cuesta la ruta en e-bike?',
      a: 'Depende de cuántos seáis: 55 € por persona en un grupo de 3, 50 € si sois 4 o 5 y 45 € si sois 6. La e-bike y el casco están incluidos. Dura unas 2 h 30 con paradas.',
    },
    {
      q: '¿Qué es TRUE?',
      a: 'TRUE es una forma diferente de descubrir Granada. Conectamos personas con actividades, lugares y experiencias para que cada una pueda vivir la ciudad a su manera.',
    },
    {
      q: '¿Qué tipo de experiencias puedo hacer?',
      a: 'Desde e-bikes y rutas por Granada hasta barranquismo, vías ferratas, naturaleza, gastronomía, cultura y otras experiencias. Estamos creando una red de actividades para que puedas elegir según lo que te apetezca vivir.',
    },
    {
      q: '¿Tengo que saber qué quiero hacer?',
      a: 'No. Ese es precisamente el punto. Cuéntanos cuánto tiempo tienes, qué te gusta y qué tipo de experiencia buscas. Nosotros te ayudamos a encontrar opciones y crear un plan.',
    },
    {
      q: '¿Puedo crear mi propia aventura?',
      a: 'Sí. Puedes combinar diferentes actividades, lugares y formas de disfrutar Granada. Algunas experiencias pueden ser completamente personalizadas.',
    },
    {
      q: '¿TRUE vende tours?',
      a: 'No queremos ser simplemente un catálogo de tours. Queremos ayudarte a encontrar tu propia forma de vivir Granada. Algunas experiencias serán rutas ya preparadas y otras se construirán contigo.',
    },
    {
      q: '¿Puedo hacer una experiencia si viajo solo?',
      a: 'Sí. Puedes venir solo, en pareja, con amigos o en grupo. Buscamos opciones que tengan sentido para cada tipo de viajero.',
    },
    {
      q: '¿Y si no encuentro lo que estoy buscando?',
      a: 'Escríbenos. Quizás conozcamos una actividad, un lugar o una experiencia que todavía no aparece en la web.',
    },
    {
      q: '¿Las actividades son para todos los niveles?',
      a: 'Depende de cada experiencia. Antes de reservar te explicaremos el nivel, requisitos y todo lo que necesitas saber.',
    },
    {
      q: '¿Cómo funciona una reserva?',
      a: 'Primero nos cuentas qué quieres hacer. Después te recomendamos una experiencia o diseñamos una propuesta contigo. Una vez que todo esté claro, confirmamos la reserva.',
    },
    {
      q: '¿Puedo cambiar mi experiencia?',
      a: 'Claro. Si todavía no está confirmada, podemos ajustar la propuesta para encontrar algo que encaje mejor contigo.',
    },
  ],
  en: [
    {
      q: 'Where do we meet?',
      a: 'In Plaza Larga, in the Albaicín. Every e-bike ride starts there. For canyoning and the via ferrata we tell you the meeting point when you book.',
    },
    {
      q: 'How much is the e-bike route?',
      a: 'It depends on how many of you there are: €55 per person in a group of 3, €50 for 4 or 5 and €45 for 6. E-bike and helmet are included. It takes about 2 h 30 with stops.',
    },
    {
      q: 'What is TRUE?',
      a: "TRUE is a different way to discover Granada. We connect people with activities, places and experiences so everyone can live the city their own way.",
    },
    {
      q: 'What kind of experiences can I do?',
      a: "From e-bikes and routes around Granada to canyoning, via ferratas, nature, food, culture and more. We're building a network of activities so you can choose based on what you feel like living.",
    },
    {
      q: 'Do I need to know what I want to do?',
      a: "No. That's exactly the point. Tell us how much time you have, what you like and what kind of experience you're after. We'll help you find options and build a plan.",
    },
    {
      q: 'Can I create my own adventure?',
      a: 'Yes. You can combine different activities, places and ways to enjoy Granada. Some experiences can be fully customized.',
    },
    {
      q: 'Does TRUE sell tours?',
      a: "We don't want to just be a catalog of tours. We want to help you find your own way of living Granada. Some experiences are pre-built routes, others are built together with you.",
    },
    {
      q: 'Can I do an experience if I travel alone?',
      a: 'Yes. You can come solo, as a couple, with friends or in a group. We look for options that make sense for every kind of traveler.',
    },
    {
      q: "What if I can't find what I'm looking for?",
      a: "Message us. We might know an activity, a place or an experience that isn't on the site yet.",
    },
    {
      q: 'Are the activities suitable for all levels?',
      a: "It depends on each experience. Before booking we'll explain the level, requirements and everything you need to know.",
    },
    {
      q: 'How does booking work?',
      a: "First you tell us what you want to do. Then we recommend an experience or design a proposal with you. Once everything is clear, we confirm the booking.",
    },
    {
      q: 'Can I change my experience?',
      a: "Of course. If it isn't confirmed yet, we can adjust the proposal to find something that fits you better.",
    },
  ],
};

export default function FAQAccordion() {
  const { lang } = useLanguage();
  const faqs = FAQS[lang];
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="max-w-[860px] border-t border-raya">
      {faqs.map((item, i) => {
        const open = openIndex === i;
        const id = `faq-${i}`;
        return (
          <div key={item.q} className="border-b border-raya">
            <h2>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                aria-controls={id}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={`font-titulo text-[clamp(20px,1.9vw,26px)] leading-[1.15] tracking-[-.01em] ${open ? 'text-naranja' : 'text-white'}`}>{item.q}</span>
                <span aria-hidden="true" className={`relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>
                  <span className="absolute h-[1.5px] w-3 bg-current" />
                  <span className="absolute h-3 w-[1.5px] bg-current" />
                </span>
              </button>
            </h2>
            <div id={id} className="grid transition-[grid-template-rows] duration-300 ease-in-out" style={{ gridTemplateRows: open ? '1fr' : '0fr' }}>
              <div className="overflow-hidden">
                <p className="max-w-[40em] pb-7 text-[18px] leading-[1.6] text-humo">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
