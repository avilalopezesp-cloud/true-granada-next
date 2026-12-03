// Entrada a «Diseña tu Granada».
// Mientras el cuestionario nativo no exista (M-016, fase 3), cada opción abre
// WhatsApp con el mensaje ya escrito. Cuando exista /disena, solo hay que
// cambiar disenaHref para que apunte a `/disena?con=${con}`.
import { whatsappLink } from './whatsapp';

export const OPCIONES_CON = [
  { key: 'solo', es: 'Voy solo/a', en: "I'm solo" },
  { key: 'pareja', es: 'En pareja', en: 'As a couple' },
  { key: 'amigos', es: 'Con amigos', en: 'With friends' },
  { key: 'familia', es: 'En familia', en: 'With family' },
  { key: 'hostel', es: 'Estoy en un hostel', en: "I'm staying at a hostel" },
];

const MENSAJES = {
  es: {
    solo: 'Hola TRUE, voy solo/a y quiero diseñar mi ruta en e-bike por Granada.',
    pareja: 'Hola TRUE, vamos en pareja y queremos diseñar nuestra ruta en e-bike por Granada.',
    amigos: 'Hola TRUE, vamos con amigos y queremos diseñar nuestra ruta en e-bike por Granada. Somos __ personas.',
    familia: 'Hola TRUE, vamos en familia y queremos diseñar nuestra ruta en e-bike por Granada. Somos __ adultos y __ peques.',
    hostel: 'Hola TRUE, estoy en el hostel __ y quiero apuntarme a una ruta en e-bike por Granada.',
    general: 'Hola TRUE, quiero diseñar mi ruta en e-bike por Granada.',
  },
  en: {
    solo: "Hi TRUE, I'm travelling solo and I'd like to design my e-bike route around Granada.",
    pareja: "Hi TRUE, we're a couple and we'd like to design our e-bike route around Granada.",
    amigos: "Hi TRUE, we're a group of friends and we'd like to design our e-bike route around Granada. We are __ people.",
    familia: "Hi TRUE, we're a family and we'd like to design our e-bike route around Granada. We are __ adults and __ kids.",
    hostel: "Hi TRUE, I'm staying at __ hostel and I'd like to join an e-bike ride around Granada.",
    general: "Hi TRUE, I'd like to design my e-bike route around Granada.",
  },
};

export function disenaHref(con = 'general', lang = 'es') {
  const m = MENSAJES[lang] ?? MENSAJES.es;
  return whatsappLink(m[con] ?? m.general);
}
