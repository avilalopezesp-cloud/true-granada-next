import { pageMetadata } from '@/lib/seo';
import PartnersClient from '@/views/PartnersClient';

export const metadata = pageMetadata('/colaboradores', 'en');

export default function Page() {
  return <PartnersClient />;
}
