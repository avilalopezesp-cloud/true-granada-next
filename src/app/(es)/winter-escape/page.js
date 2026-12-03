import { pageMetadata } from '@/lib/seo';
import WinterEscapeClient from '@/views/WinterEscapeClient';

export const metadata = pageMetadata('/winter-escape', 'es');

export default function Page() {
  return <WinterEscapeClient />;
}
