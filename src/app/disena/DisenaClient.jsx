'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useLanguage } from '@/i18n/LanguageContext';
import { whatsappLink } from '@/lib/whatsapp';
import { PARADAS, RUTAS_LISTAS, FINALES, CON, SALIDA, precioPorPersona } from '@/data/disena';

const MAX_PARADAS = 4;

const T = {
  es: {
    titulo: 'Diseña tu Granada',
    intro: 'Un minuto. Al final tienes tu ruta dibujada en un pasaporte y nos la mandas por WhatsApp con todo escrito.',
    pasos: { con: 'Con quién', cuando: 'Cuándo', paradas: 'Paradas', final: 'Final', gente: 'Grupo', pasaporte: 'Pasaporte' },
    cabra: {
      con: '¿Con quién vienes?',
      cuando: '¿Qué día te viene bien?',
      paradas: 'Arma tu ruta: toca una lista o elige hasta 4 paradas.',
      final: '¿Y cómo acabamos? Esto es lo que la gente recuerda.',
      gente: 'Dos cosas rápidas para presentarte al grupo.',
    },
    con: {
      solo: ['Voy solo/a', 'Y con ganas de conocer gente'],
      pareja: ['En pareja', 'Una ruta para los dos'],
      amigos: ['Con amigos', 'Reservad juntos'],
      familia: ['En familia', 'Con peques o mayores'],
      hostel: ['Estoy en un hostel', 'Únete a gente de otros hostels'],
    },
    ventaja: {
      solo: 'Sales con un grupo pequeño de viajeros que también van por libre.',
      pareja: 'Solo vosotros dos con el guía, a vuestro ritmo.',
      amigos: 'Cuantos más seáis, menos paga cada uno.',
      familia: 'Te confirmamos por WhatsApp las bicis para peques.',
      hostel: 'Plaza Larga es el salón del hostel sin paredes: allí conoces al resto.',
    },
    personas: 'Personas', adultos: 'Adultos', peques: 'Peques', menos: 'Menos', mas: 'Más',
    tuHostel: '¿En qué hostel estás?', tuHostelPh: 'Nombre del hostel',
    hoy: 'Hoy', manana: 'Mañana', otraFecha: 'Otra fecha',
    franja: { manana: ['Por la mañana', 'Hora a confirmar'], tarde: ['Al atardecer', 'Hora a confirmar'] },
    listas: 'Rutas listas', anadir: 'Añadir', quitar: 'Quitar', salida: 'Plaza Larga', salidaS: 'Recoges tu e-bike',
    llena: 'Ruta completa', otra: 'Añade otra parada', duracion: '2 h 30 en e-bike, con paradas',
    idioma: '¿En qué idioma quieres la ruta?', idiomas: ['Español', 'English', 'Français', 'Otro'],
    siguiente: 'Siguiente', atras: 'Atrás', sellar: 'Sellar mi pasaporte', saltar: 'Saltar',
    revela: ['Juntando tus paradas', 'Buscando tu nombre de cabra', 'Dibujando el mapa'],
    momento: 'Un momento…',
    pasaporte: 'Pasaporte TRUE · ruta en e-bike', duracionC: 'Duración', precioC: 'Precio', cuandoC: 'Cuándo',
    listoT: 'Tu pasaporte está sellado.',
    listoP: 'Mándanoslo por WhatsApp con el mensaje ya escrito y te confirmamos plaza. Si quieres, descarga la historia y compártela.',
    reservar: 'Reservar por WhatsApp', historia: 'Descargar historia de Instagram', otraRuta: 'Diseñar otra ruta',
    nota: 'Aún no cobramos online: te confirmamos plaza y precio por WhatsApp.',
    compartida: '45–55 € por persona, según cuántos seáis al final',
    porPersona: (p, n) => `${p} € por persona · ${p * n} € en total`,
    aConfirmar: 'Te lo confirmamos por WhatsApp según el grupo',
    esquema: 'Esquema de la ruta, no a escala',
    wa: (d) => `Hola TRUE 🐐 Soy «${d.nombre}». Código ${d.codigo}.\n${d.cuando} · ${d.quien}\nRuta en e-bike: Plaza Larga → ${d.paradas}${d.final ? `\nPara acabar: ${d.final}` : ''}${d.hostel ? `\nHostel: ${d.hostel}` : ''}${d.idioma ? `\nIdioma: ${d.idioma}` : ''}\n¿Tenéis plaza?`,
    quien: { solo: '1 persona (solo/a)', pareja: '2 personas (pareja)', amigos: (n) => `${n} amigos`, familia: (a, k) => `${a} adultos y ${k} peques`, hostel: '1 persona (desde un hostel)' },
    historiaArriba: 'Mi Granada en e-bike', historiaAbajo: 'Diseña la tuya en betrue.es',
  },
  en: {
    titulo: 'Design your Granada',
    intro: 'One minute. You end up with your route drawn on a passport and send it to us on WhatsApp, all written out.',
    pasos: { con: 'Who', cuando: 'When', paradas: 'Stops', final: 'Ending', gente: 'Group', pasaporte: 'Passport' },
    cabra: {
      con: 'Who are you coming with?',
      cuando: 'Which day suits you?',
      paradas: 'Build your route: tap a ready-made one or pick up to 4 stops.',
      final: 'And how do we finish? That’s what people remember.',
      gente: 'Two quick things so we can introduce you to the group.',
    },
    con: {
      solo: ['I’m solo', 'And keen to meet people'],
      pareja: ['As a couple', 'A route for the two of you'],
      amigos: ['With friends', 'Book together'],
      familia: ['With family', 'With kids or grandparents'],
      hostel: ['I’m at a hostel', 'Join people from other hostels'],
    },
    ventaja: {
      solo: 'You ride with a small group of travellers who are also on their own.',
      pareja: 'Just the two of you and the guide, at your own pace.',
      amigos: 'The more of you, the less each one pays.',
      familia: 'We confirm kids’ bikes with you on WhatsApp.',
      hostel: 'Plaza Larga is the common room of the hostel without walls: that’s where you meet everyone.',
    },
    personas: 'People', adultos: 'Adults', peques: 'Kids', menos: 'Fewer', mas: 'More',
    tuHostel: 'Which hostel are you at?', tuHostelPh: 'Hostel name',
    hoy: 'Today', manana: 'Tomorrow', otraFecha: 'Another date',
    franja: { manana: ['In the morning', 'Time to be confirmed'], tarde: ['At sunset', 'Time to be confirmed'] },
    listas: 'Ready-made routes', anadir: 'Add', quitar: 'Remove', salida: 'Plaza Larga', salidaS: 'Pick up your e-bike',
    llena: 'Route complete', otra: 'Add another stop', duracion: '2 h 30 by e-bike, with stops',
    idioma: 'Which language would you like?', idiomas: ['Español', 'English', 'Français', 'Other'],
    siguiente: 'Next', atras: 'Back', sellar: 'Stamp my passport', saltar: 'Skip',
    revela: ['Putting your stops together', 'Finding your goat name', 'Drawing the map'],
    momento: 'One moment…',
    pasaporte: 'TRUE passport · e-bike route', duracionC: 'Duration', precioC: 'Price', cuandoC: 'When',
    listoT: 'Your passport is stamped.',
    listoP: 'Send it to us on WhatsApp with the message already written and we’ll confirm your place. You can also download the story and share it.',
    reservar: 'Book on WhatsApp', historia: 'Download Instagram story', otraRuta: 'Design another route',
    nota: 'We don’t take payments online yet: we confirm your place and price on WhatsApp.',
    compartida: '€45–55 per person, depending on the final group size',
    porPersona: (p, n) => `€${p} per person · €${p * n} in total`,
    aConfirmar: 'We confirm it on WhatsApp depending on the group',
    esquema: 'Route sketch, not to scale',
    wa: (d) => `Hi TRUE 🐐 I'm "${d.nombre}". Code ${d.codigo}.\n${d.cuando} · ${d.quien}\nE-bike route: Plaza Larga → ${d.paradas}${d.final ? `\nTo finish: ${d.final}` : ''}${d.hostel ? `\nHostel: ${d.hostel}` : ''}${d.idioma ? `\nLanguage: ${d.idioma}` : ''}\nDo you have space?`,
    quien: { solo: '1 person (solo)', pareja: '2 people (couple)', amigos: (n) => `${n} friends`, familia: (a, k) => `${a} adults and ${k} kids`, hostel: '1 person (from a hostel)' },
    historiaArriba: 'My Granada by e-bike', historiaAbajo: 'Design yours at betrue.es',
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

const hoy = () => { const n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); };
const sumaDias = (d, k) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + k);
const igual = (a, b) => a.toDateString() === b.toDateString();
const isoDia = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

