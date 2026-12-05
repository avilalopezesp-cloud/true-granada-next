'use client';

import NextLink from 'next/link';
import { useLanguage } from './LanguageContext';
import { ruta } from './rutas';

// Link que mantiene el idioma: en las páginas /en, /disena pasa a /en/disena.
export default function Link({ href, ...props }) {
  const { lang } = useLanguage();
  return <NextLink href={typeof href === 'string' ? ruta(lang, href) : href} {...props} />;
}
