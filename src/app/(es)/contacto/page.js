import { pageMetadata } from '@/lib/seo';
import ContactView from '@/views/ContactView';

export const metadata = pageMetadata('/contacto', 'es');

export default function Page() {
  return <ContactView />;
}
