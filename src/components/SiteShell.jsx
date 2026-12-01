import Script from 'next/script';
import ScrollRevealInit from '@/components/ScrollRevealInit';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import PageLoader from '@/components/PageLoader';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { SITE_URL } from '@/lib/seo';

// Shared <body> for both root layouts (Spanish at /, English at /en).
// Analytics: Cloudflare Web Analytics, which sets no cookies and records only
// the page path. It loads only when NEXT_PUBLIC_CF_ANALYTICS_TOKEN is set.
export default function SiteShell({ lang, children }) {
  const cfToken = process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN;
  return (
    <body>
      <LanguageProvider lang={lang}>
        <PageLoader />
        {children}
        <WhatsAppFloat />
        <ScrollRevealInit />
      </LanguageProvider>
      {cfToken && (
        <Script
          src="https://static.cloudflareinsights.com/beacon.min.js"
          strategy="afterInteractive"
          data-cf-beacon={JSON.stringify({ token: cfToken, spa: true })}
        />
      )}
    </body>
  );
}

export const rootMetadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: 'TRUE Granada',
};

export const rootViewport = {
  themeColor: '#1E1A14',
};
