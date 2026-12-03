import { pageMetadata, touristTripJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import BarranquismoClient from '@/views/BarranquismoClient';

export const metadata = pageMetadata('/experiencias/barranquismo', 'en');

export default function Page() {
  return (
    <>
      <JsonLd data={touristTripJsonLd('barranquismo', 'en')} />
      <BarranquismoClient />
    </>
  );
}
