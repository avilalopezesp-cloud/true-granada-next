import '../globals.css';
import SiteShell, { rootMetadata, rootViewport } from '@/components/SiteShell';
import { pageMetadata } from '@/lib/seo';

export const metadata = { ...rootMetadata, ...pageMetadata('/', 'es') };
export const viewport = rootViewport;

export default function SpanishRootLayout({ children }) {
  return (
    <html lang="es">
      <SiteShell lang="es">{children}</SiteShell>
    </html>
  );
}
