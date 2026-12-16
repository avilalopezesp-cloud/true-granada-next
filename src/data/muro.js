// El muro TRUE (portada). Solo fotos reales y solo de personas que han dado permiso.
//
// fotos: al final de cada plan, foto de grupo → { src: '/images/muro/AAAA-MM-DD-plan.jpg', alt: '…', pie: 'Golden Hour · 12 ene' }
// paises: se rellena a mano (o desde el panel más adelante) → { pais: 'DE', nombre: 'Alemania', bandera: '🇩🇪', personas: 3 }
//   El mapa de países no se enseña hasta que haya al menos uno.
// inicio: lo que se ve mientras «fotos» está vacío (fotos reales de TRUE ya publicadas en la web).
export const MURO = {
  fotos: [],
  paises: [],
  inicio: [
    { src: '/images/ebike-real-4.jpg', alt: 'Grupo de TRUE con las e-bikes en un mirador sobre Granada' },
    { src: '/images/ebike-real-1.jpg', alt: 'Guías de TRUE con las e-bikes en Plaza Larga' },
    { src: '/images/ebike-real-3.jpg', alt: 'Salida de TRUE en e-bike' },
    { src: '/images/ebike-real-2.jpg', alt: 'Calle del Albaicín en e-bike' },
  ],
};
