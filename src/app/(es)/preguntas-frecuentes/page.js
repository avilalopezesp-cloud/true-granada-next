import { pageMetadata } from '@/lib/seo';
import FaqView from '@/views/FaqView';

export const metadata = pageMetadata('/preguntas-frecuentes', 'es');

export default function Page() {
  return <FaqView lang="es" />;
}
