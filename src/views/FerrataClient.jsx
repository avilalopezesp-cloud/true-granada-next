'use client';

import ExperienceJourneyPage from '@/components/ExperienceJourneyPage';
import { getExperiences } from '@/data/experiences';
import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    headline: <>Sierra Nevada no se mira. <em className="font-light italic text-gold">Se escala.</em></>,
    stopsTitle: '5 paradas, una sola aventura',
    closingTitle: '¿Listos para subir?',
    closingText: 'Equipo de seguridad incluido, nivel de iniciación y grupos de máximo 8 personas. Escríbenos por WhatsApp y te contamos fechas.',
  },
  en: {
    headline: <>Sierra Nevada isn&apos;t watched. <em className="font-light italic text-gold">It&apos;s climbed.</em></>,
    stopsTitle: '5 stops, one single adventure',
    closingTitle: 'Ready to climb?',
    closingText: 'Safety gear included, beginner level and groups of up to 8 people. Message us on WhatsApp and we will tell you the dates.',
  },
};

export default function FerrataClient() {
  const { lang } = useLanguage();
  const exp = getExperiences(lang).ferrata;
  const c = COPY[lang];

  return (
    <ExperienceJourneyPage
      exp={exp}
      headline={c.headline}
      stopsTitle={c.stopsTitle}
      closingTitle={c.closingTitle}
      closingText={c.closingText}
    />
  );
}
