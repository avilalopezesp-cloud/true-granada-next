import { pageMetadata } from '@/lib/seo';
import AboutView from '@/views/AboutView';

export const metadata = pageMetadata('/nosotros', 'en');

export default function Page() {
  return <AboutView />;
}
