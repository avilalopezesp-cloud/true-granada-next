import { pageMetadata } from '@/lib/seo';
import ExperiencesView from '@/views/ExperiencesView';

export const metadata = pageMetadata('/experiencias', 'es');

export default function Page() {
  return <ExperiencesView />;
}
