import { pageMetadata, touristTripJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import BarranquismoClient from '@/views/BarranquismoClient';

export const metadata = pageMetadata('/experiencias/barranquismo', 'es');

export default function Page() {
  return (
    <>
      <JsonLd data={touristTripJsonLd('barranquismo', 'es')} />
      <BarranquismoClient />
    </>
  );
}
