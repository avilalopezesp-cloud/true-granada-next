// Spanish path ↔ English path for every page. Spanish is the default
// language and lives at the root; English lives under /en with its own
// slugs. Links in components are written with the Spanish path and passed
// through localize() (or useLanguage().href) so they point at the right
// language.

export const LOCALES = ['es', 'en'];

export const ROUTES = [
  ['/', '/en'],
  ['/experiencias', '/en/experiences'],
  ['/experiencias/barranquismo', '/en/experiences/canyoning'],
  ['/experiencias/ferrata', '/en/experiences/via-ferrata'],
  ['/experiencias/ebike', '/en/experiences/ebike'],
  ['/nosotros', '/en/about'],
  ['/contacto', '/en/contact'],
  ['/preguntas-frecuentes', '/en/faq'],
  ['/blog', '/en/blog'],
  ['/winter-escape', '/en/winter-escape'],
  ['/colaboradores', '/en/partners'],
];

const ES_TO_EN = new Map(ROUTES);
const EN_TO_ES = new Map(ROUTES.map(([es, en]) => [en, es]));

function splitHash(path) {
  const i = path.indexOf('#');
  return i === -1 ? [path, ''] : [path.slice(0, i), path.slice(i)];
}

// '/experiencias/ebike' → '/en/experiences/ebike' when lang is 'en'.
// Hashes are kept ('/#adventure' → '/en#adventure'). Blog posts keep their
// slug under /en/blog. External URLs and bare hashes pass through.
export function localize(esPath, lang) {
  if (lang !== 'en' || !esPath || !esPath.startsWith('/')) return esPath;
  const [path, hash] = splitHash(esPath);
  if (ES_TO_EN.has(path)) return ES_TO_EN.get(path) + hash;
  if (path.startsWith('/blog/')) return `/en${path}${hash}`;
  return esPath;
}

export function langFromPath(pathname = '/') {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'es';
}

// Given the current pathname, returns the same page in both languages.
export function alternates(pathname = '/') {
  if (langFromPath(pathname) === 'en') {
    const es = EN_TO_ES.get(pathname) ?? (pathname.startsWith('/en/blog/') ? pathname.slice(3) : '/');
    return { es, en: pathname };
  }
  const en = localize(pathname, 'en');
  return { es: pathname, en: en === pathname ? '/en' : en };
}
