import { pageMetadata, touristTripJsonLd } from '@/lib/seo';
import JsonLd from '@/components/JsonLd';
import EbikeClient from '@/views/EbikeClient';

export const metadata = pageMetadata('/experiencias/ebike', 'en');

export default function Page() {
  return (
    <>
      <JsonLd data={touristTripJsonLd('ebike', 'en')} />
      <EbikeClient />
    </>
  );
}
