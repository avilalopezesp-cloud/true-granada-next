'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Nav from '@/components/Nav';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';
import { PARADAS, RUTAS_LISTAS, FINALES, CON, SALIDA, precioPorPersona } from '@/data/disena';
import { PLANES, aFecha } from '@/data/salidas';
import { useSalidas } from '@/lib/useSalidas';
import './disena.css';

// «Diseña tu Granada» con el diseño del prototipo v3 (agencia,
// clientes/true-experiences/web/disena-tu-granada-v3.md). Fuera lo que era de
// ejemplo: precios por parada o final, viajeros, lista de hostels, horas fijas,
// pago de señal y votos. Se reserva por WhatsApp con todo escrito.

const MAX = 4;

const T = {
  es: {
    inicioCabra: '¡Buenas! Soy la Cabra de TRUE. Aquí Granada se recorre en e-bike: subes al Albaicín y al Sacromonte sin sudar. Tú eliges las paradas.',
    inicioTitulo: 'Granada no se visita. Se diseña.',
    pills: ['E-bike y casco incluidos', 'Guía local', 'Sales de Plaza Larga', 'Grupos pequeños'],
    muestra: [['Pasaporte TRUE', 'Dos Cabras Cuentahistorias', ''], ['Pasaporte TRUE', 'Cabra Cazamiradores del Atardecer', '3 paradas en e-bike · flamenco']],
    inicioNota: 'Un minuto. Al final: tu ruta dibujada, tu nombre de viajero y la reserva por WhatsApp con todo escrito.',
    empezar: 'Empezar', siguiente: 'Siguiente', atras: 'Atrás', sellar: 'Sellar mi pasaporte',
    comoCabra: 'Primero: ¿cómo venís?',
    modos: {
      solo: ['Voy solo/a', 'Y con ganas de conocer gente'],
      pareja: ['En pareja', 'Plan cita o plan colegas'],
      amigos: ['Con amigos', 'Decidimos juntos'],
      familia: ['En familia', 'Con peques o mayores'],
      hostel: ['Estoy en un hostel', 'Únete a gente de otros hostels'],
    },
    perkSolo: ['Aquí haces amigos.', 'Sales con un grupo pequeño de viajeros que también van por libre. Llegas solo y te vas con gente para cenar.'],
    perkPareja: '¿Qué plan es?', cita: 'Plan cita', colegas: 'Plan colegas',
    citaTxt: 'Ruta solo para vosotros, al atardecer y con un final para brindar.', colegasTxt: 'Ruta solo para vosotros dos, a vuestro ritmo.',
    perkAmigos: 'Reservad juntos.', personas: 'Personas',
    perkFamilia: 'Ruta a medida de la familia.', adultos: 'Adultos', peques: 'Peques', pequesSub: 'menores de 12', mayores: 'Mayores', mayoresSub: '65 o más · e-bike, sin esfuerzo',
    familiaNota: 'Te confirmamos por WhatsApp las bicis para peques.',
    perkHostel: 'Únete a la gente de tu hostel y de otros.', hostelPh: 'Tu hostel', hostelTxt: 'Salimos desde Plaza Larga con viajeros de varios hostels de Granada.',
    hostelQR: (c) => `Vienes con el código de tu hostel: ${c}.`,
    menos: 'Menos', mas: 'Más',
    precio: (p, k) => `${p} € por persona · ${p * k} € en total`,
    cuandoCabra: (m) => (m === 'hostel' ? '¿Cuándo te apuntas?' : '¿Qué día os viene bien?'),
    hoy: 'Hoy', manana: 'Mañana', otraFecha: 'Otra fecha',
    salTit: 'Salidas abiertas', salEj: 'Ejemplo: así se verán cuando haya salidas reales.', salO: 'O elige otro día y abrimos una salida:',
    van: (n) => (n === 1 ? 'ya va 1' : `ya van ${n}`), quedan: (n) => (n === 1 ? 'queda 1 plaza' : `quedan ${n} plazas`),
    sale: 'Sale seguro', falta: (n) => (n === 1 ? 'Falta 1 para que salga' : `Faltan ${n} para que salga`),
    enSalida: (p, n) => `Te unes a «${p}», ${n === 1 ? 'ya va 1' : `ya van ${n}`}. Te confirmamos plaza por WhatsApp.`,
    franjas: { manana: ['Mañana', 'Granada despertando'], tarde: ['Atardecer', 'La Alhambra se pone naranja'] },
    compartida: (d) => `Salida compartida · ${d}`, compartidaTxt: 'Vas con un grupo pequeño de viajeros. Te confirmamos plaza y hora por WhatsApp.',
    privada: (d) => `Salida privada · ${d}`, privadaTxt: (m) => `Solo ${m === 'familia' ? 'vuestra familia' : m === 'amigos' ? 'vuestro grupo' : 'vosotros'} con el guía. La hora te la confirmamos por WhatsApp.`,
    paradasCabra: 'Arma tu línea. Toca una ruta lista o añade paradas sueltas (hasta 4).',
    recoges: 'Recoges tu e-bike', completa: 'Ruta completa', otra: 'Añade otra parada',
    lineaInfo: (pt) => `2 h 30 en e-bike${pt ? ` · ${pt}` : ''}`, finalLuego: 'El final lo eliges en el siguiente paso',
    lista: 'Ruta lista. Quita o añade lo que quieras.', quitada: 'Quitada.', quitar: 'Quitar',
    finalCabra: '¿Y cómo acabamos la tarde? Esto es lo que la gente recuerda.',
    genteAmigos: (k) => `Sois ${k}. ¿Abrimos el grupo a otros viajeros?`,
    soloNos: ['Solo nosotros', 'Salida privada'], abierto: ['Grupo abierto', 'Se pueden unir otros viajeros'], abiertoNota: 'En grupo abierto se unen como mucho otros 4 viajeros.',
    genteCabra: 'Para juntarte con gente afín: dos cosas rápidas.', idiomaLbl: '¿En qué idioma quieres la ruta?', idiomas: ['Español', 'English', 'Français'],
    rolLbl: '¿Qué aportas al grupo?', roles: { charla: 'Pongo la conversación', fotos: 'Hago las fotos', leyendas: 'Me sé las leyendas', bar: 'Encuentro el mejor bar', relax: 'Vengo a disfrutar' },
    rolNota: 'El guía lo usa en Plaza Larga para presentaros.',
    momento: 'Un momento…', revela: (k) => [`Juntando tus ${k} paradas`, 'Buscando tu nombre de cabra', 'Dibujando el mapa'], saltar: 'Saltar',
    pasK: 'Pasaporte TRUE · ruta en e-bike', duracion: 'Duración', grupo: 'Grupo', precioC: 'Precio',
    pers: (k) => `${k} ${k === 1 ? 'persona' : 'personas'}`,
    rango: '45–55 € por persona', aConfirmar: 'Te lo confirmamos', porPersona: (p) => `${p} € por persona`,
    compartidaC: 'compartida', privadaC: 'privada',
    reservar: 'Reservar por WhatsApp', historia: 'Historia de Instagram', historiaOk: 'Historia lista', otraRuta: 'Empezar otra ruta',
    nota: 'Aún no cobramos online: te confirmamos plaza, hora y precio por WhatsApp.',
    why: (o) => `${o.cita ? 'Plan cita: ' : ''}${o.lista}, ${o.tarde ? 'al atardecer' : 'por la mañana'}${o.final ? `, y para acabar ${o.final.charAt(0).toLowerCase()}${o.final.slice(1)}` : ''}.`,
    y: 'y',
    wa: (d) => `Hola TRUE 🐐 Soy «${d.nombre}». Código ${d.codigo}.\n${d.cuando} · ${d.quien} · ${d.tipo}\nRuta en e-bike: Plaza Larga → ${d.paradas}${d.final ? `\nPara acabar: ${d.final}` : ''}${d.extra ? `\n${d.extra}` : ''}\n¿Tenéis plaza?`,
    quien: { solo: '1 persona (solo/a)', hostel: '1 persona (desde un hostel)', pareja: '2 personas (pareja)', amigos: (k) => `${k} amigos`, familia: (a, p, m) => `${a} adultos, ${p} peques y ${m} mayores` },
    extra: { salida: (p, n) => `Me uno a la salida «${p}» (ya van ${n})`, hostel: (h) => `Hostel: ${h}`, idioma: (l) => `Idioma: ${l}`, rol: (r) => `Aporto: ${r}`, cita: 'Plan cita', colegas: 'Plan colegas' },
    historiaArriba: 'Mi Granada en e-bike · @betrue.esp', historiaAbajo: 'Diseña la tuya en betrue.es',
  },
  en: {
    inicioCabra: 'Hi! I’m the TRUE goat. Here you ride Granada by e-bike: up to the Albaicín and Sacromonte without breaking a sweat. You choose the stops.',
    inicioTitulo: 'Don’t just visit Granada. Design it.',
    pills: ['E-bike and helmet included', 'Local guide', 'Start at Plaza Larga', 'Small groups'],
    muestra: [['TRUE passport', 'Two Storytelling Goats', ''], ['TRUE passport', 'The Viewpoint-Hunting Goat of the Sunset', '3 stops by e-bike · flamenco']],
    inicioNota: 'One minute. At the end: your route drawn, your traveller name and booking on WhatsApp with everything written.',
    empezar: 'Start', siguiente: 'Next', atras: 'Back', sellar: 'Stamp my passport',
    comoCabra: 'First: who’s coming?',
    modos: {
      solo: ['I’m solo', 'And keen to meet people'],
      pareja: ['As a couple', 'Date plan or buddy plan'],
      amigos: ['With friends', 'We decide together'],
      familia: ['With family', 'With kids or grandparents'],
      hostel: ['I’m at a hostel', 'Join people from other hostels'],
    },
    perkSolo: ['You make friends here.', 'You ride with a small group of other independent travellers. Arrive alone, leave with people to have dinner with.'],
    perkPareja: 'What kind of plan?', cita: 'Date plan', colegas: 'Buddy plan',
    citaTxt: 'A route just for you two, at sunset, with a finish to raise a glass.', colegasTxt: 'A route just for you two, at your own pace.',
    perkAmigos: 'Book together.', personas: 'People',
    perkFamilia: 'A route made for the family.', adultos: 'Adults', peques: 'Kids', pequesSub: 'under 12', mayores: 'Seniors', mayoresSub: '65+ · e-bike, no effort',
    familiaNota: 'We confirm kids’ bikes on WhatsApp.',
    perkHostel: 'Join people from your hostel and others.', hostelPh: 'Your hostel', hostelTxt: 'We leave from Plaza Larga with travellers from several Granada hostels.',
    hostelQR: (c) => `You came with your hostel’s code: ${c}.`,
    menos: 'Fewer', mas: 'More',
    precio: (p, k) => `€${p} per person · €${p * k} in total`,
    cuandoCabra: (m) => (m === 'hostel' ? 'When are you joining?' : 'Which day suits you?'),
    hoy: 'Today', manana: 'Tomorrow', otraFecha: 'Another date',
    salTit: 'Open rides', salEj: 'Example: this is how they will look once there are real rides.', salO: 'Or pick another day and we open a ride:',
    van: (n) => (n === 1 ? '1 in' : `${n} in`), quedan: (n) => (n === 1 ? '1 spot left' : `${n} spots left`),
    sale: 'Going ahead', falta: (n) => (n === 1 ? '1 more needed to go' : `${n} more needed to go`),
    enSalida: (p, n) => `You join «${p}», ${n} already in. We confirm your spot on WhatsApp.`,
    franjas: { manana: ['Morning', 'Granada waking up'], tarde: ['Sunset', 'The Alhambra turns orange'] },
    compartida: (d) => `Shared ride · ${d}`, compartidaTxt: 'You ride with a small group of travellers. We confirm your place and time on WhatsApp.',
    privada: (d) => `Private ride · ${d}`, privadaTxt: () => 'Just your group and the guide. We confirm the time on WhatsApp.',
    paradasCabra: 'Build your line. Tap a ready-made route or add single stops (up to 4).',
    recoges: 'Pick up your e-bike', completa: 'Route complete', otra: 'Add another stop',
    lineaInfo: (pt) => `2 h 30 by e-bike${pt ? ` · ${pt}` : ''}`, finalLuego: 'You choose the finish in the next step',
    lista: 'Ready-made route. Add or remove what you like.', quitada: 'Removed.', quitar: 'Remove',
    finalCabra: 'And how do we finish the evening? That’s what people remember.',
    genteAmigos: (k) => `There are ${k} of you. Shall we open the group to other travellers?`,
    soloNos: ['Just us', 'Private ride'], abierto: ['Open group', 'Other travellers can join'], abiertoNota: 'An open group takes at most 4 other travellers.',
    genteCabra: 'To match you with like-minded people: two quick things.', idiomaLbl: 'Which language would you like?', idiomas: ['Español', 'English', 'Français'],
    rolLbl: 'What do you bring to the group?', roles: { charla: 'I bring the chat', fotos: 'I take the photos', leyendas: 'I know the legends', bar: 'I find the best bar', relax: 'I’m here to enjoy' },
    rolNota: 'The guide uses it at Plaza Larga to introduce you.',
    momento: 'One moment…', revela: (k) => [`Putting your ${k} stops together`, 'Finding your goat name', 'Drawing the map'], saltar: 'Skip',
    pasK: 'TRUE passport · e-bike route', duracion: 'Duration', grupo: 'Group', precioC: 'Price',
    pers: (k) => `${k} ${k === 1 ? 'person' : 'people'}`,
    rango: '€45–55 per person', aConfirmar: 'We’ll confirm it', porPersona: (p) => `€${p} per person`,
    compartidaC: 'shared', privadaC: 'private',
    reservar: 'Book on WhatsApp', historia: 'Instagram story', historiaOk: 'Story ready', otraRuta: 'Start another route',
    nota: 'We don’t take payments online yet: we confirm your place, time and price on WhatsApp.',
    why: (o) => `${o.cita ? 'Date plan: ' : ''}${o.lista}, ${o.tarde ? 'at sunset' : 'in the morning'}${o.final ? `, finishing with ${o.final.charAt(0).toLowerCase()}${o.final.slice(1)}` : ''}.`,
    y: 'and',
    wa: (d) => `Hi TRUE 🐐 I'm "${d.nombre}". Code ${d.codigo}.\n${d.cuando} · ${d.quien} · ${d.tipo}\nE-bike route: Plaza Larga → ${d.paradas}${d.final ? `\nTo finish: ${d.final}` : ''}${d.extra ? `\n${d.extra}` : ''}\nDo you have space?`,
    quien: { solo: '1 person (solo)', hostel: '1 person (from a hostel)', pareja: '2 people (couple)', amigos: (k) => `${k} friends`, familia: (a, p, m) => `${a} adults, ${p} kids and ${m} seniors` },
    extra: { salida: (p, n) => `I'm joining the «${p}» ride (${n} already in)`, hostel: (h) => `Hostel: ${h}`, idioma: (l) => `Language: ${l}`, rol: (r) => `I bring: ${r}`, cita: 'Date plan', colegas: 'Buddy plan' },
    historiaArriba: 'My Granada by e-bike · @betrue.esp', historiaAbajo: 'Design yours at betrue.es',
  },
};

