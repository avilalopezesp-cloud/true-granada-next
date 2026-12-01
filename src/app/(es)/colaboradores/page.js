import { pageMetadata } from '@/lib/seo';
import PartnersClient from '@/views/PartnersClient';

export const metadata = pageMetadata('/colaboradores', 'es');

export default function Page() {
  return <PartnersClient />;
}
