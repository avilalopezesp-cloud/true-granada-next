import '../globals.css';
import SiteShell, { rootMetadata, rootViewport } from '@/components/SiteShell';
import { pageMetadata } from '@/lib/seo';

export const metadata = { ...rootMetadata, ...pageMetadata('/', 'en') };
export const viewport = rootViewport;

export default function EnglishRootLayout({ children }) {
  return (
    <html lang="en">
      <SiteShell lang="en">{children}</SiteShell>
    </html>
  );
}
