import { pageMetadata } from '@/lib/seo';
import BlogIndexView from '@/views/BlogIndexView';

export const metadata = pageMetadata('/blog', 'es');

export default function Page() {
  return <BlogIndexView />;
}
