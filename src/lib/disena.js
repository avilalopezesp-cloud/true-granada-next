// Entrada a «Diseña tu Granada» (/disena, M-016 fase 3).

export const OPCIONES_CON = [
  { key: 'solo', es: 'Voy solo/a', en: "I'm solo" },
  { key: 'pareja', es: 'En pareja', en: 'As a couple' },
  { key: 'amigos', es: 'Con amigos', en: 'With friends' },
  { key: 'familia', es: 'En familia', en: 'With family' },
  { key: 'hostel', es: 'Estoy en un hostel', en: "I'm staying at a hostel" },
];

// Abre el cuestionario nativo con la respuesta ya marcada.
export function disenaHref(con = 'general') {
  return con && con !== 'general' ? `/disena?con=${con}` : '/disena';
}
