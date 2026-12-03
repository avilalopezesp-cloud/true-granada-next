import { pageMetadata, touristTripJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import FerrataClient from '@/views/FerrataClient';

export const metadata = pageMetadata('/experiencias/ferrata', 'es');

export default function Page() {
  return (
    <>
      <JsonLd data={touristTripJsonLd('ferrata', 'es')} />
      <FerrataClient />
    </>
  );
}
