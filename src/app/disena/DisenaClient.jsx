'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';
import { PARADAS, RUTAS_LISTAS, FINALES, CON, SALIDA, precioPorPersona } from '@/data/disena';

// «Diseña tu Granada» como app: una pantalla por paso, sin scroll de página,
// el botón abajo al alcance del pulgar y la Cabra acompañando todo el camino.

const MAX_PARADAS = 4;

const STICKER = {
  solo: '/images/quiz/quiz-solo.webp',
  pareja: '/images/quiz/quiz-en-pareja.webp',
  amigos: '/images/quiz/quiz-con-amigos.webp',
  familia: '/images/quiz/quiz-en-familia.webp',
  hostel: '/images/quiz/quiz-solo.webp',
};

const T = {
  es: {
    cerrar: 'Salir', atras: 'Atrás', siguiente: 'Siguiente', sellar: 'Sellar mi pasaporte', saltar: 'Saltar',
    paso: (a, b) => `Paso ${a} de ${b}`,
    cabra: {
      con: '¡Buenas! Soy la Cabra de TRUE. ¿Con quién vienes a Granada?',
      cuantos: '¿Cuántos sois?',
      hostel: '¿En qué hostel estás? Así te juntamos con gente de otros.',
      idioma: '¿En qué idioma quieres la ruta?',
      cuando: '¿Qué día salimos?',
      paradas: 'Ahora tu ruta. Toca paradas y mira cómo se dibuja.',
      final: '¿Y cómo acabamos la tarde?',
    },
    con: { solo: 'Voy solo/a', pareja: 'En pareja', amigos: 'Con amigos', familia: 'En familia', hostel: 'Estoy en un hostel' },
    conSub: { hostel: 'Únete a gente de otros hostels' },
    personas: 'Personas', adultos: 'Adultos', peques: 'Peques', menos: 'Menos', mas: 'Más',
    hostelPh: 'Nombre del hostel',
    idiomas: ['Español', 'English', 'Français', 'Otro'],
    hoy: 'Hoy', otraFecha: 'Otra fecha',
    franja: { manana: ['Por la mañana', 'Granada despertando'], tarde: ['Al atardecer', 'La Alhambra se pone naranja'] },
    horaNota: 'La hora exacta te la confirmamos por WhatsApp.',
    listas: 'Rutas listas', elegidas: (k) => `${k} de ${MAX_PARADAS} paradas`, duracion: '2 h 30 en e-bike',
    revela: ['Juntando tus paradas', 'Buscando tu nombre de cabra', 'Dibujando el mapa'], momento: 'Un momento…',
    pasaporte: 'Pasaporte TRUE', cuandoC: 'Cuándo', duracionC: 'Duración', precioC: 'Precio',
    reservar: 'Reservar por WhatsApp', historia: 'Historia', otraRuta: 'Diseñar otra ruta',
    nota: 'Aún no cobramos online: te confirmamos plaza y precio por WhatsApp.',
    compartida: '45–55 € por persona, según el grupo',
    porPersona: (p, k) => `${p} € por persona, ${p * k} € en total`,
    aConfirmar: 'Te lo confirmamos según el grupo',
    esquema: 'Esquema, no a escala',
    wa: (d) => `Hola TRUE 🐐 Soy «${d.nombre}». Código ${d.codigo}.\n${d.cuando} · ${d.quien}\nRuta en e-bike: Plaza Larga → ${d.paradas}${d.final ? `\nPara acabar: ${d.final}` : ''}${d.hostel ? `\nHostel: ${d.hostel}` : ''}${d.idioma ? `\nIdioma: ${d.idioma}` : ''}\n¿Tenéis plaza?`,
    quien: { solo: '1 persona (solo/a)', pareja: '2 personas (pareja)', amigos: (k) => `${k} amigos`, familia: (a, k) => `${a} adultos y ${k} peques`, hostel: '1 persona (desde un hostel)' },
    historiaArriba: 'Mi Granada en e-bike', historiaAbajo: 'Diseña la tuya en betrue.es',
    ladoT: 'Diseña tu Granada', ladoP: 'Ábrelo en el móvil: está hecho para el pulgar.',
  },
  en: {
    cerrar: 'Exit', atras: 'Back', siguiente: 'Next', sellar: 'Stamp my passport', saltar: 'Skip',
    paso: (a, b) => `Step ${a} of ${b}`,
    cabra: {
      con: 'Hi! I’m the TRUE goat. Who are you coming to Granada with?',
      cuantos: 'How many of you?',
      hostel: 'Which hostel are you at? We’ll put you with people from other hostels.',
      idioma: 'Which language would you like?',
      cuando: 'Which day do we ride?',
      paradas: 'Now your route. Tap stops and watch it being drawn.',
      final: 'And how do we finish the evening?',
    },
    con: { solo: 'I’m solo', pareja: 'As a couple', amigos: 'With friends', familia: 'With family', hostel: 'I’m at a hostel' },
    conSub: { hostel: 'Join people from other hostels' },
    personas: 'People', adultos: 'Adults', peques: 'Kids', menos: 'Fewer', mas: 'More',
    hostelPh: 'Hostel name',
    idiomas: ['Español', 'English', 'Français', 'Other'],
    hoy: 'Today', otraFecha: 'Another date',
    franja: { manana: ['In the morning', 'Granada waking up'], tarde: ['At sunset', 'The Alhambra turns orange'] },
    horaNota: 'We confirm the exact time on WhatsApp.',
    listas: 'Ready-made routes', elegidas: (k) => `${k} of ${MAX_PARADAS} stops`, duracion: '2 h 30 by e-bike',
    revela: ['Putting your stops together', 'Finding your goat name', 'Drawing the map'], momento: 'One moment…',
    pasaporte: 'TRUE passport', cuandoC: 'When', duracionC: 'Duration', precioC: 'Price',
    reservar: 'Book on WhatsApp', historia: 'Story', otraRuta: 'Design another route',
    nota: 'We don’t take payments online yet: we confirm your place and price on WhatsApp.',
    compartida: '€45–55 per person, depending on the group',
    porPersona: (p, k) => `€${p} per person, €${p * k} in total`,
    aConfirmar: 'We confirm it depending on the group',
    esquema: 'Sketch, not to scale',
    wa: (d) => `Hi TRUE 🐐 I'm "${d.nombre}". Code ${d.codigo}.\n${d.cuando} · ${d.quien}\nE-bike route: Plaza Larga → ${d.paradas}${d.final ? `\nTo finish: ${d.final}` : ''}${d.hostel ? `\nHostel: ${d.hostel}` : ''}${d.idioma ? `\nLanguage: ${d.idioma}` : ''}\nDo you have space?`,
    quien: { solo: '1 person (solo)', pareja: '2 people (couple)', amigos: (k) => `${k} friends`, familia: (a, k) => `${a} adults and ${k} kids`, hostel: '1 person (from a hostel)' },
    historiaArriba: 'My Granada by e-bike', historiaAbajo: 'Design yours at betrue.es',
    ladoT: 'Design your Granada', ladoP: 'Open it on your phone: it’s made for your thumb.',
  },
};

