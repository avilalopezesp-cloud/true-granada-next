import { pageMetadata } from '@/lib/seo';
import BlogIndexView from '@/views/BlogIndexView';

export const metadata = pageMetadata('/blog', 'en');

export default function Page() {
  return <BlogIndexView />;
}
