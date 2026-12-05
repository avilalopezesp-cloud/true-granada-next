// Versión en inglés de cada artículo del blog.
import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { BLOG_LIST, getBlogPost } from '@/data/blog';
import BlogPostClient from '@/app/(es)/blog/[slug]/BlogPostClient';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { alt } from '@/i18n/rutas';

export function generateStaticParams() {
  return BLOG_LIST.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug, 'en');
  if (!post) return {};
  return {
    alternates: alt(`/blog/${slug}`, 'en'),
    title: `${post.title} — TRUE Granada`,
    description: post.metaDescription,
    openGraph: { type: 'article', title: post.title, description: post.metaDescription, images: [post.cover], locale: 'en_GB' },
    twitter: { card: 'summary_large_image', title: post.title, description: post.metaDescription },
  };
}

export default async function BlogPostEn({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug, 'en');
  if (!post) notFound();
  const jsonLd = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', inLanguage: 'en', headline: post.title, description: post.metaDescription,
    image: [post.cover], datePublished: post.date, author: { '@type': 'Organization', name: 'TRUE Granada' }, publisher: { '@type': 'Organization', name: 'TRUE Granada' },
  };
  return (
    <LanguageProvider lang="en">
      <div className="pagina-negra">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Nav transparente />
        <main className="claro"><BlogPostClient slug={slug} /></main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