function etiquetaDia(d, lang, t) {
  const h = hoy();
  if (igual(d, h)) return t.hoy;
  if (igual(d, sumaDias(h, 1))) return t.manana;
  const dia = DIAS[lang][d.getDay()];
  return `${dia.charAt(0).toUpperCase() + dia.slice(1)} ${d.getDate()}`;
}
function fechaLarga(d, lang) {
  return lang === 'es'
    ? `${DIAS.es[d.getDay()]} ${d.getDate()} de ${MESES.es[d.getMonth()]}`
    : `${DIAS.en[d.getDay()]} ${d.getDate()} ${MESES.en[d.getMonth()]}`;
}

// Curva suave que pasa por todos los puntos.
function trazo(p) {
  if (p.length < 2) return '';
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C${(b.x + (c.x - a.x) / 6).toFixed(1)} ${(b.y + (c.y - a.y) / 6).toFixed(1)} ${(c.x - (e.x - b.x) / 6).toFixed(1)} ${(c.y - (e.y - b.y) / 6).toFixed(1)} ${c.x} ${c.y}`;
  }
  return d;
}

// Mapa esquemático (texto SVG). `papel`: versión crema del pasaporte.
function mapaSVG(paradas, { papel = true, dibuja = false } = {}) {
  const tierra = papel ? '#e7d9bb' : '#1c1a15', cerro = papel ? '#dccaa5' : '#26231c', agua = papel ? '#b9c9c4' : '#2c3b3a';
  const rotulo = papel ? '#8a7550' : '#8f8166', tinta = papel ? '#1e1a14' : '#f1ece2';
  let g = `<svg viewBox="0 0 720 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plaza Larga"><rect width="720" height="520" fill="${tierra}"/>`
    + `<path d="M60 230Q140 60 330 70Q420 80 430 150Q400 230 300 250Q170 280 60 230Z" fill="${cerro}"/>`
    + `<path d="M420 120Q520 40 690 70L700 230Q600 240 520 220Q440 200 420 120Z" fill="${cerro}"/>`
    + `<path d="M250 320Q340 280 470 300Q560 280 700 270L700 400Q560 420 430 410Q300 400 250 320Z" fill="${cerro}"/>`
    + `<path d="M700 236Q600 250 520 238Q440 228 390 262Q330 300 250 300Q150 300 20 330" fill="none" stroke="${agua}" stroke-width="9" stroke-linecap="round"/>`
    + `<g fill="${papel ? '#b49b70' : '#4a4234'}"><rect x="336" y="322" width="70" height="18" rx="2"/><rect x="340" y="306" width="12" height="16"/><rect x="364" y="300" width="14" height="22"/><rect x="390" y="308" width="12" height="14"/></g>`
    + `<g font-family="Erode, Georgia, serif" font-size="20" font-style="italic" fill="${rotulo}"><text x="70" y="100">Albaicín</text><text x="640" y="190" text-anchor="middle">Sacromonte</text><text x="371" y="370" text-anchor="middle">Alhambra</text><text x="610" y="400" text-anchor="middle">Cerro del Sol</text><text x="30" y="410">Realejo</text></g>`;
  if (paradas.length) {
    g += `<path d="${trazo([SALIDA, ...paradas])}" pathLength="1" class="${dibuja ? 'ruta-dibuja' : ''}" fill="none" stroke="#db662c" stroke-width="6" stroke-linecap="round"/>`;
  }
  g += `<rect x="${SALIDA.x - 13}" y="${SALIDA.y - 13}" width="26" height="26" rx="5" fill="#baa373" stroke="${tinta}" stroke-width="2"/>`
    + `<text x="${SALIDA.x - 22}" y="${SALIDA.y + 7}" text-anchor="end" font-family="Erode, Georgia, serif" font-size="21" font-weight="700" fill="${tinta}" paint-order="stroke" stroke="${tierra}" stroke-width="5">Plaza Larga</text>`;
  paradas.forEach((s, i) => {
    g += `<circle cx="${s.x}" cy="${s.y}" r="18" fill="#db662c" stroke="${tinta}" stroke-width="2"/><text x="${s.x}" y="${s.y + 6}" text-anchor="middle" font-family="Erode, Georgia, serif" font-size="18" font-weight="700" fill="#000">${i + 1}</text>`;
  });
  return g + '</svg>';
}

export default function DisenaClient() {
  const { lang } = useLanguage();
  const t = T[lang];
  const [paso, setPaso] = useState('con');
  const [con, setCon] = useState(null);
  const [personas, setPersonas] = useState(4);
  const [adultos, setAdultos] = useState(2);
  const [peques, setPeques] = useState(1);
  const [hostel, setHostel] = useState('');
  const [codigoHostel, setCodigoHostel] = useState('');
  const [fecha, setFecha] = useState(hoy);
  const [verCalendario, setVerCalendario] = useState(false);
  const [franja, setFranja] = useState('tarde');
  const [elegidas, setElegidas] = useState([]);
  const [final, setFinal] = useState(null);
  const [idioma, setIdioma] = useState(lang === 'en' ? 1 : 0);
  const [dice, setDice] = useState('');
  const arriba = useRef(null);

  // ?con=solo|pareja|… viene de la portada; ?hostel=ORI viene del QR de un hostel.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = q.get('con');
    const h = (q.get('hostel') || '').replace(/[^a-z]/gi, '').slice(0, 4).toUpperCase();
    if (h) { setCodigoHostel(h); setCon('hostel'); setPaso('cuando'); }
    else if (CON.includes(c)) { setCon(c); setPaso('cuando'); }
  }, []);

  const flujo = useMemo(
    () => ['con', 'cuando', 'paradas', 'final', ...(con === 'solo' || con === 'hostel' ? ['gente'] : []), 'revela', 'pasaporte'],
    [con],
  );
  const visibles = flujo.filter((p) => p !== 'revela');
  const ir = (p) => {
    setPaso(p);
    setDice('');
    requestAnimationFrame(() => arriba.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  };
  const siguiente = () => ir(flujo[flujo.indexOf(paso) + 1]);
  const atras = () => ir(flujo[Math.max(0, flujo.indexOf(paso) - 1)]);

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
    const n = NOMBRE[lang];
    const cuenta = {};
    paradas.forEach((p) => { cuenta[p.c] = (cuenta[p.c] || 0) + 1; });
    const tipo = Object.keys(cuenta).sort((a, b) => cuenta[b] - cuenta[a])[0] || 'vistas';
    const quien = n.quien[con || 'solo'];
    return lang === 'es' ? `${quien} ${n.tipo[tipo]} ${n.franja[franja]}` : `The ${n.tipo[tipo]} ${quien} ${n.franja[franja]}`;
  }, [paradas, con, franja, lang]);

  const codigo = useMemo(() => {
    let n = 0;
    `${elegidas.join('')}${final}${isoDia(fecha)}${franja}${con}`.split('').forEach((ch) => { n = (n * 31 + ch.charCodeAt(0)) % 9000; });
    return `TRUE-${codigoHostel ? `${codigoHostel}-` : ''}${1000 + n}`;
  }, [elegidas, final, fecha, franja, con, codigoHostel]);

  const textoWA = () => {
    const quien = con === 'amigos' ? t.quien.amigos(personas) : con === 'familia' ? t.quien.familia(adultos, peques) : t.quien[con];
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
    const cabra = await carga('/images/true-goat.png');
    ctx.drawImage(cabra, 80, 110, 150, 150);
    ctx.fillStyle = '#baa373'; ctx.font = '400 40px Erode';
    ctx.fillText(t.historiaArriba, 260, 175);
    ctx.fillText(fechaLarga(fecha, lang), 260, 228);
    ctx.fillStyle = '#ffffff'; ctx.font = '700 104px Erode';
    const palabras = nombre.split(' ');
    let linea = '', y = 420;
    palabras.forEach((w) => {
      const prueba = linea ? `${linea} ${w}` : w;
      if (ctx.measureText(prueba).width > W - 160) { ctx.fillText(linea, 80, y); y += 112; linea = w; } else linea = prueba;
    });
    ctx.fillText(linea, 80, y);
    const svg = mapaSVG(paradas, { papel: true });
    const mapa = await carga(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
    const my = y + 70;
    // El mapa se encoge si el nombre ocupa muchas líneas, para que quepa todo.
    const sitio = H - my - 90 - paradas.length * 74 - 230;
    const mh = Math.min((W - 120) * 520 / 720, sitio);
    const mw = mh * 720 / 520, mx = (W - mw) / 2;
    ctx.save();
    ctx.beginPath(); ctx.roundRect(mx, my, mw, mh, 28); ctx.clip();
    ctx.drawImage(mapa, mx, my, mw, mh);
    ctx.restore();
    let ly = my + mh + 90;
    ctx.font = '400 44px Erode';
    paradas.forEach((p, i) => {
      ctx.fillStyle = '#db662c'; ctx.beginPath(); ctx.arc(104, ly - 15, 26, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#000'; ctx.font = '700 30px Erode'; ctx.textAlign = 'center'; ctx.fillText(String(i + 1), 104, ly - 4);
      ctx.textAlign = 'left'; ctx.fillStyle = '#f1ece2'; ctx.font = '400 44px Erode'; ctx.fillText(p[lang].n, 150, ly);
      ly += 74;
    });
    ctx.fillStyle = '#db662c'; ctx.font = '700 52px Erode';
    ctx.fillText(t.historiaAbajo, 80, H - 130);
    ctx.fillStyle = '#8f887b'; ctx.font = '400 36px Erode';
    ctx.fillText(`@betrue.esp · ${codigo}`, 80, H - 70);
    const blob = await new Promise((ok) => cv.toBlob(ok, 'image/png'));
    const archivo = new File([blob], 'mi-granada-true.png', { type: 'image/png' });
    if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [archivo] })) {
      try { await navigator.share({ files: [archivo] }); return; } catch { /* sigue con la descarga */ }
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'mi-granada-true.png'; a.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const reiniciar = () => {
    setElegidas([]); setFinal(null); setFecha(hoy()); setFranja('tarde');
    if (!codigoHostel) setCon(null);
    ir(codigoHostel ? 'cuando' : 'con');
  };

  const M = 'px-[clamp(20px,4.4vw,64px)]';
  const indice = visibles.indexOf(paso === 'revela' ? 'pasaporte' : paso);
  const puedeSeguir = { con: !!con && (con !== 'hostel' || hostel.trim() || codigoHostel), cuando: true, paradas: elegidas.length > 0, final: !!final, gente: true }[paso];
  const ultimoAntesDeSellar = flujo[flujo.indexOf(paso) + 1] === 'revela';

  return (
    <div className="pagina-negra">
      <Nav />
      <main className="pt-[72px]">
        <section ref={arriba} className={`${M} scroll-mt-[72px] pb-6 pt-[clamp(36px,5vw,72px)]`}>
          <h1 className="t-titulo text-[clamp(40px,5.6vw,88px)] text-white">{t.titulo}</h1>
          <p className="mt-4 max-w-[34em] text-[clamp(18px,1.5vw,21px)] leading-[1.5] text-hueso">{t.intro}</p>
          <Senda pasos={visibles} indice={indice} t={t} />
        </section>

        <section className={`${M} grid gap-[clamp(28px,5vw,80px)] pb-[clamp(72px,9vw,130px)] lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-start`}>
          <div className="min-h-[420px]">
            {paso !== 'revela' && paso !== 'pasaporte' && <Cabra texto={t.cabra[paso]} />}

            {paso === 'con' && (
              <div className="mt-6">
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {CON.map((k) => (
                    <Opcion key={k} activa={con === k} onClick={() => setCon(k)} titulo={t.con[k][0]} sub={t.con[k][1]} destacada={k === 'hostel'} />
                  ))}
                </div>
                {con && (
                  <div className="mt-4 rounded-md border border-raya bg-carbon p-4">
                    <p className="text-[17px] text-hueso">{t.ventaja[con]}</p>
                    {con === 'amigos' && <Contador etiqueta={t.personas} valor={personas} min={2} max={12} cambia={setPersonas} t={t} />}
                    {con === 'familia' && (
                      <>
                        <Contador etiqueta={t.adultos} valor={adultos} min={1} max={10} cambia={setAdultos} t={t} />
                        <Contador etiqueta={t.peques} valor={peques} min={0} max={8} cambia={setPeques} t={t} />
                      </>
                    )}
                    {con === 'hostel' && !codigoHostel && (
                      <label className="mt-3 block">
                        <span className="text-[15px] text-humo">{t.tuHostel}</span>
                        <input value={hostel} onChange={(e) => setHostel(e.target.value.slice(0, 60))} placeholder={t.tuHostelPh} className="mt-1.5 w-full rounded-md border border-raya bg-black px-3 py-3 text-[17px] text-white placeholder:text-ceniza" />
                      </label>
                    )}
                  </div>
                )}
              </div>
            )}

            {paso === 'cuando' && (
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 7 }, (_, i) => sumaDias(hoy(), i)).map((d) => (
                    <Ficha key={isoDia(d)} activa={igual(d, fecha) && !verCalendario} onClick={() => { setFecha(d); setVerCalendario(false); }}>
                      {etiquetaDia(d, lang, t)}
                    </Ficha>
                  ))}
                  <Ficha activa={verCalendario} onClick={() => setVerCalendario(true)}>{t.otraFecha}</Ficha>
                </div>
                {verCalendario && (
                  <input type="date" min={isoDia(hoy())} value={isoDia(fecha)} onChange={(e) => { const [y, m, d] = e.target.value.split('-').map(Number); if (y) setFecha(new Date(y, m - 1, d)); }} className="mt-3 rounded-md border border-raya bg-black px-3 py-3 text-[17px] text-white [color-scheme:dark]" aria-label={t.otraFecha} />
                )}
                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {['manana', 'tarde'].map((f) => (
                    <Opcion key={f} activa={franja === f} onClick={() => setFranja(f)} titulo={t.franja[f][0]} sub={t.franja[f][1]} />
                  ))}
                </div>
                <p className="mt-4 text-[16px] text-ceniza">{fechaLarga(fecha, lang)}</p>
              </div>
            )}

            {paso === 'paradas' && (
              <div className="mt-6">
                <p className="font-titulo text-[16px] text-beige">{t.listas}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {RUTAS_LISTAS.map((r) => (
                    <Ficha key={r.id} activa={r.s.join() === elegidas.join()} onClick={() => { setElegidas([...r.s]); setDice(''); }}>{r[lang]}</Ficha>
                  ))}
                </div>
                <Linea paradas={paradas} t={t} lang={lang} quitar={alternar} />
                <p className="min-h-[26px] text-[16px] italic text-beige" aria-live="polite">{dice}</p>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  {PARADAS.filter((p) => !elegidas.includes(p.id)).map((p) => (
                    <button key={p.id} type="button" disabled={elegidas.length >= MAX_PARADAS} onClick={() => alternar(p.id)} className="flex items-center justify-between gap-3 rounded-md border border-raya bg-carbon px-4 py-3 text-left transition-colors hover:border-naranja disabled:cursor-not-allowed disabled:opacity-40">
                      <span className="font-titulo text-[17px] text-white">{p[lang].n}</span>
                      <span aria-hidden="true" className="text-[22px] leading-none text-naranja">+</span>
                      <span className="sr-only">{t.anadir}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {paso === 'final' && (
              <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {FINALES.filter((f) => !(con === 'familia' && f.adultos)).map((f) => (
                  <Opcion key={f.id} activa={final === f.id} onClick={() => setFinal(f.id)} titulo={f[lang][0]} sub={f[lang][1]} />
                ))}
              </div>
            )}

            {paso === 'gente' && (
              <div className="mt-6">
                <p className="font-titulo text-[16px] text-beige">{t.idioma}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {t.idiomas.map((l, i) => <Ficha key={l} activa={idioma === i} onClick={() => setIdioma(i)}>{l}</Ficha>)}
                </div>
              </div>
            )}

            {paso === 'revela' && (
              <div className="flex min-h-[420px] flex-col items-center justify-center gap-4 text-center">
                <Image src="/images/true-goat-160.png" alt="" width={120} height={120} className="cabra-asoma h-[110px] w-[110px]" />
                <p className="t-titulo text-[40px] text-white">{t.momento}</p>
                {t.revela.map((r, i) => <p key={r} className="entra text-[19px] text-humo" style={{ animationDelay: `${0.3 + i * 0.6}s` }}>{r}</p>)}
                <button type="button" onClick={() => setPaso('pasaporte')} className="mt-2 font-titulo text-[16px] text-white underline underline-offset-[6px]">{t.saltar}</button>
              </div>
            )}

            {paso === 'pasaporte' && (
              <Pasaporte t={t} lang={lang} nombre={nombre} codigo={codigo} paradas={paradas} final={finalElegido} fecha={fecha} franja={franja} precioTexto={precioTexto} />
            )}

            {paso !== 'revela' && paso !== 'pasaporte' && (
              <div className="mt-8 flex items-center gap-4">
                {flujo.indexOf(paso) > 0 && (
                  <button type="button" onClick={atras} className="boton border-[1.5px] border-raya px-6 py-4 text-[17px] text-white hover:border-white">{t.atras}</button>
                )}
                <button type="button" disabled={!puedeSeguir} onClick={siguiente} className="boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:transform-none">
                  {ultimoAntesDeSellar ? t.sellar : t.siguiente}
                </button>
              </div>
            )}
          </div>

          {paso === 'pasaporte' && (
            <aside className="lg:sticky lg:top-[96px]">
              <p className="t-titulo text-[clamp(30px,3vw,44px)] text-white">{t.listoT}</p>
              <p className="mt-3 max-w-[26em] text-[18px] leading-[1.55] text-hueso">{t.listoP}</p>
              <div className="mt-6 flex flex-col items-start gap-3">
                <a href={whatsappLink(textoWA())} target="_blank" rel="noreferrer" className="boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">{t.reservar}</a>
                <button type="button" onClick={descargarHistoria} className="boton border-[1.5px] border-white px-6 py-4 text-[17px] text-white hover:border-naranja hover:bg-naranja hover:text-black">{t.historia}</button>
              </div>
              <p className="mt-4 text-[16px] text-ceniza">{t.nota}</p>
              <button type="button" onClick={reiniciar} className="mt-5 font-titulo text-[16px] text-white underline underline-offset-[6px]">{t.otraRuta}</button>
            </aside>
          )}

          {/* La ruta que crece mientras eliges (escritorio). */}
          {paso !== 'pasaporte' && paso !== 'revela' && (
            <aside className="sticky top-[96px] max-lg:hidden" aria-hidden="true">
              <div className="overflow-hidden rounded-md border border-raya" dangerouslySetInnerHTML={{ __html: mapaSVG(paradas, { papel: false }) }} />
              <p className="mt-3 text-[15px] text-ceniza">{t.esquema} · {t.duracion}</p>
            </aside>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Senda({ pasos, indice, t }) {
  return (
    <ol className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-[15px]" aria-label="Pasos">
      {pasos.map((p, i) => (
        <li key={p} className="flex items-center gap-2" aria-current={i === indice ? 'step' : undefined}>
          <span className={`font-titulo ${i === indice ? 'text-naranja' : i < indice ? 'text-white' : 'text-ceniza'}`}>{t.pasos[p]}</span>
          {i < pasos.length - 1 && <span aria-hidden="true" className={`h-[3px] w-6 ${i < indice ? 'bg-naranja' : 'raya-punteada opacity-40'}`} />}
        </li>
      ))}
    </ol>
  );
}

function Cabra({ texto }) {
  return (
    <div className="flex items-start gap-3">
      <span className="cabra-asoma h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-2 border-beige bg-negro">
        <Image src="/images/true-goat-160.png" alt="" width={104} height={104} sizes="52px" className="h-full w-full object-cover" />
      </span>
      <p className="rounded-md rounded-tl-none border border-raya bg-carbon px-4 py-3 text-[19px] text-white">{texto}</p>
    </div>
  );
}

function Opcion({ activa, onClick, titulo, sub, destacada }) {
  return (
    <button type="button" aria-pressed={activa} onClick={onClick} className={`rounded-md border-[1.5px] px-4 py-3.5 text-left transition-colors ${activa ? 'border-naranja bg-naranja/15' : destacada ? 'border-beige/70 bg-carbon hover:border-beige' : 'border-raya bg-carbon hover:border-humo'}`}>
      <span className="block font-titulo text-[18px] text-white">{titulo}</span>
      {sub && <span className="mt-0.5 block text-[15px] text-humo">{sub}</span>}
    </button>
  );
}

function Ficha({ activa, onClick, children }) {
  return (
    <button type="button" aria-pressed={activa} onClick={onClick} className={`rounded-md border-[1.5px] px-4 py-2.5 font-titulo text-[16px] transition-colors ${activa ? 'border-naranja bg-naranja text-black' : 'border-raya text-white hover:border-humo'}`}>
      {children}
    </button>
  );
}

function Contador({ etiqueta, valor, min, max, cambia, t }) {
  return (
    <div className="mt-3 flex items-center gap-3">
      <span className="flex-1 text-[17px] text-white">{etiqueta}</span>
      <button type="button" onClick={() => cambia(Math.max(min, valor - 1))} aria-label={`${t.menos} ${etiqueta.toLowerCase()}`} className="h-11 w-11 rounded-md border border-raya text-[22px] text-white">−</button>
      <output className="min-w-[2ch] text-center font-titulo text-[20px] text-white">{valor}</output>
      <button type="button" onClick={() => cambia(Math.min(max, valor + 1))} aria-label={`${t.mas} ${etiqueta.toLowerCase()}`} className="h-11 w-11 rounded-md border border-raya text-[22px] text-white">+</button>
    </div>
  );
}

// La ruta como línea de metro.
function Linea({ paradas, t, lang, quitar }) {
  const llena = paradas.length >= MAX_PARADAS;
  const Fila = ({ punto, titulo, sub, accion, ultima }) => (
    <li className="relative grid grid-cols-[34px_1fr_auto] items-center gap-3 py-2">
      <span aria-hidden="true" className={`absolute left-[15px] w-[3px] ${ultima ? 'top-0 h-1/2 raya-punteada-v opacity-50' : 'top-1/2 h-full bg-naranja'}`} />
      {punto}
      <span>
        <span className="block font-titulo text-[17px] text-white">{titulo}</span>
        {sub && <span className="block text-[14px] text-ceniza">{sub}</span>}
      </span>
      {accion || <span />}
    </li>
  );
  return (
    <ol className="mt-6" aria-label="Tu ruta">
      <Fila punto={<span className="relative z-10 h-[34px] w-[34px] rounded-md bg-beige" />} titulo={t.salida} sub={t.salidaS} />
      {paradas.map((p, i) => (
        <Fila
          key={p.id}
          punto={<span className="relative z-10 grid h-[34px] w-[34px] place-items-center rounded-full bg-naranja font-titulo text-[15px] text-black">{i + 1}</span>}
          titulo={p[lang].n}
          accion={<button type="button" onClick={() => quitar(p.id)} aria-label={`${t.quitar} ${p[lang].n}`} className="h-10 w-10 rounded-md border border-raya text-[18px] text-humo hover:border-white hover:text-white">×</button>}
        />
      ))}
      <Fila ultima punto={<span className="relative z-10 grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-dashed border-raya bg-black text-[14px] text-ceniza">★</span>} titulo={llena ? t.llena : t.otra} sub={t.duracion} />
    </ol>
  );
}

function Pasaporte({ t, lang, nombre, codigo, paradas, final, fecha, franja, precioTexto }) {
  return (
    <article className="relative overflow-hidden rounded-md bg-[#efe4cc] p-[clamp(18px,3vw,32px)] text-[#1e1a14]">
      <div className="sello absolute right-5 top-5 grid h-[92px] w-[92px] place-items-center rounded-full border-[3px] border-naranja text-center font-titulo text-[13px] leading-[1.1] text-naranja">
        TRUE<br />Granada<br />{fecha.getDate()}/{fecha.getMonth() + 1}
      </div>
      <p className="text-[14px] text-[#6d5a3d]">{t.pasaporte}</p>
      <h2 className="t-titulo mt-1 pr-[100px] text-[clamp(30px,3.6vw,46px)] text-[#1e1a14]">{nombre}</h2>
      <div className="mt-5 overflow-hidden rounded-md border border-[#cdbd9b]" dangerouslySetInnerHTML={{ __html: mapaSVG(paradas, { papel: true, dibuja: true }) }} />
      <dl className="mt-4 grid grid-cols-3 gap-2 max-sm:grid-cols-1">
        <div className="rounded-md bg-[#e3d5b8] px-3 py-2"><dt className="text-[13px] text-[#6d5a3d]">{t.cuandoC}</dt><dd className="font-titulo text-[16px]">{fechaLarga(fecha, lang)}, {t.franja[franja][0].toLowerCase()}</dd></div>
        <div className="rounded-md bg-[#e3d5b8] px-3 py-2"><dt className="text-[13px] text-[#6d5a3d]">{t.duracionC}</dt><dd className="font-titulo text-[16px]">2 h 30</dd></div>
        <div className="rounded-md bg-[#e3d5b8] px-3 py-2"><dt className="text-[13px] text-[#6d5a3d]">{t.precioC}</dt><dd className="font-titulo text-[16px]">{precioTexto}</dd></div>
      </dl>
      <ol className="mt-4 space-y-3">
        {paradas.map((p, i) => (
          <li key={p.id} className="flex gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-naranja font-titulo text-[14px] text-black">{i + 1}</span>
            <span><strong className="font-titulo text-[17px]">{p[lang].n}</strong><span className="block text-[15px] text-[#5b4a33]">{p[lang].s}</span></span>
          </li>
        ))}
        {final && final.id !== 'nada' && (
          <li className="flex gap-3">
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#1e1a14] text-[13px] text-[#efe4cc]">★</span>
            <span><strong className="font-titulo text-[17px]">{final[lang][0]}</strong><span className="block text-[15px] text-[#5b4a33]">{final[lang][1]}</span></span>
          </li>
        )}
      </ol>
      <p className="mt-5 flex flex-wrap justify-between gap-2 border-t border-dashed border-[#b9a57e] pt-3 text-[14px] text-[#4a3a28]">
        <span>{t.esquema}</span>
        <b className="font-mono text-[#1e1a14]">{codigo}</b>
      </p>
    </article>
  );
}
