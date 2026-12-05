// Rutas por idioma: español sin prefijo (/disena), inglés con /en (/en/disena).
const FUERA = /^\/(en(\/|$)|api|images|fonts|admin|portal|_next)|\.[a-z0-9]+$/i;

export function ruta(lang, path) {
  if (lang !== 'en' || typeof path !== 'string' || !path.startsWith('/') || FUERA.test(path)) return path;
  return path === '/' ? '/en' : `/en${path}`;
}

// Quita /en para saber la ruta en español.
export const sinEn = (path) => (path === '/en' ? '/' : path.startsWith('/en/') ? path.slice(3) : path);

// canonical + hreflang para metadata. path = ruta en español.
export function alt(path, lang = 'es') {
  const en = ruta('en', path);
  return { canonical: lang === 'en' ? en : path, languages: { es: path, en, 'x-default': path } };
}
