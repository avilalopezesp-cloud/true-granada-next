// En la vista previa todo lleva noindex (meta); aquí se deja leer para que Google vea ese noindex.
export default function robots() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://betrue.es';
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/', '/portal'] }], sitemap: `${base}/sitemap.xml`, host: base };
}
