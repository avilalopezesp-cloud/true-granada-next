// SEO in one place: page titles and descriptions in both languages, the
// canonical + hreflang links for every page, and the JSON-LD blocks.
import { localize } from '@/i18n/routes';
import { EXPERIENCES } from '@/data/experiences';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://betrue.es').replace(/\/$/, '');
export const OG_IMAGE = { url: '/images/og-true.jpg', width: 1200, height: 630, alt: 'T.R.U.E. Albayzín' };

// Keyed by the Spanish path.
export const PAGES = {
  '/': {
    es: {
      title: 'Barranquismo, vía ferrata y e-bike en Granada | TRUE Granada',
      description:
        'Aventura en grupos pequeños desde Plaza Larga, en el Albaicín: barranquismo en Río Verde, vía ferrata en Quéntar y rutas en e-bike. Sin experiencia previa. Reserva por WhatsApp.',
    },
    en: {
      title: 'Canyoning, Via Ferrata & E-bike Tours in Granada | TRUE Granada',
      description:
        'Small-group adventures from Plaza Larga in the Albaicín: canyoning in Río Verde, via ferrata in Quéntar and e-bike tours. No experience needed. Book on WhatsApp.',
    },
  },
  '/experiencias': {
    es: {
      title: 'Experiencias en Granada: barranquismo, vía ferrata y e-bike | TRUE Granada',
      description:
        'Barranquismo en Río Verde y vía ferrata en Quéntar desde 55 €, ruta en e-bike por el Albaicín desde 45 €. Grupos pequeños, en español e inglés. Reserva por WhatsApp.',
    },
    en: {
      title: 'Things to do in Granada: canyoning, via ferrata & e-bike | TRUE Granada',
      description:
        'Canyoning in Río Verde and via ferrata in Quéntar from €55, e-bike tour of the Albaicín from €45. Small groups, in English and Spanish. Book on WhatsApp.',
    },
  },
  '/experiencias/barranquismo': {
    es: {
      title: 'Barranquismo en Río Verde, Granada — desde 55 € | TRUE Granada',
      description:
        'Saltos opcionales, toboganes naturales y rápeles en Río Verde, a 45 min de Granada. 4–5 h, grupos de máximo 8, apto para principiantes y con el equipo incluido.',
    },
    en: {
      title: 'Canyoning in Río Verde, Granada — from €55 | TRUE Granada',
      description:
        'Optional jumps, natural slides and rappels in Río Verde, 45 min from Granada. 4–5 h, groups of up to 8, beginner-friendly, gear included.',
    },
  },
  '/experiencias/ferrata': {
    es: {
      title: 'Vía ferrata en Granada (Quéntar) — desde 55 € | TRUE Granada',
      description:
        'Vía ferrata de iniciación en Quéntar, a 20 min de Granada, con vistas a Sierra Nevada. 3–4 h, grupos de máximo 8, sin experiencia previa y con el equipo incluido.',
    },
    en: {
      title: 'Via Ferrata in Granada (Quéntar) — from €55 | TRUE Granada',
      description:
        'Beginner via ferrata in Quéntar, 20 min from Granada, with Sierra Nevada views. 3–4 h, groups of up to 8, no experience needed, gear included.',
    },
  },
  '/experiencias/ebike': {
    es: {
      title: 'Ruta en e-bike por el Albaicín, Granada — desde 45 € | TRUE Granada',
      description:
        'Ruta guiada en e-bike de 2,5 h desde Plaza Larga por el Albaicín y sus miradores a la Alhambra. 55 € por persona en grupos de 3, 50 € de 4 a 5 y 45 € de 6.',
    },
    en: {
      title: 'E-bike Tour of the Albaicín, Granada — from €45 | TRUE Granada',
      description:
        'A 2.5-hour guided e-bike tour from Plaza Larga through the Albaicín and its Alhambra viewpoints. €55 per person in groups of 3, €50 for 4–5 and €45 for 6.',
    },
  },
  '/nosotros': {
    es: {
      title: 'Quiénes somos — TRUE Granada, desde el Albaicín',
      description:
        'Vivimos y trabajamos en el Albaicín. Te escuchamos primero y te proponemos la aventura que encaja contigo, en grupos pequeños y en español o inglés.',
    },
    en: {
      title: 'About us — TRUE Granada, from the Albaicín',
      description:
        'We live and work in the Albaicín. We listen first and suggest the adventure that fits you, in small groups and in English or Spanish.',
    },
  },
  '/contacto': {
    es: {
      title: 'Contacto — TRUE Granada',
      description: 'Escríbenos por WhatsApp al +34 689 50 70 99 o a info@betrue.es. Estamos en Plaza Larga, en el Albaicín (Granada).',
    },
    en: {
      title: 'Contact — TRUE Granada',
      description: 'Message us on WhatsApp at +34 689 50 70 99 or email info@betrue.es. We are in Plaza Larga, in the Albaicín (Granada).',
    },
  },
  '/preguntas-frecuentes': {
    es: {
      title: 'Preguntas frecuentes — TRUE Granada',
      description:
        'Nivel físico, saltos opcionales, idioma, mal tiempo y cómo reservar barranquismo, vía ferrata y rutas en e-bike en Granada con TRUE.',
    },
    en: {
      title: 'FAQ — TRUE Granada',
      description:
        'Fitness level, optional jumps, language, bad weather and how to book canyoning, via ferrata and e-bike tours in Granada with TRUE.',
    },
  },
  '/blog': {
    es: {
      title: 'Granada de Verdad — Guías para viajeros reales | TRUE Granada',
      description:
        'Guías y planes reales para vivir Granada como un local: aventura, naturaleza, miradores y rutas fuera del circuito turístico habitual.',
    },
    en: {
      title: 'The Real Granada — Guides for real travellers | TRUE Granada',
      description:
        'Real guides and plans to experience Granada like a local: adventure, nature, viewpoints and routes off the usual tourist trail.',
    },
  },
  '/winter-escape': {
    es: {
      title: 'TRUE Winter Escape — Granada, 18–24 de enero de 2027',
      description:
        'Una semana de aventura, cultura y naturaleza en Granada para parejas y grupos pequeños de 40+. Máximo 14 plazas, alojamiento en Oripando. Lista de espera por WhatsApp.',
    },
    en: {
      title: 'TRUE Winter Escape — Granada, 18–24 January 2027',
      description:
        'A week of adventure, culture and nature in Granada for couples and small groups aged 40+. Up to 14 places, staying at Oripando. Join the waiting list on WhatsApp.',
    },
  },
  '/colaboradores': {
    noindex: true,
    es: {
      title: 'Colabora con TRUE — Programa para hostels en Granada',
      description: 'Tus huéspedes preguntan qué hacer. Tú ganas desde 5 € por cada uno que viva una aventura con TRUE.',
    },
    en: {
      title: 'Partner with TRUE — Hostel programme in Granada',
      description: 'Your guests ask what to do. You earn from €5 for every guest who goes on an adventure with TRUE.',
    },
  },
};

