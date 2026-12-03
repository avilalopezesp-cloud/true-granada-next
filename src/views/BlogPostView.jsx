import { notFound } from 'next/navigation';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import JsonLd from '@/components/JsonLd';
import { BLOG_POSTS, getBlogPost } from '@/data/blog';
import { languageAlternates } from '@/lib/seo';
import BlogPostClient from './BlogPostClient';

export function blogStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export function blogPostMetadata(slug, lang) {
  const post = getBlogPost(slug, lang);
  if (!post) return {};
  const alternates = languageAlternates(`/blog/${slug}`, lang);
  return {
    title: `${post.title} — TRUE Granada`,
    description: post.metaDescription,
    keywords: post.keywords,
    alternates,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.metaDescription,
      url: alternates.canonical,
      images: [post.cover],
      locale: lang === 'en' ? 'en_GB' : 'es_ES',
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.metaDescription },
  };
}

export default function BlogPostView({ slug, lang }) {
  const post = getBlogPost(slug, lang);
  if (!post) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    image: [post.cover],
    datePublished: post.date,
    inLanguage: lang,
    author: { '@type': 'Organization', name: 'TRUE Granada' },
    publisher: { '@type': 'Organization', name: 'TRUE Granada' },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <Nav />
      <BlogPostClient slug={slug} />
      <Footer />
    </>
  );
}
