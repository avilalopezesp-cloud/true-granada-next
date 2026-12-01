import { ROUTES, localize } from '@/i18n/routes';
import { PAGES, SITE_URL } from '@/lib/seo';
import { BLOG_POSTS } from '@/data/blog';

// Every indexable page in Spanish and English, each with its hreflang pair.
export default function sitemap() {
  const pages = ROUTES.map(([es]) => es).filter((es) => !PAGES[es]?.noindex);
  const blog = BLOG_POSTS.map((post) => `/blog/${post.slug}`);

  return [...pages, ...blog].flatMap((es) => {
    const en = localize(es, 'en');
    const languages = { es: `${SITE_URL}${es}`, en: `${SITE_URL}${en}` };
    return [
      { url: `${SITE_URL}${es}`, alternates: { languages } },
      { url: `${SITE_URL}${en}`, alternates: { languages } },
    ];
  });
}
