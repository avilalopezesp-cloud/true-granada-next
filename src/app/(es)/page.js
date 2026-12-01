import { localBusinessJsonLd, pageMetadata } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import HomeView from '@/views/HomeView';

export const metadata = pageMetadata('/', 'es');

export default function Page() {
  return (
    <>
      <JsonLd data={localBusinessJsonLd('es')} />
      <HomeView />
    </>
  );
}
