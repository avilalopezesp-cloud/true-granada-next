import BlogPostView, { blogPostMetadata, blogStaticParams } from '@/views/BlogPostView';

export function generateStaticParams() {
  return blogStaticParams();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  return blogPostMetadata(slug, 'es');
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <BlogPostView slug={slug} lang="es" />;
}
