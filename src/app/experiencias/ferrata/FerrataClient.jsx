'use client';

import ExperienceJourneyPage from '@/components/ExperienceJourneyPage';
import { getExperiences } from '@/data/experiences';
import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: {
    headline: 'Sierra Nevada no se mira. Se escala.',
    stopsTitle: 'Cómo es el día',
    closingTitle: '¿Listos para subir?',
    closingText: 'Guía certificado, equipo de seguridad incluido y grupos de máximo 8 personas. Escríbenos con la fecha y cuántos sois.',
  },
  en: {
    headline: "Sierra Nevada isn't watched. It's climbed.",
    stopsTitle: 'How the day goes',
    closingTitle: 'Ready to climb?',
    closingText: 'Certified guide, safety gear included and groups of up to 8 people. Message us with the date and how many you are.',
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