const NOMBRE = {
  es: {
    quien: { solo: 'Cabra', hostel: 'Cabra', pareja: 'Dos Cabras', amigos: 'Rebaño', familia: 'Familia Cabra' },
    tipo: { vistas: 'Cazamiradores', historia: 'Cuentahistorias', barrio: 'de Barrio', naturaleza: 'de Monte', arte: 'del Grafiti' },
    franja: { manana: 'de la Mañana', tarde: 'del Atardecer' },
  },
  en: {
    quien: { solo: 'Goat', hostel: 'Goat', pareja: 'Two Goats', amigos: 'Herd', familia: 'Goat Family' },
    tipo: { vistas: 'Viewpoint-Hunting', historia: 'Storytelling', barrio: 'Barrio', naturaleza: 'Mountain', arte: 'Graffiti' },
    franja: { manana: 'of the Morning', tarde: 'of the Sunset' },
  },
};

const DIAS = { es: ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] };
const MESES = {
  es: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
};
const hoy = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const sumaDias = (d, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + k);
const igual = (a, b) => a.toDateString() === b.toDateString();
const isoDia = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fechaLarga = (d, lang) => (lang === 'es'
  ? `${DIAS.es[d.getDay()]} ${d.getDate()} de ${MESES.es[d.getMonth()]}`
  : `${DIAS.en[d.getDay()]} ${d.getDate()} ${MESES.en[d.getMonth()]}`);
const toque = () => { try { navigator.vibrate?.(8); } catch { /* sin vibración */ } };

function flujoDe(con) {
  const extra = con === 'amigos' || con === 'familia' ? ['cuantos'] : con === 'hostel' ? ['hostel', 'idioma'] : con === 'solo' ? ['idioma'] : [];
  return ['con', ...extra, 'cuando', 'paradas', 'final', 'revela', 'pasaporte'];
}

function trazo(p) {
  if (p.length < 2) return '';
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C${(b.x + (c.x - a.x) / 6).toFixed(1)} ${(b.y + (c.y - a.y) / 6).toFixed(1)} ${(c.x - (e.x - b.x) / 6).toFixed(1)} ${(c.y - (e.y - b.y) / 6).toFixed(1)} ${c.x} ${c.y}`;
  }
  return d;
}

// Mapa esquemático (texto SVG, sin datos del usuario). `papel`: versión crema.
function mapaSVG(paradas, { papel = true, dibuja = false } = {}) {
  const tierra = papel ? '#e7d9bb' : '#1a1814', cerro = papel ? '#dccaa5' : '#25221b', agua = papel ? '#b9c9c4' : '#2c3b3a';
  const rotulo = papel ? '#8a7550' : '#8f8166', tinta = papel ? '#1e1a14' : '#f1ece2';
  let g = `<svg viewBox="0 0 720 520" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Plaza Larga"><rect width="720" height="520" fill="${tierra}"/>`
    + `<path d="M60 230Q140 60 330 70Q420 80 430 150Q400 230 300 250Q170 280 60 230Z" fill="${cerro}"/>`
    + `<path d="M420 120Q520 40 690 70L700 230Q600 240 520 220Q440 200 420 120Z" fill="${cerro}"/>`
    + `<path d="M250 320Q340 280 470 300Q560 280 700 270L700 400Q560 420 430 410Q300 400 250 320Z" fill="${cerro}"/>`
    + `<path d="M700 236Q600 250 520 238Q440 228 390 262Q330 300 250 300Q150 300 20 330" fill="none" stroke="${agua}" stroke-width="9" stroke-linecap="round"/>`
    + `<g fill="${papel ? '#b49b70' : '#4a4234'}"><rect x="336" y="322" width="70" height="18" rx="2"/><rect x="340" y="306" width="12" height="16"/><rect x="364" y="300" width="14" height="22"/><rect x="390" y="308" width="12" height="14"/></g>`
    + `<g font-family="Erode, Georgia, serif" font-size="22" font-style="italic" fill="${rotulo}"><text x="70" y="100">Albaicín</text><text x="640" y="190" text-anchor="middle">Sacromonte</text><text x="371" y="372" text-anchor="middle">Alhambra</text><text x="610" y="402" text-anchor="middle">Cerro del Sol</text><text x="30" y="412">Realejo</text></g>`;
  if (paradas.length) {
    g += `<path d="${trazo([SALIDA, ...paradas])}" pathLength="1" class="${dibuja ? 'ruta-dibuja' : ''}" fill="none" stroke="#db662c" stroke-width="7" stroke-linecap="round"/>`;
  }
  g += `<rect x="${SALIDA.x - 14}" y="${SALIDA.y - 14}" width="28" height="28" rx="6" fill="#baa373" stroke="${tinta}" stroke-width="2.5"/>`
    + `<text x="${SALIDA.x - 24}" y="${SALIDA.y + 8}" text-anchor="end" font-family="Erode, Georgia, serif" font-size="24" font-weight="700" fill="${tinta}" paint-order="stroke" stroke="${tierra}" stroke-width="6">Plaza Larga</text>`;
  paradas.forEach((s, i) => {
    g += `<circle cx="${s.x}" cy="${s.y}" r="21" fill="#db662c" stroke="${tinta}" stroke-width="2.5"/><text x="${s.x}" y="${s.y + 7}" text-anchor="middle" font-family="Erode, Georgia, serif" font-size="21" font-weight="700" fill="#000">${i + 1}</text>`;
  });
  return g + '</svg>';
}