const NOMBRE = {
  es: { quien: { solo: 'Cabra', hostel: 'Cabra', pareja: 'Dos Cabras', amigos: 'Rebaño', familia: 'Familia Cabra' }, tipo: { vistas: 'Cazamiradores', historia: 'Cuentahistorias', barrio: 'de Barrio', naturaleza: 'de Monte', arte: 'del Grafiti' }, franja: { manana: 'de la Mañana', tarde: 'del Atardecer' } },
  en: { quien: { solo: 'Goat', hostel: 'Goat', pareja: 'Two Goats', amigos: 'Herd', familia: 'Goat Family' }, tipo: { vistas: 'Viewpoint-Hunting', historia: 'Storytelling', barrio: 'Barrio', naturaleza: 'Mountain', arte: 'Graffiti' }, franja: { manana: 'of the Morning', tarde: 'of the Sunset' } },
};

const DIAS = { es: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
const MESES = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const INICIALES = { es: ['L', 'M', 'X', 'J', 'V', 'S', 'D'], en: ['M', 'T', 'W', 'T', 'F', 'S', 'S'] };
const hoy = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const sumaDias = (d, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + k);
const igual = (a, b) => a.toDateString() === b.toDateString();
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

function etiquetaDia(d, lang, t) {
  const h = hoy();
  if (igual(d, h)) return t.hoy;
  if (igual(d, sumaDias(h, 1))) return t.manana;
  return `${cap(DIAS[lang][d.getDay()])} ${d.getDate()}${d.getMonth() !== h.getMonth() ? ` ${MESES[lang][d.getMonth()].slice(0, 3)}` : ''}`;
}

function flujoDe(modo) {
  return ['inicio', 'como', 'cuando', 'paradas', 'final', ...(modo === 'pareja' || modo === 'familia' ? [] : ['gente']), 'revela', 'pasaporte'];
}

// La Cabra del prototipo.
const CABRA = '<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="21" fill="#2a1c14" stroke="#baa373"/><path d="M14 14c-4-6 2-9 5-4M30 14c4-6-2-9-5-4" stroke="#baa373" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M15 17q7-5 14 0l-1 10q-6 9-12 0z" fill="#efe4cc"/><circle cx="19" cy="21" r="1.6" fill="#1f120c"/><circle cx="25" cy="21" r="1.6" fill="#1f120c"/><path d="M20 29q2 2 4 0" stroke="#1f120c" fill="none"/><path d="M19 30l3 6 3-6" fill="#db662c"/></svg>';
const Cabra = ({ size }) => <span style={size ? { width: size, height: size, display: 'block' } : { display: 'contents' }} dangerouslySetInnerHTML={{ __html: size ? CABRA.replace('viewBox', `width="${size}" height="${size}" viewBox`) : CABRA }} />;
const Dice = ({ children }) => <div className="goat"><img src="/images/true-goat-160.png" alt="" width="56" height="56" /><div className="bubble">{children}</div></div>;

const ARTE = {
  nicolas: '<path d="M0 120L60 70L110 100L170 50L230 95L280 65L320 90V190H0Z" fill="#efe4cc"/><path d="M0 150H320V190H0Z" fill="#1f120c"/><g fill="#1f120c"><rect x="90" y="118" width="150" height="34"/><rect x="100" y="98" width="22" height="22"/><rect x="150" y="88" width="26" height="32"/></g>',
  tristes: '<rect y="120" width="320" height="70" fill="#2c3b3a"/><path d="M40 120a40 40 0 0 1 80 0M200 120a40 40 0 0 1 80 0" fill="none" stroke="#efe4cc" stroke-width="12"/><rect y="106" width="320" height="12" fill="#efe4cc"/>',
  sacro: '<path d="M0 190V80Q160 20 320 70V190Z" fill="#efe4cc"/><g fill="#1f120c"><path d="M50 130a22 22 0 0 1 44 0v24H50Z"/><path d="M140 110a22 22 0 0 1 44 0v24h-44Z"/><path d="M230 122a22 22 0 0 1 44 0v24h-44Z"/></g>',
  abadia: '<path d="M0 190V130Q160 90 320 130V190Z" fill="#26261d"/><g fill="#efe4cc"><rect x="90" y="76" width="140" height="64"/><rect x="200" y="40" width="32" height="40"/><path d="M196 42L216 20L236 42Z"/></g>',
  llano: '<circle cx="240" cy="60" r="30" fill="#efe4cc"/><path d="M0 110H320V190H0Z" fill="#26261d"/><path d="M0 110H320" stroke="#efe4cc" stroke-width="5"/>',
  generalife: '<path d="M0 190V140H320V190Z" fill="#1f120c"/><g fill="#26261d"><path d="M10 150L50 50L90 150Z"/><path d="M90 150L130 70L170 150Z"/><path d="M170 150L210 40L250 150Z"/><path d="M240 150L280 80L320 150Z"/></g>',
  martires: '<rect y="140" width="320" height="50" fill="#26261d"/><path d="M70 140A90 90 0 0 1 250 140Z" fill="#26261d"/><g fill="#efe4cc"><circle cx="110" cy="96" r="11"/><circle cx="160" cy="76" r="11"/><circle cx="210" cy="96" r="11"/><ellipse cx="160" cy="124" rx="12" ry="20"/></g>',
  realejo: '<rect width="320" height="190" fill="#efe4cc"/><path d="M30 70q50-50 110 0t140 10" fill="none" stroke="#db662c" stroke-width="22" stroke-linecap="round"/><path d="M60 130q60 40 200-10" fill="none" stroke="#1f120c" stroke-width="16" stroke-linecap="round"/>',
};
const arte = (id) => `<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${id === 'realejo' ? '' : '<rect width="320" height="190" fill="#7a3a1e"/><rect y="95" width="320" height="95" fill="#b4532a"/>'}${ARTE[id]}</svg>`;

function trazo(p) {
  if (p.length < 2) return '';
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C${(b.x + (c.x - a.x) / 6).toFixed(1)} ${(b.y + (c.y - a.y) / 6).toFixed(1)} ${(c.x - (e.x - b.x) / 6).toFixed(1)} ${(c.y - (e.y - b.y) / 6).toFixed(1)} ${c.x} ${c.y}`;
  }
  return d;
}

function mapaSVG(paradas, { papel = true, dibuja = false } = {}) {
  const land = papel ? '#e7d9bb' : '#24221a', hill = papel ? '#dccaa5' : '#2e2b21', water = papel ? '#b9c9c4' : '#2c3b3a', lab = papel ? '#8a7550' : '#8f8166', ink = papel ? '#1f120c' : '#f1e7d2';
  let g = `<svg viewBox="0 0 720 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plaza Larga"><rect width="720" height="520" fill="${land}"/><path d="M60 230Q140 60 330 70Q420 80 430 150Q400 230 300 250Q170 280 60 230Z" fill="${hill}"/><path d="M420 120Q520 40 690 70L700 230Q600 240 520 220Q440 200 420 120Z" fill="${hill}"/><path d="M250 320Q340 280 470 300Q560 280 700 270L700 400Q560 420 430 410Q300 400 250 320Z" fill="${hill}"/><path d="M700 236Q600 250 520 238Q440 228 390 262Q330 300 250 300Q150 300 20 330" fill="none" stroke="${water}" stroke-width="9" stroke-linecap="round"/><g fill="${papel ? '#b49b70' : '#4a4234'}"><rect x="336" y="322" width="70" height="18" rx="2"/><rect x="340" y="306" width="12" height="16"/><rect x="364" y="300" width="14" height="22"/><rect x="390" y="308" width="12" height="14"/></g><g font-family="Erode, Georgia, serif" font-size="20" font-weight="700" fill="${lab}"><text x="70" y="96">Albaicín</text><text x="640" y="190" text-anchor="middle">Sacromonte</text><text x="371" y="368" text-anchor="middle">Alhambra</text><text x="610" y="400" text-anchor="middle">Cerro del Sol</text><text x="30" y="404">Realejo</text></g>`;
  if (paradas.length) g += `<path pathLength="1" class="${dibuja ? 'route' : ''}" d="${trazo([SALIDA, ...paradas])}" fill="none" stroke="#db662c" stroke-width="6" stroke-linecap="round"/>`;
  g += `<rect x="${SALIDA.x - 13}" y="${SALIDA.y - 13}" width="26" height="26" rx="5" fill="#baa373" stroke="${ink}" stroke-width="2"/><text x="${SALIDA.x - 20}" y="${SALIDA.y + 7}" text-anchor="end" font-family="Erode, Georgia, serif" font-size="20" font-weight="700" fill="${ink}" paint-order="stroke" stroke="${land}" stroke-width="5">Plaza Larga</text>`;
  paradas.forEach((s, i) => { g += `<circle cx="${s.x}" cy="${s.y}" r="18" fill="#db662c" stroke="${ink}" stroke-width="2"/><text x="${s.x}" y="${s.y + 6}" text-anchor="middle" font-family="Erode, Georgia, serif" font-size="18" font-weight="700" fill="#170c05">${i + 1}</text>`; });
  return g + '</svg>';
}

function Contador({ etiqueta, sub, valor, min, max = 12, cambia, t }) {
  return (
    <div className="stp">
      <span>{etiqueta}{sub && <small>{sub}</small>}</span>
      <button type="button" disabled={valor <= min} onClick={() => cambia(Math.max(min, valor - 1))} aria-label={`${t.menos} ${etiqueta.toLowerCase()}`}>−</button>
      <output>{valor}</output>
      <button type="button" disabled={valor >= max} onClick={() => cambia(Math.min(max, valor + 1))} aria-label={`${t.mas} ${etiqueta.toLowerCase()}`}>+</button>
    </div>
  );
}

const Opt = ({ on, onClick, b, s }) => (
  <button type="button" className={`opt${on ? ' sel' : ''}`} aria-pressed={on} onClick={onClick}><b>{b}</b>{s && <span>{s}</span>}</button>
);

export default function DisenaClient() {
  const { lang } = useLanguage();
  const t = T[lang];
  const [paso, setPaso] = useState('inicio');
  const [modo, setModo] = useState(null);
  const [plan, setPlan] = useState('cita');
  const [personas, setPersonas] = useState(3);
  const [adultos, setAdultos] = useState(2);
  const [peques, setPeques] = useState(0);
  const [mayores, setMayores] = useState(0);
  const [hostel, setHostel] = useState('');
  const [codigoHostel, setCodigoHostel] = useState('');
  const [fecha, setFecha] = useState(hoy);
  const [verCal, setVerCal] = useState(false);
  const [mesCal, setMesCal] = useState(null);
  const [franja, setFranja] = useState('tarde');
  const [elegidas, setElegidas] = useState([]);
  const [final, setFinal] = useState(null);
  const [abierto, setAbierto] = useState(false);
  const [idioma, setIdioma] = useState(lang === 'en' ? 1 : 0);
  const [rol, setRol] = useState(null);
  const [dice, setDice] = useState('');
  const [historiaLista, setHistoriaLista] = useState(false);
  const [salida, setSalida] = useState(null);
  const [demo, setDemo] = useState(false);
  const [pendiente, setPendiente] = useState(null);
  const [semilla, setSemilla] = useState('');
  const app = useRef(null);

  // ?con=… viene de la portada; ?hostel=ORI, del QR de un hostel.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get('con');
    const ej = q.get('demo') === '1';
    setDemo(ej);
    const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    setSemilla(Array.from(crypto.getRandomValues(new Uint8Array(2)), (n) => A[n % 32]).join(''));
    const sid = q.get('salida');
    if (sid) { setPendiente(sid.slice(0, 60)); setModo('solo'); setPaso('cuando'); return; }
    const h = (q.get('hostel') || '').replace(/[^a-z]/gi, '').slice(0, 4).toUpperCase();
    if (h) { setCodigoHostel(h); setModo('hostel'); setPaso('como'); }
    else if (CON.includes(c)) { setModo(c); setPaso('como'); }
  }, []);

  const lista = useSalidas(demo);
  const sal = lista.find((x) => x.id === salida);
  const planDe = (x) => PLANES[x.plan]?.[lang] || x.plan;
  useEffect(() => { if (sal && (!igual(aFecha(sal), fecha) || sal.franja !== franja)) setSalida(null); }, [fecha, franja, sal]);
  const unirse = (x) => { setSalida(x.id); setFecha(aFecha(x)); setFranja(x.franja); setVerCal(false); if (modo === 'amigos') setAbierto(true); };
  useEffect(() => {
    const x = pendiente && lista.find((s) => s.id === pendiente);
    if (x) { setPendiente(null); setSalida(x.id); setFecha(aFecha(x)); setFranja(x.franja); }
  }, [lista, pendiente]);
  const flujo = flujoDe(modo);
  const ir = (p) => {
    setPaso(p); setDice('');
    const top = app.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) window.scrollBy({ top: top - 84 });
  };
  const siguiente = () => ir(flujo[flujo.indexOf(paso) + 1]);
  const atras = () => ir(flujo[Math.max(0, flujo.indexOf(paso) - 1)]);

  useEffect(() => {
    if (paso !== 'revela') return;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(() => setPaso('pasaporte'), quieto ? 300 : 2900);
    return () => clearTimeout(id);
  }, [paso]);

  const paradas = elegidas.map((id) => PARADAS.find((p) => p.id === id));
  const social = modo === 'solo' || modo === 'hostel' || (modo === 'amigos' && abierto);
  const total = modo === 'solo' || modo === 'hostel' ? 1 : modo === 'pareja' ? 2 : modo === 'familia' ? adultos + peques + mayores : personas;
  const pp = precioPorPersona(total);
  const precioCorto = modo === 'solo' || modo === 'hostel' ? t.rango : pp ? t.porPersona(pp) : t.aConfirmar;
  const finalElegido = FINALES.find((f) => f.id === final);
  const finalTexto = finalElegido && finalElegido.id !== 'nada' ? finalElegido[lang][0] : '';
  const dia = `${etiquetaDia(fecha, lang, t)} · ${t.franjas[franja][0].toLowerCase()}`;

  const nombre = useMemo(() => {
    const nm = NOMBRE[lang];
    const cuenta = {};
    paradas.forEach((p) => { cuenta[p.c] = (cuenta[p.c] || 0) + 1; });
    const tipo = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a] || paradas.findIndex((s) => s.c === a) - paradas.findIndex((s) => s.c === b))[0] || 'vistas';
    const q = nm.quien[modo || 'solo'];
    return lang === 'es' ? `${q} ${nm.tipo[tipo]} ${nm.franja[franja]}` : `The ${nm.tipo[tipo]} ${q} ${nm.franja[franja]}`;
  }, [paradas, modo, franja, lang]);

  const codigo = useMemo(() => {
    let k = 0;
    `${elegidas.join('')}${final}${fecha.getDate()}${franja}${modo}`.split('').forEach((ch) => { k = (k * 31 + ch.charCodeAt(0)) % 9000; });
    return `TRUE-${codigoHostel ? `${codigoHostel}-` : ''}${1000 + k}${semilla}`;
  }, [elegidas, final, fecha, franja, modo, codigoHostel, semilla]);

  const nombres = paradas.map((p) => p[lang].n);
  const listaFrase = nombres.length > 1 ? `${nombres.slice(0, -1).join(', ')} ${t.y} ${nombres.at(-1)}` : nombres[0] || '';
  const porque = t.why({ cita: modo === 'pareja' && plan === 'cita', lista: listaFrase, tarde: franja === 'tarde', final: finalTexto });

  // Guarda el pasaporte en el panel (sin datos personales) al pulsar «Reservar por WhatsApp».
  const guardarReserva = () => {
    if (demo) return;
    const iso = `${fecha.getFullYear()}-${String(fecha.getMonth() + 1).padStart(2, '0')}-${String(fecha.getDate()).padStart(2, '0')}`;
    const cuerpo = JSON.stringify({
      codigo, salida_id: sal?.id || null, modo, personas: total, fecha: iso, franja, compartida: !!(sal || social),
      hostel_codigo: codigoHostel || null, nombre_ruta: nombre,
      pasaporte: { paradas: elegidas, final, quien: modo, plan: modo === 'pareja' ? plan : null, personas: total, adultos, peques, mayores, idioma: t.idiomas[idioma], rol: rol ? t.roles[rol] : null, hostel: hostel.trim() || codigoHostel || null, abierto, lang },
    });
    try { navigator.sendBeacon('/api/reservas', new Blob([cuerpo], { type: 'application/json' })); } catch {}
  };
  const textoWA = () => {
    const quien = modo === 'amigos' ? t.quien.amigos(personas) : modo === 'familia' ? t.quien.familia(adultos, peques, mayores) : t.quien[modo || 'solo'];
    const extra = [
      sal && t.extra.salida(planDe(sal), sal.apuntados),
      modo === 'pareja' && t.extra[plan],
      modo === 'hostel' && (hostel.trim() || codigoHostel) && t.extra.hostel(hostel.trim() || codigoHostel),
      (modo === 'solo' || modo === 'hostel') && t.extra.idioma(t.idiomas[idioma]),
      (modo === 'solo' || modo === 'hostel') && rol && t.extra.rol(t.roles[rol]),
    ].filter(Boolean).join('\n');
    return t.wa({ nombre, codigo, quien, cuando: `${fecha.toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}, ${t.franjas[franja][0].toLowerCase()}`, tipo: social ? t.compartidaC : t.privadaC, paradas: nombres.join(' → '), final: finalTexto, extra });
  };

  const alternar = (id) => {
    const p = PARADAS.find((x) => x.id === id);
    if (elegidas.includes(id)) { setElegidas(elegidas.filter((x) => x !== id)); setDice(t.quitada); return; }
    if (elegidas.length >= MAX) return;
    setElegidas([...elegidas, id].sort((a, b) => PARADAS.findIndex((x) => x.id === a) - PARADAS.findIndex((x) => x.id === b)));
    setDice(p[lang].s);
  };

  const elegirModo = (m) => {
    setModo(m); setAbierto(false);
    if (m === 'hostel') { setFecha(hoy()); setFranja('tarde'); }
  };

  const descargarHistoria = async () => {
    const W = 1080, H = 1920;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    await Promise.all([document.fonts.load('700 96px Erode'), document.fonts.load('400 40px Erode')]);
    const carga = (src) => new Promise((ok, mal) => { const im = new window.Image(); im.onload = () => ok(im); im.onerror = mal; im.src = src; });
    ctx.fillStyle = '#0e0c0a'; ctx.fillRect(0, 0, W, H);
    try { const g = await carga(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(CABRA.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '))}`); ctx.drawImage(g, W - 250, 90, 170, 170); } catch { /* sin cabra */ }
    ctx.fillStyle = '#baa373'; ctx.font = '400 40px Erode';
    ctx.fillText(t.historiaArriba, 80, 150);
    ctx.fillStyle = '#f1e7d2'; ctx.font = '700 100px Erode';
    let linea = '', y = 420;
    nombre.split(' ').forEach((w) => {
      const prueba = linea ? `${linea} ${w}` : w;
      if (ctx.measureText(prueba).width > W - 160) { ctx.fillText(linea, 80, y); y += 108; linea = w; } else linea = prueba;
    });
    ctx.fillText(linea, 80, y);
    const mapa = await carga(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(mapaSVG(paradas, { papel: false }))}`);
    const my = y + 70;
    const mh = Math.min((W - 120) * 520 / 720, H - my - 90 - paradas.length * 74 - 230);
    const mw = mh * 720 / 520, mx = (W - mw) / 2;
    ctx.save(); ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 28); ctx.clip(); ctx.drawImage(mapa, mx, my, mw, mh); ctx.restore();
    let ly = my + mh + 90;
    paradas.forEach((p, i) => {
      ctx.fillStyle = '#db662c'; ctx.beginPath(); ctx.arc(104, ly - 15, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#170c05'; ctx.font = '700 30px Erode'; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), 104, ly - 4);
      ctx.textAlign = 'left'; ctx.fillStyle = '#f1e7d2'; ctx.font = '400 44px Erode'; ctx.fillText(p[lang].n, 150, ly);
      ly += 74;
    });
    ctx.fillStyle = '#db662c'; ctx.font = '700 52px Erode'; ctx.fillText(t.historiaAbajo, 80, H - 130);
    ctx.fillStyle = '#a99b80'; ctx.font = '400 36px Erode'; ctx.fillText(`${etiquetaDia(fecha, lang, t)} · ${codigo}`, 80, H - 70);
    const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
    const archivo = new File([blob], 'mi-granada-true.png', { type: 'image/png' });
    if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [archivo] })) {
      try { await navigator.share({ files: [archivo] }); setHistoriaLista(true); return; } catch { /* sigue con la descarga */ }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'mi-granada-true.png'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
    setHistoriaLista(true);
  };

  const reiniciar = () => {
    setElegidas([]); setFinal(null); setFecha(hoy()); setFranja('tarde'); setRol(null); setAbierto(false); setHistoriaLista(false);
    if (!codigoHostel) setModo(null);
    ir(codigoHostel ? 'como' : 'inicio');
  };

  const pie = (ok = true, texto) => {
    const i = flujo.indexOf(paso);
    return (
      <div className="foot">
        {i > 0 && <button type="button" className="btn ghost" onClick={atras}>{t.atras}</button>}
        <button type="button" className="btn main" disabled={!ok} onClick={siguiente}>{texto || t.siguiente}</button>
      </div>
    );
  };

  // Barra de arriba: la Cabra avanza hasta el pasaporte.
  const r = Math.max(0, flujo.indexOf(paso)) / (flujo.length - 1);

  const perk = () => {
    if (modo === 'solo') return <div className="perk"><b>{t.perkSolo[0]}</b>{t.perkSolo[1]}</div>;
    if (modo === 'pareja') return (
      <div className="perk"><b>{t.perkPareja}</b>
        <div className="chips">
          {['cita', 'colegas'].map((p) => <button key={p} type="button" className={`chip${plan === p ? ' sel' : ''}`} aria-pressed={plan === p} onClick={() => { setPlan(p); if (p === 'cita') setFranja('tarde'); }}>{t[p]}</button>)}
        </div>
        {plan === 'cita' ? t.citaTxt : t.colegasTxt}
      </div>
    );
    if (modo === 'amigos') return (
      <div className="perk"><b>{t.perkAmigos}</b>
        <Contador etiqueta={t.personas} valor={personas} min={2} cambia={setPersonas} t={t} />
        {pp && <span className="note">{t.precio(pp, personas)}</span>}
      </div>
    );
    if (modo === 'familia') return (
      <div className="perk"><b>{t.perkFamilia}</b>
        <Contador etiqueta={t.adultos} valor={adultos} min={1} cambia={setAdultos} t={t} />
        <Contador etiqueta={t.peques} sub={t.pequesSub} valor={peques} min={0} cambia={setPeques} t={t} />
        <Contador etiqueta={t.mayores} sub={t.mayoresSub} valor={mayores} min={0} cambia={setMayores} t={t} />
        <span className="note">{t.familiaNota}</span>
      </div>
    );
    if (modo === 'hostel') return (
      <div className="perk"><b>{t.perkHostel}</b>
        {codigoHostel ? <span>{t.hostelQR(codigoHostel)}</span> : <input type="text" value={hostel} onChange={(e) => setHostel(e.target.value.slice(0, 60))} placeholder={t.hostelPh} aria-label={t.hostelPh} autoComplete="off" />}
        <span>{t.hostelTxt}</span>
      </div>
    );
    return null;
  };

  const calendario = () => {
    const m = mesCal || new Date(fecha.getFullYear(), fecha.getMonth(), 1);
    const primero = (m.getDay() + 6) % 7, dias = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate(), h = hoy();
    return (
      <div className="cal">
        <header>
          <button type="button" onClick={() => setMesCal(new Date(m.getFullYear(), m.getMonth() - 1, 1))} aria-label="‹">‹</button>
          <span>{cap(MESES[lang][m.getMonth()])} {m.getFullYear()}</span>
          <button type="button" onClick={() => setMesCal(new Date(m.getFullYear(), m.getMonth() + 1, 1))} aria-label="›">›</button>
        </header>
        <div className="g">
          {INICIALES[lang].map((x, i) => <i key={i}>{x}</i>)}
          {Array.from({ length: primero }, (_, i) => <span key={`v${i}`} />)}
          {Array.from({ length: dias }, (_, i) => {
            const d = new Date(m.getFullYear(), m.getMonth(), i + 1);
            return <button key={i} type="button" className={igual(d, fecha) ? 'sel' : ''} disabled={d < h} onClick={() => { setFecha(d); setVerCal(false); }} aria-label={`${i + 1} ${MESES[lang][d.getMonth()]}`}>{i + 1}</button>;
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="dtg min-h-[100dvh]">
      <Nav />
      <main className="wrap">
        <section ref={app} className="app" aria-label="Diseña tu Granada">
          <div className="trail" aria-hidden="true">
            <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, right: 92 }}>
              <div style={{ position: 'absolute', left: 0, right: 0, top: 21, borderTop: '2px dashed var(--line)' }} />
              <div style={{ position: 'absolute', left: 0, top: 20, height: 3, width: `${r * 100}%`, background: 'var(--gold)', transition: 'width .5s' }} />
              <div style={{ position: 'absolute', left: `calc(${r * 100}% - ${r * 28}px)`, top: 0, width: 28, height: 28, transition: 'left .5s' }}><Cabra size={28} /></div>
            </div>
            <div style={{ position: 'absolute', right: 0, top: 12, fontSize: 11, fontWeight: 700, color: 'var(--gold)', letterSpacing: '.04em' }}>{lang === 'es' ? 'PASAPORTE' : 'PASSPORT'}</div>
          </div>

          <div className="screen" data-paso={paso} aria-live="polite">
            {paso === 'inicio' && (<>
              <Dice>{t.inicioCabra}</Dice>
              <h2>{t.inicioTitulo}</h2>
              <div className="pills">{t.pills.map((p) => <span key={p}>{p}</span>)}</div>
              <div className="teaser" aria-hidden="true">
                <div className="pc b"><small>{t.muestra[0][0]}</small><b>{t.muestra[0][1]}</b></div>
                <div className="pc a"><small>{t.muestra[1][0]}</small><b>{t.muestra[1][1]}</b><small>{t.muestra[1][2]}</small></div>
              </div>
              <p className="note">{t.inicioNota}</p>
              {pie(true, t.empezar)}
            </>)}

            {paso === 'como' && (<>
              <Dice>{t.comoCabra}</Dice>
              <div className="grid">
                {CON.map((m) => <Opt key={m} on={modo === m} onClick={() => elegirModo(m)} b={t.modos[m][0]} s={t.modos[m][1]} />)}
              </div>
              {perk()}
              {pie(!!modo)}
            </>)}

            {paso === 'cuando' && (<>
              <Dice>{t.cuandoCabra(modo)}</Dice>
              {(modo === 'solo' || modo === 'hostel' || modo === 'amigos') && lista.length > 0 && (
                <div className="sal">
                  <h3>{t.salTit}</h3>
                  {demo && <span className="ej">{t.salEj}</span>}
                  {lista.map((x) => {
                    const f = aFecha(x); const falta = Math.max(0, x.minimo - x.apuntados);
                    return (
                      <button key={x.id} type="button" className={`sa${salida === x.id ? ' sel' : ''}`} aria-pressed={salida === x.id} onClick={() => unirse(x)}>
                        <b>{planDe(x)}</b>
                        <span className="va">{t.van(x.apuntados)}<br /><small>{t.quedan(x.plazas - x.apuntados)}</small></span>
                        <small>{etiquetaDia(f, lang, t)} · {f.getDate()}/{f.getMonth() + 1} · {t.franjas[x.franja][0].toLowerCase()}</small>
                        <span className="bar" aria-hidden="true">{Array.from({ length: x.plazas }, (_, i) => <i key={i} className={i < x.apuntados ? 'on' : ''} />)}</span>
                        <span className={`ok${falta ? ' falta' : ''}`}>{falta ? t.falta(falta) : t.sale}</span>
                      </button>
                    );
                  })}
                  <p className="lbl">{t.salO}</p>
                </div>
              )}
              <div className="scrollx">
                {Array.from({ length: 7 }, (_, i) => sumaDias(hoy(), i)).map((d) => (
                  <button key={d.toDateString()} type="button" className={`chip${igual(d, fecha) && !verCal ? ' sel' : ''}`} aria-pressed={igual(d, fecha)} onClick={() => { setFecha(d); setVerCal(false); }}>{etiquetaDia(d, lang, t)}</button>
                ))}
                <button type="button" className={`chip${verCal || fecha > sumaDias(hoy(), 6) ? ' sel' : ''}`} onClick={() => { setVerCal(!verCal); setMesCal(new Date(fecha.getFullYear(), fecha.getMonth(), 1)); }}>
                  {fecha > sumaDias(hoy(), 6) ? etiquetaDia(fecha, lang, t) : t.otraFecha}
                </button>
              </div>
              {verCal && calendario()}
              <div className="grid">
                {['manana', 'tarde'].map((f) => <Opt key={f} on={franja === f} onClick={() => setFranja(f)} b={t.franjas[f][0]} s={t.franjas[f][1]} />)}
              </div>
              <div className="dep">
                <span><b>{sal || social ? t.compartida(dia) : t.privada(dia)}</b><br /><span className="note">{sal ? t.enSalida(planDe(sal), sal.apuntados) : social ? t.compartidaTxt : t.privadaTxt(modo)}</span></span>
              </div>
              {pie()}
            </>)}

            {paso === 'paradas' && (<>
              <Dice>{t.paradasCabra}</Dice>
              <div className="scrollx">
                {RUTAS_LISTAS.map((rl) => {
                  const on = rl.s.join() === elegidas.join();
                  return <button key={rl.id} type="button" className={`chip${on ? ' sel' : ''}`} aria-pressed={on} onClick={() => { setElegidas([...rl.s]); setDice(t.lista); }}>{rl[lang]}</button>;
                })}
              </div>
              <div className="line" aria-label={nombres.join(', ')}>
                <div className="st"><span className="dot home">E</span><span><b>Plaza Larga</b><small>{t.recoges}</small></span><span /></div>
                {paradas.map((s, i) => (
                  <div className="st" key={s.id}><span className="dot">{i + 1}</span><span><b>{s[lang].n}</b></span><button type="button" className="x" onClick={() => alternar(s.id)} aria-label={`${t.quitar} ${s[lang].n}`}>×</button></div>
                ))}
                <div className="st"><span className="dot ghost">★</span><span><b style={{ color: 'var(--mute)' }}>{paradas.length >= MAX ? t.completa : t.otra}</b><small>{paradas.length ? t.lineaInfo(precioCorto) : t.finalLuego}</small></span><span /></div>
              </div>
              <p className="say" aria-live="polite">{dice}</p>
              <div className="tiles">
                {PARADAS.filter((s) => !elegidas.includes(s.id)).map((s) => (
                  <button key={s.id} type="button" className="tile" disabled={elegidas.length >= MAX} onClick={() => alternar(s.id)}>
                    <span className="th" dangerouslySetInnerHTML={{ __html: arte(s.id) }} />
                    <span><b>{s[lang].n}</b></span>
                  </button>
                ))}
              </div>
              {pie(elegidas.length > 0)}
            </>)}

            {paso === 'final' && (<>
              <Dice>{t.finalCabra}</Dice>
              <div className="grid">
                {FINALES.filter((f) => !(modo === 'familia' && f.adultos)).map((f) => <Opt key={f.id} on={final === f.id} onClick={() => setFinal(f.id)} b={f[lang][0]} s={f[lang][1]} />)}
              </div>
              {pie(!!final, flujo.includes('gente') ? t.siguiente : t.sellar)}
            </>)}

            {paso === 'gente' && modo === 'amigos' && (<>
              <Dice>{t.genteAmigos(personas)}</Dice>
              <div className="grid">
                <Opt on={!abierto} onClick={() => setAbierto(false)} b={t.soloNos[0]} s={t.soloNos[1]} />
                <Opt on={abierto} onClick={() => setAbierto(true)} b={t.abierto[0]} s={t.abierto[1]} />
              </div>
              <p className="note">{t.abiertoNota}</p>
              {pie(true, t.sellar)}
            </>)}

            {paso === 'gente' && modo !== 'amigos' && (<>
              <Dice>{t.genteCabra}</Dice>
              <p className="lbl">{t.idiomaLbl}</p>
              <div className="chips">{t.idiomas.map((l, i) => <button key={l} type="button" className={`chip${idioma === i ? ' sel' : ''}`} aria-pressed={idioma === i} onClick={() => setIdioma(i)}>{l}</button>)}</div>
              <p className="lbl">{t.rolLbl}</p>
              <div className="chips">{Object.entries(t.roles).map(([k, v]) => <button key={k} type="button" className={`chip${rol === k ? ' sel' : ''}`} aria-pressed={rol === k} onClick={() => setRol(k)}>{v}</button>)}</div>
              <p className="note">{t.rolNota}</p>
              {pie(!!rol, t.sellar)}
            </>)}

            {paso === 'revela' && (
              <div className="reveal">
                <Cabra size={84} />
                <h2>{t.momento}</h2>
                {t.revela(elegidas.length).map((x) => <p key={x}>{x}</p>)}
                <button type="button" className="btn ghost small" onClick={() => setPaso('pasaporte')}>{t.saltar}</button>
              </div>
            )}

            {paso === 'pasaporte' && (<>
              <div className="pass">
                <div className="stamp">TRUE<br />Granada<br />{etiquetaDia(fecha, lang, t)}</div>
                <div className="k">{t.pasK}</div>
                <h3>{nombre}</h3>
                <p className="why">{porque}</p>
                <div className="map" dangerouslySetInnerHTML={{ __html: mapaSVG(paradas, { papel: true, dibuja: true }) }} />
                <div className="stats">
                  <div><small>{t.duracion}</small><b>2 h 30</b></div>
                  <div><small>{t.grupo}</small><b>{t.pers(total)}</b></div>
                  <div><small>{t.precioC}</small><b>{precioCorto}</b></div>
                </div>
                {paradas.map((s, i) => <div className="li" key={s.id}><span className="n">{i + 1}</span><div><strong>{s[lang].n}</strong><p>{s[lang].s}</p></div></div>)}
                {finalTexto && <div className="li"><span className="n">★</span><div><strong>{finalTexto}</strong><p>{finalElegido[lang][1]}</p></div></div>}
                <div className="ref"><span>{dia} · {social ? t.compartidaC : t.privadaC}</span><b>{codigo}</b></div>
              </div>
              <a className="btn main" href={whatsappLink(textoWA())} target="_blank" rel="noreferrer" onClick={guardarReserva}>{t.reservar}</a>
              <div className="row"><button type="button" className="btn ghost small" style={{ flex: 1 }} onClick={descargarHistoria}>{historiaLista ? t.historiaOk : t.historia}</button></div>
              <p className="note">{t.nota}</p>
              <button type="button" className="btn ghost small" onClick={reiniciar}>{t.otraRuta}</button>
            </>)}
          </div>
        </section>
      </main>
    </div>
  );
}
