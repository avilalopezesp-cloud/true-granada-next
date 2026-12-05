'use client';

import Image from 'next/image';
import Link from '@/i18n/Link';
import { getBlogPosts } from '@/data/blog';
import { useLanguage } from '@/i18n/LanguageContext';

const COPY = {
  es: { titulo: 'Guías de Granada', texto: 'Planes, miradores y rutas que recomendamos a quien viene a Granada.', min: 'min de lectura' },
  en: { titulo: 'Granada guides', texto: 'Plans, viewpoints and routes we recommend to anyone coming to Granada.', min: 'min read' },
};

export default function BlogListClient() {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const posts = getBlogPosts(lang);

  return (
    <main className="claro px-[clamp(20px,4.4vw,64px)] pb-[clamp(80px,10vw,150px)] pt-[clamp(130px,14vw,200px)]">
      <h1 className="t-titulo text-[clamp(44px,6vw,96px)] text-white">{c.titulo}</h1>
      <p className="mt-5 max-w-[30em] text-[19px] leading-[1.55] text-hueso">{c.texto}</p>

      <ul className="mt-[clamp(40px,5vw,72px)] grid gap-x-[clamp(14px,2vw,28px)] gap-y-14 md:grid-cols-3">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-md">
                <Image src={post.cover} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
              </div>
              <h2 className="mt-4 font-titulo text-[clamp(22px,1.9vw,27px)] leading-[1.12] tracking-[-.015em] text-white group-hover:text-naranja">{post.title}</h2>
              <p className="mt-2 text-[17px] leading-[1.5] text-humo">{post.excerpt}</p>
              <p className="mt-3 text-[15px] text-ceniza">{post.readTime} {c.min}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
