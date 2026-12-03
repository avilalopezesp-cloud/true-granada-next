// Datos de «Diseña tu Granada» (M-016, fase 3).
// Solo lo que tiene fuente: lugares públicos de Granada, precios de la e-bike
// por grupo [H: operador 2026-11-16] y duración de 2 h 30. Los finales son una
// preferencia del viajero: los socios y sus precios aún no existen ([DATO]),
// así que no se muestra ningún precio de final.

export const PARADAS = [
  { id: 'nicolas', x: 262, y: 214, c: 'vistas',
    es: { n: 'Mirador de San Nicolás', s: 'La vista clásica: la Alhambra delante y Sierra Nevada detrás.' },
    en: { n: 'San Nicolás viewpoint', s: 'The classic view: the Alhambra in front, Sierra Nevada behind.' } },
  { id: 'tristes', x: 372, y: 264, c: 'historia',
    es: { n: 'Paseo de los Tristes', s: 'Debe su nombre a los cortejos fúnebres que pasaban por aquí camino del cementerio.' },
    en: { n: 'Paseo de los Tristes', s: 'Named after the funeral processions that passed here on their way to the cemetery.' } },
  { id: 'sacro', x: 470, y: 182, c: 'barrio',
    es: { n: 'Cuevas del Sacromonte', s: 'Barrio de casas cueva y cuna de la zambra gitana.' },
    en: { n: 'Sacromonte caves', s: 'A neighbourhood of cave houses and the birthplace of the gitano zambra.' } },
  { id: 'abadia', x: 590, y: 116, c: 'historia',
    es: { n: 'Abadía del Sacromonte', s: 'Levantada en el siglo XVII tras el hallazgo de los Libros Plúmbeos.' },
    en: { n: 'Sacromonte Abbey', s: 'Built in the 17th century after the Lead Books were found.' } },
  { id: 'llano', x: 592, y: 318, c: 'vistas',
    es: { n: 'Llano de la Perdiz', s: 'Explanada en lo alto del cerro del Sol, con la ciudad a tus pies.' },
    en: { n: 'Llano de la Perdiz', s: 'A clearing on top of the Cerro del Sol, with the city below you.' } },
  { id: 'generalife', x: 466, y: 346, c: 'naturaleza',
    es: { n: 'La Alhambra por arriba', s: 'Pinares de la Dehesa del Generalife, por encima de los palacios.' },
    en: { n: 'The Alhambra from above', s: 'Pine woods of the Dehesa del Generalife, above the palaces.' } },
  { id: 'martires', x: 300, y: 440, c: 'naturaleza',
    es: { n: 'Carmen de los Mártires', s: 'Jardín romántico del siglo XIX con pavos reales sueltos.' },
    en: { n: 'Carmen de los Mártires', s: 'A 19th-century romantic garden with peacocks roaming free.' } },
  { id: 'realejo', x: 150, y: 484, c: 'arte',
    es: { n: 'Grafitis del Realejo', s: 'Muros pintados por El Niño de las Pinturas, el grafitero de Granada.' },
    en: { n: 'Realejo graffiti', s: 'Walls painted by El Niño de las Pinturas, Granada’s street artist.' } },
];

export const RUTAS_LISTAS = [
  { id: 'clasica', es: 'La clásica', en: 'The classic', s: ['nicolas', 'tristes', 'sacro'] },
  { id: 'romantica', es: 'Romántica', en: 'Romantic', s: ['nicolas', 'martires'] },
  { id: 'secreta', es: 'La secreta', en: 'The secret one', s: ['abadia', 'llano', 'generalife'] },
  { id: 'arte', es: 'Arte y barrio', en: 'Art and barrio', s: ['nicolas', 'sacro', 'realejo'] },
];

export const FINALES = [
  { id: 'tapas', es: ['Tapas en el Albaicín', 'Un par de bares de barrio'], en: ['Tapas in the Albaicín', 'A couple of local bars'] },
  { id: 'flamenco', es: ['Flamenco', 'Un espectáculo en el Sacromonte'], en: ['Flamenco', 'A show in the Sacromonte'] },
  { id: 'mirador', es: ['Algo en un mirador', 'Cerrar mirando la Alhambra'], en: ['A drink at a viewpoint', 'Finish looking at the Alhambra'] },
  { id: 'taller', es: ['Un taller', 'Cerámica o grafiti'], en: ['A workshop', 'Ceramics or graffiti'] },
  { id: 'idiomas', es: ['Intercambio de idiomas', 'Con gente de aquí y de fuera'], en: ['Language exchange', 'With locals and travellers'], adultos: true },
  { id: 'nada', es: ['Solo la ruta', 'Sin plan después'], en: ['Just the ride', 'No plan afterwards'] },
];

// Precio por persona de la e-bike según el grupo [H: operador 2026-11-16].
export function precioPorPersona(personas) {
  if (personas === 3) return 55;
  if (personas === 4 || personas === 5) return 50;
  if (personas === 6) return 45;
  return null; // 1, 2 o más de 6: lo confirma TRUE
}

export const CON = ['solo', 'pareja', 'amigos', 'familia', 'hostel'];

// Esquema del mapa (no a escala): coordenadas en un lienzo de 720 × 520.
export const SALIDA = { x: 250, y: 142 };
