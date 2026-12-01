'use client';

import { createContext, useCallback, useContext } from 'react';
import { usePathname } from 'next/navigation';
import { alternates, localize } from './routes';

const LanguageContext = createContext(null);

// The language comes from the URL (/en/... is English, the rest Spanish), so
// the server already renders each page in its language and Google sees both.
// Switching language goes to the same page in the other language.
export function LanguageProvider({ lang = 'es', children }) {
  const pathname = usePathname();

  const setLang = useCallback(
    (next) => {
      if (next === lang) return;
      const target = alternates(pathname)[next] ?? (next === 'en' ? '/en' : '/');
      // Each language has its own root layout, so this is a full page load anyway.
      window.location.href = target + window.location.hash;
    },
    [lang, pathname],
  );

  const href = useCallback((esPath) => localize(esPath, lang), [lang]);

  return <LanguageContext.Provider value={{ lang, setLang, href }}>{children}</LanguageContext.Provider>;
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