// Dibujitos de cada parada (vectores propios).
const ARTE = {
  nicolas: '<path d="M0 120L60 70L110 100L170 50L230 95L280 65L320 90V190H0Z" fill="#efe4cc"/><path d="M0 150H320V190H0Z" fill="#1e1a14"/><g fill="#1e1a14"><rect x="90" y="118" width="150" height="34"/><rect x="100" y="98" width="22" height="22"/><rect x="150" y="88" width="26" height="32"/></g>',
  tristes: '<rect y="120" width="320" height="70" fill="#2c3b3a"/><path d="M40 120a40 40 0 0 1 80 0M200 120a40 40 0 0 1 80 0" fill="none" stroke="#efe4cc" stroke-width="12"/><rect y="106" width="320" height="12" fill="#efe4cc"/>',
  sacro: '<path d="M0 190V80Q160 20 320 70V190Z" fill="#efe4cc"/><g fill="#1e1a14"><path d="M50 130a22 22 0 0 1 44 0v24H50Z"/><path d="M140 110a22 22 0 0 1 44 0v24h-44Z"/><path d="M230 122a22 22 0 0 1 44 0v24h-44Z"/></g>',
  abadia: '<path d="M0 190V130Q160 90 320 130V190Z" fill="#26261d"/><g fill="#efe4cc"><rect x="90" y="76" width="140" height="64"/><rect x="200" y="40" width="32" height="40"/><path d="M196 42L216 20L236 42Z"/></g>',
  llano: '<circle cx="240" cy="60" r="30" fill="#efe4cc"/><path d="M0 110H320V190H0Z" fill="#26261d"/><path d="M0 110H320" stroke="#efe4cc" stroke-width="5"/>',
  generalife: '<path d="M0 190V140H320V190Z" fill="#1e1a14"/><g fill="#26261d"><path d="M10 150L50 50L90 150Z"/><path d="M90 150L130 70L170 150Z"/><path d="M170 150L210 40L250 150Z"/><path d="M240 150L280 80L320 150Z"/></g>',
  martires: '<rect y="140" width="320" height="50" fill="#26261d"/><path d="M70 140A90 90 0 0 1 250 140Z" fill="#26261d"/><g fill="#efe4cc"><circle cx="110" cy="96" r="11"/><circle cx="160" cy="76" r="11"/><circle cx="210" cy="96" r="11"/><ellipse cx="160" cy="124" rx="12" ry="20"/></g>',
  realejo: '<rect width="320" height="190" fill="#efe4cc"/><path d="M30 70q50-50 110 0t140 10" fill="none" stroke="#db662c" stroke-width="22" stroke-linecap="round"/><path d="M60 130q60 40 200-10" fill="none" stroke="#1e1a14" stroke-width="16" stroke-linecap="round"/>',
};
const arte = (id) => `<svg viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${id === 'realejo' ? '' : '<rect width="320" height="190" fill="#7a3a1e"/><rect y="95" width="320" height="95" fill="#b4532a"/>'}${ARTE[id]}</svg>`;

// Iconos de los finales (trazo, sin emoji).
const ICONO = {
  tapas: <><path d="M5 11h14l-1.5 8h-11z" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  flamenco: <><path d="M4 18c4-1 7-5 8-12 1 7 4 11 8 12" /><path d="M8 18c1-2 2.5-4 4-7 1.5 3 3 5 4 7" /></>,
  mirador: <><path d="M3 18h18" /><path d="M7 18a5 5 0 0 1 10 0" /><path d="M12 6v2M5.5 9.5l1.4 1.4M18.5 9.5l-1.4 1.4" /></>,
  taller: <><path d="M14 4l6 6-9 9H5v-6z" /><path d="M12 6l6 6" /></>,
  idiomas: <><path d="M4 5h11v8H8l-4 3z" /><path d="M15 9h5v8l-3-2h-6v-2" /></>,
  nada: <><circle cx="6" cy="16" r="3.5" /><circle cx="18" cy="16" r="3.5" /><path d="M6 16l4-7h5l3 7M10 9l3 7" /></>,
};

