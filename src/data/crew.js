// Agenda del TRUE Crew y reseñas de la portada.
// Solo se muestra lo marcado `confirmado: true`. La agenda de la estrategia
// (clientes/true-experiences/estrategia-social-true-crew.md) es una propuesta
// [O → operador]: queda aquí apagada hasta que Sebastián y Fernando la cierren.

export const AGENDA_CREW = [
  {
    id: 'golden-hour',
    confirmado: false,
    cuando: { es: 'Varios días, 16:00', en: 'Several days, 4 pm' },
    que: { es: 'Golden Hour Ride: salida compartida en e-bike desde Plaza Larga', en: 'Golden Hour Ride: shared e-bike ride from Plaza Larga' },
    precio: { es: 'desde 45 €', en: 'from €45' },
  },
  {
    id: 'mesa-larga',
    confirmado: false,
    cuando: { es: 'Martes, noche', en: 'Tuesday night' },
    que: { es: 'La Mesa Larga: cena compartida en un bar del Albaicín', en: 'The Long Table: shared dinner in an Albaicín bar' },
    precio: { es: 'cada uno lo suyo', en: 'pay your own' },
  },
  {
    id: 'intercambio',
    confirmado: false,
    cuando: { es: 'Jueves, atardecer', en: 'Thursday, sunset' },
    que: { es: 'Intercambio de idiomas en un mirador', en: 'Language exchange at a viewpoint' },
    precio: { es: 'gratis', en: 'free' },
  },
];

// Reseñas reales con su fuente (Google, TripAdvisor…). Vacío: la sección no sale.
export const RESENAS = [];
