'use client';

import ExperienceJourneyPage from '@/components/ExperienceJourneyPage';
import { getExperiences } from '@/data/experiences';
import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    headline: 'Granada no se visita. Se vive con gente.',
    stopsTitle: 'Cómo es la salida',
    closingTitle: '¿Listos para pedalear?',
    closingText: 'E-bike y casco incluidos, guía local y grupos de máximo 6 personas. Escríbenos con el día y cuántos sois.',
  },
  en: {
    headline: "Granada isn't visited. It's lived, with people.",
    stopsTitle: 'How the ride goes',
    closingTitle: 'Ready to pedal?',
    closingText: 'E-bike and helmet included, local guide and groups of up to 6 people. Message us with the day and how many you are.',
  },
};

export default function EbikeClient() {
  const { lang } = useLanguage();
  const exp = getExperiences(lang).ebike;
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
