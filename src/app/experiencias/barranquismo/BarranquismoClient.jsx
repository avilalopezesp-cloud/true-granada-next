'use client';

import ExperienceJourneyPage from '@/components/ExperienceJourneyPage';
import { getExperiences } from '@/data/experiences';
import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    headline: 'Río Verde no se cuenta. Se salta.',
    stopsTitle: 'Cómo es el día',
    closingTitle: '¿Listos para saltar?',
    closingText: 'Guía certificado, equipo incluido y grupos de máximo 8 personas. Escríbenos con la fecha y cuántos sois.',
  },
  en: {
    headline: "Río Verde isn't told. It's jumped.",
    stopsTitle: 'How the day goes',
    closingTitle: 'Ready to jump?',
    closingText: 'Certified guide, gear included and groups of up to 8 people. Message us with the date and how many you are.',
  },
};

export default function BarranquismoClient() {
  const { lang } = useLanguage();
  const exp = getExperiences(lang).barranquismo;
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
