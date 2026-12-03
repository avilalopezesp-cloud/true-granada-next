import { pageMetadata } from '@/lib/seo';
import ExperiencesView from '@/views/ExperiencesView';

export const metadata = pageMetadata('/experiencias', 'en');

export default function Page() {
  return <ExperiencesView />;
}