export default function DisenaClient() {
  const { lang, setLang } = useLanguage();
  const t = T[lang];
  const [paso, setPaso] = useState('con');
  const [con, setCon] = useState(null);
  const [personas, setPersonas] = useState(4);
  const [adultos, setAdultos] = useState(2);
  const [peques, setPeques] = useState(1);
  const [hostel, setHostel] = useState('');
  const [codigoHostel, setCodigoHostel] = useState('');
  const [idioma, setIdioma] = useState(lang === 'en' ? 1 : 0);
  const [fecha, setFecha] = useState(hoy);
  const [franja, setFranja] = useState('tarde');
  const [elegidas, setElegidas] = useState([]);
  const [final, setFinal] = useState(null);
  const [dice, setDice] = useState('');
  const [historiaLista, setHistoriaLista] = useState(false);
  const pantalla = useRef(null);
  const avanzar = useRef(null);

  // ?con=… viene de la portada; ?hostel=ORI, del QR de un hostel.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get('con');
    const h = (q.get('hostel') || '').replace(/[^a-z]/gi, '').slice(0, 4).toUpperCase();
    if (h) { setCodigoHostel(h); setCon('hostel'); setPaso('idioma'); }
    else if (CON.includes(c)) { setCon(c); setPaso(flujoDe(c)[1]); }
  }, []);
  useEffect(() => () => clearTimeout(avanzar.current), []);

  const flujo = useMemo(() => flujoDe(con), [con]);
  const contables = flujo.filter((p) => p !== 'revela' && p !== 'pasaporte');
  const fin = paso === 'pasaporte' || paso === 'revela';
  const n = fin ? contables.length : contables.indexOf(paso) + 1;
  const progreso = fin ? 1 : (n - 1) / contables.length;

  const ir = (p) => { setPaso(p); setDice(''); pantalla.current?.scrollTo({ top: 0 }); };
  const siguiente = () => ir(flujo[flujo.indexOf(paso) + 1]);
  const atras = () => ir(flujo[Math.max(0, flujo.indexOf(paso) - 1)]);

  // Primera pantalla: se marca, vibra y pasa sola a la siguiente.
  const elegirCon = (k) => {
    setCon(k); toque();
    clearTimeout(avanzar.current);
    avanzar.current = setTimeout(() => ir(flujoDe(k)[1]), 320);
  };

  useEffect(() => {
    if (paso !== 'revela') return;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const id = setTimeout(() => setPaso('pasaporte'), quieto ? 300 : 2600);
    return () => clearTimeout(id);
  }, [paso]);

  const paradas = elegidas.map((id) => PARADAS.find((p) => p.id === id));
  const total = con === 'solo' || con === 'hostel' ? 1 : con === 'pareja' ? 2 : con === 'familia' ? adultos + peques : personas;
  const compartida = con === 'solo' || con === 'hostel';
  const pp = precioPorPersona(total);
  const precioTexto = compartida ? t.compartida : pp ? t.porPersona(pp, total) : t.aConfirmar;
  const finalElegido = FINALES.find((f) => f.id === final);

  const nombre = useMemo(() => {
    const nm = NOMBRE[lang];
    const cuenta = {};
    paradas.forEach((p) => { cuenta[p.c] = (cuenta[p.c] || 0) + 1; });
    const tipo = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a])[0] || 'vistas';
    const quien = nm.quien[con || 'solo'];
    return lang === 'es' ? `${quien} ${nm.tipo[tipo]} ${nm.franja[franja]}` : `The ${nm.tipo[tipo]} ${quien} ${nm.franja[franja]}`;
  }, [paradas, con, franja, lang]);

  const codigo = useMemo(() => {
    let k = 0;
    `${elegidas.join('')}${final}${isoDia(fecha)}${franja}${con}`.split('').forEach((ch) => { k = (k * 31 + ch.charCodeAt(0)) % 9000; });
    return `TRUE-${codigoHostel ? `${codigoHostel}-` : ''}${1000 + k}`;
  }, [elegidas, final, fecha, franja, con, codigoHostel]);

  const textoWA = () => {
    const quien = con === 'amigos' ? t.quien.amigos(personas) : con === 'familia' ? t.quien.familia(adultos, peques) : t.quien[con || 'solo'];
    return t.wa({
      nombre, codigo, quien,
      cuando: `${fechaLarga(fecha, lang)}, ${t.franja[franja][0].toLowerCase()}`,
      paradas: paradas.map((p) => p[lang].n).join(' → '),
      final: finalElegido && finalElegido.id !== 'nada' ? finalElegido[lang][0] : '',
      hostel: con === 'hostel' ? (hostel || codigoHostel) : '',
      idioma: compartida ? t.idiomas[idioma] : '',
    });
  };

  const alternar = (id) => {
    const p = PARADAS.find((x) => x.id === id);
    toque();
    if (elegidas.includes(id)) { setElegidas(elegidas.filter((x) => x !== id)); setDice(''); return; }
    if (elegidas.length >= MAX_PARADAS) return;
    setElegidas([...elegidas, id].sort((a, b) => PARADAS.findIndex((x) => x.id === a) - PARADAS.findIndex((x) => x.id === b)));
    setDice(p[lang].s);
  };

  const descargarHistoria = async () => {
    const W = 1080, H = 1920;
    const cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    const ctx = cv.getContext('2d');
    await Promise.all([document.fonts.load('700 96px Erode'), document.fonts.load('400 40px Erode')]);
    const carga = (src) => new Promise((ok, mal) => { const im = new window.Image(); im.onload = () => ok(im); im.onerror = mal; im.src = src; });
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    try { const st = await carga(STICKER[con || 'solo']); const h = 400, w = h * st.width / st.height; ctx.drawImage(st, W - w - 50, 70, w, h); } catch { /* sin pegatina */ }
    ctx.fillStyle = '#baa373'; ctx.font = '400 40px Erode';
    ctx.fillText(t.historiaArriba, 80, 140);
    ctx.fillText(fechaLarga(fecha, lang), 80, 192);
    ctx.fillStyle = '#ffffff'; ctx.font = '700 100px Erode';
    let linea = '', y = 580;
    nombre.split(' ').forEach((w) => {
      const prueba = linea ? `${linea} ${w}` : w;
      if (ctx.measureText(prueba).width > W - 160) { ctx.fillText(linea, 80, y); y += 108; linea = w; } else linea = prueba;
    });
    ctx.fillText(linea, 80, y);
    const mapa = await carga(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(mapaSVG(paradas, { papel: true }))}`);
    const my = y + 70;
    const mh = Math.min((W - 120) * 520 / 720, H - my - 90 - paradas.length * 74 - 230);
    const mw = mh * 720 / 520, mx = (W - mw) / 2;
    ctx.save(); ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 28); ctx.clip(); ctx.drawImage(mapa, mx, my, mw, mh); ctx.restore();
    let ly = my + mh + 90;
    paradas.forEach((p, i) => {
      ctx.fillStyle = '#db662c'; ctx.beginPath(); ctx.arc(104, ly - 15, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#000'; ctx.font = '700 30px Erode'; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), 104, ly - 4);
      ctx.textAlign = 'left'; ctx.fillStyle = '#f1ece2'; ctx.font = '400 44px Erode'; ctx.fillText(p[lang].n, 150, ly);
      ly += 74;
    });
    ctx.fillStyle = '#db662c'; ctx.font = '700 52px Erode'; ctx.fillText(t.historiaAbajo, 80, H - 130);
    ctx.fillStyle = '#8f887b'; ctx.font = '400 36px Erode'; ctx.fillText(`@betrue.esp · ${codigo}`, 80, H - 70);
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
    setElegidas([]); setFinal(null); setFecha(hoy()); setFranja('tarde'); setHistoriaLista(false);
    if (!codigoHostel) setCon(null);
    ir(codigoHostel ? 'cuando' : 'con');
  };

  const puedeSeguir = {
    cuantos: true, hostel: !!(hostel.trim() || codigoHostel), idioma: true, cuando: true, paradas: elegidas.length > 0, final: !!final,
  }[paso];
  const botonTexto = flujo[flujo.indexOf(paso) + 1] === 'revela' ? t.sellar : t.siguiente;
  const conBoton = !['con', 'revela', 'pasaporte'].includes(paso);

  return (
    <div className="relative flex min-h-[100dvh] items-center justify-center bg-black lg:gap-16 lg:p-6">
      <Image src="/images/quiz/quiz-bg.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25 max-lg:hidden" />
      <div className="relative max-lg:hidden lg:max-w-[340px]">
        <Link href="/" className="font-titulo text-[16px] text-beige underline underline-offset-[6px]">betrue.es</Link>
        <h1 className="t-titulo mt-4 text-[64px] text-white">{t.ladoT}</h1>
        <p className="mt-4 text-[19px] leading-[1.5] text-hueso">{t.ladoP}</p>
      </div>

      {/* La app */}
      <div className="foco relative flex h-[100dvh] w-full flex-col overflow-hidden bg-[#0d0b09] text-white lg:h-[min(880px,calc(100dvh-48px))] lg:max-w-[420px] lg:rounded-[34px] lg:border lg:border-[#2a2620] lg:shadow-[0_40px_120px_rgba(0,0,0,.7)]">
        <h1 className="sr-only lg:hidden">{t.ladoT}</h1>
        {/* Cabecera: la cabra avanza por la ruta */}
        <header className="flex shrink-0 items-center gap-2 px-3 pb-1 pt-[max(8px,env(safe-area-inset-top))]">
          {paso === 'con' || paso === 'pasaporte' ? (
            <Link href="/" aria-label={t.cerrar} className="grid h-11 w-11 place-items-center rounded-full text-humo hover:text-white">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </Link>
          ) : (
            <button type="button" onClick={atras} disabled={paso === 'revela'} aria-label={t.atras} className="grid h-11 w-11 place-items-center rounded-full text-humo hover:text-white disabled:opacity-0">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
          )}
          <div className="relative h-10 flex-1" aria-hidden="true">
            <span className="absolute inset-x-0 top-[28px] h-[3px] raya-punteada opacity-35" />
            <span className="absolute left-0 top-[28px] h-[3px] rounded bg-naranja transition-[width] duration-500" style={{ width: `calc((100% - 32px) * ${progreso} + 16px)` }} />
            <span className="absolute top-0 h-[32px] w-[32px] transition-[left] duration-500 ease-out" style={{ left: `calc((100% - 32px) * ${progreso})` }}>
              <span key={paso} className="cabra-salta block h-full w-full">
                <Image src="/images/true-goat-160.png" alt="" width={64} height={64} className="h-full w-full -scale-x-100" />
              </span>
            </span>
          </div>
          <button type="button" onClick={() => setLang(lang === 'es' ? 'en' : 'es')} lang={lang === 'es' ? 'en' : 'es'} aria-label={lang === 'es' ? 'English' : 'Español'} className="h-11 min-w-11 rounded-full px-2 font-titulo text-[14px] text-humo hover:text-white">
            {lang === 'es' ? 'EN' : 'ES'}
          </button>
        </header>
        <p className="sr-only" aria-live="polite">{fin ? '' : t.paso(n, contables.length)}</p>

        {/* Pantalla */}
        <div ref={pantalla} className="relative flex-1 overflow-y-auto overscroll-contain">
          <div key={paso} className="pantalla-entra flex min-h-full flex-col px-4 pb-4">
            {t.cabra[paso] && <Bocadillo texto={t.cabra[paso]} />}

            {paso === 'con' && (
              <div className="mt-4 grid flex-1 grid-cols-2 grid-rows-[1fr_1fr_auto] gap-2.5">
                {['solo', 'pareja', 'amigos', 'familia'].map((k) => (
                  <button key={k} type="button" aria-pressed={con === k} onClick={() => elegirCon(k)} className={`tarjeta relative flex min-h-[170px] flex-col justify-end overflow-hidden rounded-[20px] border-2 bg-[#efe4cc] p-3 text-left ${con === k ? 'border-naranja' : 'border-transparent'}`}>
                    <Image src={STICKER[k]} alt="" fill sizes="200px" className="object-contain object-top px-2 pb-10 pt-2" />
                    <span className="relative font-titulo text-[18px] leading-tight text-[#1e1a14]">{t.con[k]}</span>
                    {con === k && <Check />}
                  </button>
                ))}
                <button type="button" aria-pressed={con === 'hostel'} onClick={() => elegirCon('hostel')} className={`tarjeta relative col-span-2 flex items-center gap-3 rounded-[20px] border-2 bg-beige p-3 text-left ${con === 'hostel' ? 'border-naranja' : 'border-transparent'}`}>
                  <span className="h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-2 border-black bg-black">
                    <Image src="/images/true-goat-160.png" alt="" width={104} height={104} className="h-full w-full object-cover" />
                  </span>
                  <span>
                    <span className="block font-titulo text-[18px] text-black">{t.con.hostel}</span>
                    <span className="block text-[14px] text-[#3a3128]">{t.conSub.hostel}</span>
                  </span>
                  {con === 'hostel' && <Check />}
                </button>
              </div>
            )}

            {paso === 'cuantos' && (
              <div className="mt-4 flex flex-1 flex-col justify-center">
                <div className="relative mx-auto h-[min(34vh,260px)] w-full">
                  <Image src={STICKER[con]} alt="" fill sizes="300px" className="cabra-baila object-contain" />
                </div>
                <div className="mt-4 rounded-[20px] bg-[#1a1714] px-4 py-2">
                  {con === 'amigos' ? (
                    <Contador etiqueta={t.personas} valor={personas} min={2} max={12} cambia={setPersonas} t={t} />
                  ) : (
                    <>
                      <Contador etiqueta={t.adultos} valor={adultos} min={1} max={10} cambia={setAdultos} t={t} />
                      <Contador etiqueta={t.peques} valor={peques} min={0} max={8} cambia={setPeques} t={t} />
                    </>
                  )}
                </div>
                <p className="mt-3 text-center text-[15px] text-beige">{pp ? t.porPersona(pp, total) : t.aConfirmar}</p>
              </div>
            )}

            {paso === 'hostel' && (
              <div className="mt-6 flex flex-1 flex-col">
                <label className="sr-only" htmlFor="hostel">{t.hostelPh}</label>
                <input id="hostel" value={hostel} onChange={(e) => setHostel(e.target.value.slice(0, 60))} placeholder={t.hostelPh} autoComplete="off" className="w-full rounded-[16px] border-2 border-[#2e2a24] bg-[#1a1714] px-4 py-4 text-[18px] text-white placeholder:text-ceniza focus:border-naranja focus:outline-none" />
                <div className="relative mx-auto mt-auto h-[min(30vh,240px)] w-full">
                  <Image src={STICKER.solo} alt="" fill sizes="240px" className="object-contain object-bottom" />
                </div>
              </div>
            )}

            {paso === 'idioma' && (
              <div className="mt-6 grid grid-cols-2 gap-2.5">
                {t.idiomas.map((l, i) => (
                  <button key={l} type="button" aria-pressed={idioma === i} onClick={() => { setIdioma(i); toque(); }} className={`tarjeta rounded-[18px] border-2 px-4 py-6 text-left font-titulo text-[20px] ${idioma === i ? 'border-naranja bg-naranja text-black' : 'border-[#2e2a24] bg-[#1a1714]'}`}>{l}</button>
                ))}
              </div>
            )}

            {paso === 'cuando' && (
              <div className="mt-5">
                <div className="-mx-4 flex snap-x gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
                  {Array.from({ length: 14 }, (_, i) => sumaDias(hoy(), i)).map((d, i) => {
                    const on = igual(d, fecha);
                    return (
                      <button key={isoDia(d)} type="button" aria-pressed={on} aria-label={fechaLarga(d, lang)} onClick={() => { setFecha(d); toque(); }} className={`tarjeta flex h-[84px] w-[64px] shrink-0 snap-start flex-col items-center justify-center rounded-[18px] border-2 ${on ? 'border-naranja bg-naranja text-black' : 'border-[#2e2a24] bg-[#1a1714]'}`}>
                        <span className={`text-[13px] ${on ? 'text-black' : 'text-humo'}`}>{i === 0 ? t.hoy : DIAS[lang][d.getDay()]}</span>
                        <span className="font-titulo text-[26px] leading-none">{d.getDate()}</span>
                      </button>
                    );
                  })}
                  <label className="tarjeta relative flex h-[84px] w-[92px] shrink-0 snap-start cursor-pointer flex-col items-center justify-center rounded-[18px] border-2 border-dashed border-[#3a352d] text-center text-[14px] text-humo">
                    {t.otraFecha}
                    <input type="date" min={isoDia(hoy())} value={isoDia(fecha)} onChange={(e) => { const [y, m, d] = e.target.value.split('-').map(Number); if (y) setFecha(new Date(y, m - 1, d)); }} className="absolute inset-0 opacity-0" aria-label={t.otraFecha} />
                  </label>
                </div>
                <p className="mt-2 font-titulo text-[16px] text-beige">{fechaLarga(fecha, lang)}</p>
                <div className="mt-4 grid gap-2.5">
                  {['manana', 'tarde'].map((f) => (
                    <button key={f} type="button" aria-pressed={franja === f} onClick={() => { setFranja(f); toque(); }} className={`tarjeta relative flex items-center gap-4 overflow-hidden rounded-[20px] border-2 p-4 text-left ${franja === f ? 'border-white' : 'border-transparent opacity-80'} ${f === 'tarde' ? 'bg-[linear-gradient(135deg,#6b3019,#db662c)]' : 'bg-[linear-gradient(135deg,#34433f,#9c8a5f)]'}`}>
                      <Sol tarde={f === 'tarde'} />
                      <span>
                        <span className="block font-titulo text-[21px] text-white">{t.franja[f][0]}</span>
                        <span className="block text-[15px] text-white/85">{t.franja[f][1]}</span>
                      </span>
                      {franja === f && <Check />}
                    </button>
                  ))}
                </div>
                <p className="mt-3 text-[14px] text-ceniza">{t.horaNota}</p>
              </div>
            )}

            {paso === 'paradas' && (
              <div className="mt-3 flex flex-1 flex-col">
                <div className="relative -mx-4 aspect-[720/430] overflow-hidden border-y border-[#2a2620] [&>svg]:h-full [&>svg]:w-full" aria-hidden="true" dangerouslySetInnerHTML={{ __html: mapaSVG(paradas, { papel: false }) }} />
                <div className="mt-2 flex items-center justify-between text-[14px]">
                  <span className="font-titulo text-beige">{t.elegidas(elegidas.length)}</span>
                  <span className="text-ceniza">{t.duracion}</span>
                </div>
                <p className="min-h-[22px] text-[14px] italic leading-snug text-humo" aria-live="polite">{dice}</p>
                <div className="-mx-4 mt-1 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none]">
                  {RUTAS_LISTAS.map((r) => {
                    const on = r.s.join() === elegidas.join();
                    return <button key={r.id} type="button" aria-pressed={on} onClick={() => { setElegidas([...r.s]); setDice(''); toque(); }} className={`h-11 shrink-0 rounded-full border-2 px-4 font-titulo text-[15px] ${on ? 'border-naranja bg-naranja text-black' : 'border-[#2e2a24] text-white'}`}>{r[lang]}</button>;
                  })}
                </div>
                <ul className="mt-3 grid grid-cols-2 gap-2">
                  {PARADAS.map((p) => {
                    const i = elegidas.indexOf(p.id);
                    const on = i >= 0;
                    const lleno = !on && elegidas.length >= MAX_PARADAS;
                    return (
                      <li key={p.id}>
                        <button type="button" aria-pressed={on} disabled={lleno} onClick={() => alternar(p.id)} className={`tarjeta relative block w-full overflow-hidden rounded-[16px] border-2 text-left disabled:opacity-35 ${on ? 'border-naranja' : 'border-[#2e2a24]'}`}>
                          <span className="block aspect-[16/8] [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: arte(p.id) }} />
                          <span className="block min-h-[44px] bg-[#1a1714] px-2.5 py-2 font-titulo text-[14px] leading-tight text-white">{p[lang].n}</span>
                          <span className={`absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full font-titulo text-[14px] ${on ? 'bg-naranja text-black' : 'bg-black/60 text-white'}`}>{on ? i + 1 : '+'}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {paso === 'final' && (
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                {FINALES.filter((f) => !(con === 'familia' && f.adultos)).map((f) => (
                  <button key={f.id} type="button" aria-pressed={final === f.id} onClick={() => { setFinal(f.id); toque(); }} className={`tarjeta relative flex min-h-[124px] flex-col justify-between rounded-[20px] border-2 p-3.5 text-left ${final === f.id ? 'border-naranja bg-naranja/15' : 'border-[#2e2a24] bg-[#1a1714]'}`}>
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="#db662c" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONO[f.id]}</svg>
                    <span>
                      <span className="block font-titulo text-[17px] leading-tight text-white">{f[lang][0]}</span>
                      <span className="mt-0.5 block text-[13px] leading-snug text-humo">{f[lang][1]}</span>
                    </span>
                    {final === f.id && <Check />}
                  </button>
                ))}
              </div>
            )}

            {paso === 'revela' && (
              <div className="flex flex-1 flex-col items-center justify-center gap-3 text-center">
                <div className="cabra-baila relative h-[260px] w-[240px]">
                  <Image src={STICKER[con || 'solo']} alt="" fill sizes="240px" className="object-contain" />
                </div>
                <p className="t-titulo text-[34px] text-white">{t.momento}</p>
                {t.revela.map((r, i) => <p key={r} className="entra text-[17px] text-humo" style={{ animationDelay: `${0.3 + i * 0.6}s` }}>{r}</p>)}
                <button type="button" onClick={() => setPaso('pasaporte')} className="mt-2 h-11 font-titulo text-[15px] text-white underline underline-offset-[6px]">{t.saltar}</button>
              </div>
            )}

            {paso === 'pasaporte' && (
              <div className="pt-2">
                <Pasaporte t={t} lang={lang} nombre={nombre} codigo={codigo} paradas={paradas} final={finalElegido} fecha={fecha} franja={franja} precioTexto={precioTexto} sticker={STICKER[con || 'solo']} />
                <p className="mt-4 text-center text-[14px] text-ceniza">{t.nota}</p>
                <button type="button" onClick={reiniciar} className="mx-auto mt-1 block h-11 font-titulo text-[15px] text-white underline underline-offset-[6px]">{t.otraRuta}</button>
              </div>
            )}
          </div>
        </div>

        {/* Barra de abajo: siempre al alcance del pulgar */}
        {(conBoton || paso === 'pasaporte') && (
          <footer className="shrink-0 border-t border-[#211e19] bg-[#0d0b09] px-4 pb-[max(14px,env(safe-area-inset-bottom))] pt-3">
            {paso === 'pasaporte' ? (
              <div className="flex gap-2">
                <a href={whatsappLink(textoWA())} target="_blank" rel="noreferrer" className="boton h-14 flex-1 justify-center bg-naranja text-[18px] text-black">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.1.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3z" /></svg>
                  {t.reservar}
                </a>
                <button type="button" onClick={descargarHistoria} className="boton h-14 shrink-0 justify-center border-2 border-[#3a352d] px-4 text-[16px] text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{historiaLista ? <path d="M5 12l5 5 9-10" /> : <><rect x="6" y="2.5" width="12" height="19" rx="3" /><path d="M12 8v6M9.5 11.5L12 14l2.5-2.5" /></>}</svg>
                  {t.historia}
                </button>
              </div>
            ) : (
              <button type="button" disabled={!puedeSeguir} onClick={() => { toque(); siguiente(); }} className="boton h-14 w-full justify-center bg-naranja text-[18px] text-black disabled:bg-[#2e2a24] disabled:text-ceniza">
                {botonTexto}
              </button>
            )}
          </footer>
        )}
      </div>
    </div>
  );
}

function Bocadillo({ texto }) {
  return (
    <div className="mt-2 flex items-end gap-2.5">
      <span className="cabra-asoma h-[46px] w-[46px] shrink-0 overflow-hidden rounded-full border-2 border-beige bg-black">
        <Image src="/images/true-goat-160.png" alt="" width={92} height={92} className="h-full w-full object-cover" />
      </span>
      <p className="bocadillo rounded-[20px] rounded-bl-[4px] bg-[#efe4cc] px-4 py-3 font-titulo text-[18px] leading-snug text-[#1e1a14]">{texto}</p>
    </div>
  );
}

function Check() {
  return (
    <span className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full bg-naranja text-black" aria-hidden="true">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12l5 5 9-10" /></svg>
    </span>
  );
}

function Sol({ tarde }) {
  return (
    <svg width="54" height="54" viewBox="0 0 54 54" aria-hidden="true" className="shrink-0">
      <circle cx="27" cy={tarde ? 36 : 24} r="12" fill="#fff6e0" />
      {!tarde && [0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <line key={a} x1={27 + 15 * Math.cos(a * Math.PI / 180)} y1={24 + 15 * Math.sin(a * Math.PI / 180)} x2={27 + 20 * Math.cos(a * Math.PI / 180)} y2={24 + 20 * Math.sin(a * Math.PI / 180)} stroke="#fff6e0" strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <rect x="0" y="40" width="54" height="14" fill={tarde ? '#a9461f' : '#5d6a5b'} />
      <path d="M4 40h46" stroke="#fff6e0" strokeWidth="2.5" strokeLinecap="round" />
      {tarde && <path d="M12 46h30M18 51h18" stroke="#fff6e0" strokeWidth="2" strokeLinecap="round" opacity=".7" />}
    </svg>
  );
}

function Contador({ etiqueta, valor, min, max, cambia, t }) {
  return (
    <div className="flex items-center gap-3 py-2">
      <span className="flex-1 font-titulo text-[19px] text-white">{etiqueta}</span>
      <button type="button" disabled={valor <= min} onClick={() => { cambia(Math.max(min, valor - 1)); toque(); }} aria-label={`${t.menos} ${etiqueta.toLowerCase()}`} className="grid h-12 w-12 place-items-center rounded-full border-2 border-[#3a352d] text-[24px] text-white disabled:opacity-30">−</button>
      <output className="min-w-[2ch] text-center font-titulo text-[28px] text-white">{valor}</output>
      <button type="button" disabled={valor >= max} onClick={() => { cambia(Math.min(max, valor + 1)); toque(); }} aria-label={`${t.mas} ${etiqueta.toLowerCase()}`} className="grid h-12 w-12 place-items-center rounded-full bg-naranja text-[24px] text-black disabled:opacity-30">+</button>
    </div>
  );
}

function Pasaporte({ t, lang, nombre, codigo, paradas, final, fecha, franja, precioTexto, sticker }) {
  return (
    <article className="pasaporte-entra relative overflow-hidden rounded-[22px] bg-[#efe4cc] p-4 text-[#1e1a14]">
      <div className="sello absolute right-3 top-3 z-10 grid h-[76px] w-[76px] place-items-center rounded-full border-[3px] border-naranja bg-[#efe4cc]/70 text-center font-titulo text-[12px] leading-[1.1] text-naranja">
        TRUE<br />Granada<br />{fecha.getDate()}/{fecha.getMonth() + 1}
      </div>
      <div className="flex items-end gap-2">
        <div className="relative h-[100px] w-[74px] shrink-0">
          <Image src={sticker} alt="" fill sizes="74px" className="object-contain object-bottom" />
        </div>
        <div className="pb-1 pr-[72px]">
          <p className="text-[12px] text-[#6d5a3d]">{t.pasaporte}</p>
          <h2 className="t-titulo text-[25px] leading-[1.02] text-[#1e1a14]">{nombre}</h2>
        </div>
      </div>
      <div className="mt-3 overflow-hidden rounded-[14px] border border-[#cdbd9b] [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: mapaSVG(paradas, { papel: true, dibuja: true }) }} />
      <dl className="mt-3 grid grid-cols-2 gap-1.5 text-[13px]">
        <div className="col-span-2 rounded-[10px] bg-[#e3d5b8] px-3 py-2"><dt className="text-[#6d5a3d]">{t.cuandoC}</dt><dd className="font-titulo text-[15px]">{fechaLarga(fecha, lang)}, {t.franja[franja][0].toLowerCase()}</dd></div>
        <div className="rounded-[10px] bg-[#e3d5b8] px-3 py-2"><dt className="text-[#6d5a3d]">{t.duracionC}</dt><dd className="font-titulo text-[15px]">2 h 30</dd></div>
        <div className="rounded-[10px] bg-[#e3d5b8] px-3 py-2"><dt className="text-[#6d5a3d]">{t.precioC}</dt><dd className="font-titulo text-[14px] leading-tight">{precioTexto}</dd></div>
      </dl>
      <ol className="mt-3 space-y-2.5">
        {paradas.map((p, i) => (
          <li key={p.id} className="flex gap-2.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-naranja font-titulo text-[13px] text-black">{i + 1}</span>
            <span><strong className="font-titulo text-[16px]">{p[lang].n}</strong><span className="block text-[14px] leading-snug text-[#5b4a33]">{p[lang].s}</span></span>
          </li>
        ))}
        {final && final.id !== 'nada' && (
          <li className="flex gap-2.5">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#1e1a14] text-[12px] text-[#efe4cc]">★</span>
            <span><strong className="font-titulo text-[16px]">{final[lang][0]}</strong><span className="block text-[14px] text-[#5b4a33]">{final[lang][1]}</span></span>
          </li>
        )}
      </ol>
      <p className="mt-4 flex justify-between gap-2 border-t border-dashed border-[#b9a57e] pt-2.5 text-[12px] text-[#4a3a28]">
        <span>{t.esquema}</span>
        <b className="font-mono text-[#1e1a14]">{codigo}</b>
      </p>
    </article>
  );
}
