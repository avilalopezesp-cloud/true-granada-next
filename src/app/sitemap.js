import { BLOG_LIST } from '@/data/blog';
import { ruta } from '@/i18n/rutas';

// Sitemap con las dos versiones de cada página (hreflang). Colaboradores, admin y portal no van.
const PAGINAS = ['/', '/disena', '/crew', '/experiencias', '/experiencias/ebike', '/experiencias/barranquismo', '/experiencias/ferrata', '/winter-escape', '/nosotros', '/preguntas-frecuentes', '/contacto', '/blog'];

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://betrue.es';
  const todas = [...PAGINAS, ...BLOG_LIST.map((p) => `/blog/${p.slug}`)];
  return todas.flatMap((p) => {
    const languages = { es: base + p, en: base + ruta('en', p) };
    return [
      { url: base + p, alternates: { languages }, changeFrequency: 'weekly', priority: p === '/' ? 1 : 0.7 },
      { url: base + ruta('en', p), alternates: { languages }, changeFrequency: 'weekly', priority: p === '/' ? 0.9 : 0.6 },
    ];
  });
}
