'use client';

import { createContext, useContext, useEffect } from 'react';
import { ruta, sinEn } from './rutas';

const LanguageContext = createContext(null);

// El idioma lo decide la URL: español sin prefijo, inglés en /en/... (cada una con su HTML).
// El layout pone 'es'; las páginas de src/app/en envuelven con <LanguageProvider lang="en">.
export function LanguageProvider({ children, lang = 'es' }) {
  useEffect(() => {
    if (lang === 'en') document.documentElement.lang = 'en';
  }, [lang]);

  // Cambiar de idioma = ir a la misma página en el otro idioma.
  function setLang(next) {
    if (next === lang) return;
    const { pathname, search, hash } = window.location;
    const base = sinEn(pathname);
    window.location.href = `${next === 'en' ? ruta('en', base) : base}${search}${hash}`;
  }

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}

// Pick the right-language value from a { es, en } pair — falls back to es if en is missing.
export function pick(lang, pair) {
  if (!pair) return pair;
  return lang === 'en' ? pair.en ?? pair.es : pair.es;
}