// Canonical + hreflang for a Spanish path (and its English twin).
export function languageAlternates(esPath, lang) {
  const en = localize(esPath, 'en');
  return {
    canonical: lang === 'en' ? en : esPath,
    languages: { es: esPath, en, 'x-default': esPath },
  };
}

export function pageMetadata(esPath, lang, overrides = {}) {
  const page = PAGES[esPath];
  const copy = { ...page[lang], ...overrides };
  const alternates = languageAlternates(esPath, lang);
  return {
    title: copy.title,
    description: copy.description,
    alternates,
    openGraph: {
      type: 'website',
      siteName: 'TRUE Granada',
      title: copy.title,
      description: copy.description,
      url: alternates.canonical,
      locale: lang === 'en' ? 'en_GB' : 'es_ES',
      alternateLocale: lang === 'en' ? 'es_ES' : 'en_GB',
      images: [copy.image ? { url: copy.image } : OG_IMAGE],
    },
    twitter: { card: 'summary_large_image' },
    ...(page.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

// ─── JSON-LD ────────────────────────────────────────────────
const BUSINESS_ID = `${SITE_URL}/#business`;

export function localBusinessJsonLd(lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BUSINESS_ID,
    name: 'TRUE Granada Experiences',
    alternateName: 'TRUE Granada',
    description:
      lang === 'en'
        ? 'Canyoning, via ferrata and e-bike tours in Granada in small groups, starting from Plaza Larga in the Albaicín.'
        : 'Barranquismo, vía ferrata y rutas en e-bike en Granada en grupos pequeños, desde Plaza Larga, en el Albaicín.',
    url: `${SITE_URL}${lang === 'en' ? '/en' : '/'}`,
    logo: `${SITE_URL}/images/logo-true.png`,
    image: `${SITE_URL}${OG_IMAGE.url}`,
    telephone: '+34689507099',
    email: 'info@betrue.es',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Plaza Larga, Albaicín',
      addressLocality: 'Granada',
      addressRegion: 'Andalucía',
      addressCountry: 'ES',
    },
    areaServed: 'Granada',
    knowsLanguage: ['es', 'en'],
    sameAs: ['https://instagram.com/betrue.esp', 'https://www.tiktok.com/@betrue.es', 'https://www.facebook.com/betrue.esp'],
  };
}

const TRIP_PLACES = { barranquismo: 'Río Verde, Granada', ferrata: 'Quéntar, Granada', ebike: 'Albaicín, Granada' };

export function touristTripJsonLd(key, lang) {
  const exp = EXPERIENCES[key];
  const t = (pair) => (lang === 'en' ? pair.en : pair.es);
  const url = `${SITE_URL}${localize(exp.detailPage, lang)}`;
  const prices = exp.priceTiers ? exp.priceTiers.map((tier) => Number(tier.price)) : [Number(exp.price)];
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: t(exp.name),
    description: t(exp.desc),
    url,
    image: `${SITE_URL}${exp.cover}`,
    inLanguage: ['es', 'en'],
    itinerary: { '@type': 'Place', name: TRIP_PLACES[key] },
    provider: { '@id': BUSINESS_ID },
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'EUR',
      lowPrice: Math.min(...prices),
      ...(prices.length > 1 ? { highPrice: Math.max(...prices) } : {}),
      url,
    },
  };
}

export function faqJsonLd(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
