// Mapa esquemático (no a escala) de la ruta desde Plaza Larga. Lienzo 720 × 520.
import { SALIDA } from '@/data/disena';

function trazo(p) {
  if (p.length < 2) return '';
  let d = `M${p[0].x} ${p[0].y}`;
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
    d += ` C${(b.x + (c.x - a.x) / 6).toFixed(1)} ${(b.y + (c.y - a.y) / 6).toFixed(1)} ${(c.x - (e.x - b.x) / 6).toFixed(1)} ${(c.y - (e.y - b.y) / 6).toFixed(1)} ${c.x} ${c.y}`;
  }
  return d;
}

// tema: 'papel' (crema), 'oscuro' o 'noche' (Albaicín de noche, Alhambra iluminada).
export function mapaSVG(paradas, { tema = 'papel', dibuja = false } = {}) {
  const T = {
    papel: { land: '#e7d9bb', hill: '#dccaa5', water: '#b9c9c4', lab: '#8a7550', ink: '#1f120c', alh: '#b49b70' },
    oscuro: { land: '#24221a', hill: '#2e2b21', water: '#2c3b3a', lab: '#8f8166', ink: '#f1e7d2', alh: '#4a4234' },
    noche: { land: '#141827', hill: '#1c2236', water: '#26344d', lab: '#8d93ad', ink: '#f1e7d2', alh: '#f0b85a' },
  }[tema];
  const { land, hill, water, lab, ink, alh } = T;
  let g = `<svg viewBox="0 0 720 520" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ruta desde Plaza Larga"><rect width="720" height="520" fill="${land}"/><path d="M60 230Q140 60 330 70Q420 80 430 150Q400 230 300 250Q170 280 60 230Z" fill="${hill}"/><path d="M420 120Q520 40 690 70L700 230Q600 240 520 220Q440 200 420 120Z" fill="${hill}"/><path d="M250 320Q340 280 470 300Q560 280 700 270L700 400Q560 420 430 410Q300 400 250 320Z" fill="${hill}"/><path d="M700 236Q600 250 520 238Q440 228 390 262Q330 300 250 300Q150 300 20 330" fill="none" stroke="${water}" stroke-width="9" stroke-linecap="round"/><g fill="${alh}"><rect x="336" y="322" width="70" height="18" rx="2"/><rect x="340" y="306" width="12" height="16"/><rect x="364" y="300" width="14" height="22"/><rect x="390" y="308" width="12" height="14"/></g><g font-family="Erode, Georgia, serif" font-size="20" font-weight="700" fill="${lab}"><text x="70" y="96">Albaicín</text><text x="640" y="190" text-anchor="middle">Sacromonte</text><text x="371" y="368" text-anchor="middle">Alhambra</text><text x="610" y="400" text-anchor="middle">Cerro del Sol</text><text x="30" y="404">Realejo</text></g>`;
  if (paradas.length) g += `<path pathLength="1" class="${dibuja ? 'qz-ruta' : ''}" d="${trazo([SALIDA, ...paradas])}" fill="none" stroke="#db662c" stroke-width="6" stroke-linecap="round"/>`;
  g += `<rect x="${SALIDA.x - 13}" y="${SALIDA.y - 13}" width="26" height="26" rx="5" fill="#baa373" stroke="${ink}" stroke-width="2"/><text x="${SALIDA.x - 20}" y="${SALIDA.y + 7}" text-anchor="end" font-family="Erode, Georgia, serif" font-size="20" font-weight="700" fill="${ink}" paint-order="stroke" stroke="${land}" stroke-width="5">Plaza Larga</text>`;
  paradas.forEach((s, i) => { g += `<circle cx="${s.x}" cy="${s.y}" r="18" fill="#db662c" stroke="${ink}" stroke-width="2"/><text x="${s.x}" y="${s.y + 6}" text-anchor="middle" font-family="Erode, Georgia, serif" font-size="18" font-weight="700" fill="#170c05">${i + 1}</text>`; });
  return g + '</svg>';
}
