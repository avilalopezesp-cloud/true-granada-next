'use client';

import Image from 'next/image';
import Link from '@/i18n/Link';
import { getBlogPost } from '@/data/blog';
import { useLanguage } from '@/i18n/LanguageContext';
import { ruta } from '@/i18n/rutas';

const COPY = {
  es: { min: 'min de lectura', volver: 'Ver todas las guías', consejo: 'Consejo' },
  en: { min: 'min read', volver: 'See all guides', consejo: 'Tip' },
};

const M = 'px-[clamp(20px,4.4vw,64px)]';

export default function BlogPostClient({ slug }) {
  const { lang } = useLanguage();
  const c = COPY[lang];
  const post = getBlogPost(slug, lang);
  if (!post) return null;

  return (
    <article>
      <header className="relative flex min-h-[72svh] flex-col justify-end overflow-hidden pt-28">
        <Image src={post.cover} alt="" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,.5)_0,rgba(0,0,0,.1)_30%,rgba(0,0,0,.88)_88%,#000_100%)]" />
        <div className={`relative pb-10 ${M}`}>
          <p className="font-titulo text-[17px] text-beige">{post.readTime} {c.min}</p>
          <h1 className="t-titulo mt-2 max-w-[18em] text-[clamp(38px,5vw,80px)] text-white">{post.title}</h1>
        </div>
      </header>

      <div className={`${M} pb-[clamp(72px,10vw,140px)] pt-12`}>
        <div className="mx-auto max-w-[40em]">
          <div className="text-[clamp(19px,1.6vw,22px)] leading-[1.65] text-white">
            {post.intro.map((p, i) => <p key={i} className="mb-5">{p}</p>)}
          </div>

          <div className="mt-14 flex flex-col gap-16">
            {post.items.map((item) => <Bloque key={item.title} item={item} titulo={post.title} c={c} />)}
          </div>

          {post.conclusion && (
            <div className="mt-16 border-t border-raya pt-12">
              <h2 className="font-titulo text-[clamp(26px,2.4vw,34px)] leading-[1.1] tracking-[-.02em] text-white">{post.conclusion.title}</h2>
              {post.conclusion.paragraphs.map((p, i) => <p key={i} className="mt-4 text-[18px] leading-[1.7] text-hueso">{p}</p>)}
            </div>
          )}

          <div className="mt-14 border-y border-raya py-10">
            <h2 className="font-titulo text-[clamp(26px,2.4vw,34px)] leading-[1.1] text-white">{post.finalCta.title}</h2>
            <p className="mt-3 text-[18px] text-humo">{post.finalCta.subtitle}</p>
            <a href={ruta(lang, post.finalCta.href)} className="mt-6 boton bg-naranja px-7 py-4 text-[18px] text-black hover:bg-white">
              {post.finalCta.linkText}
            </a>
          </div>

          <Link href="/blog" className="mt-10 inline-block font-titulo text-[17px] text-white underline underline-offset-[6px] hover:text-naranja">
            {c.volver}
          </Link>
        </div>
      </div>
    </article>
  );
}

function Bloque({ item, titulo, c }) {
  return (
    <section>
      {item.number && <p className="font-titulo text-[17px] text-naranja">{item.number}</p>}
      <h2 className="mt-1 font-titulo text-[clamp(26px,2.4vw,34px)] leading-[1.1] tracking-[-.02em] text-white">{item.title}</h2>
      {item.image && (
        <div className="relative mt-5 aspect-video overflow-hidden rounded-md">
          <Image src={item.image} alt={`${titulo}: ${item.title}`} fill sizes="(max-width: 768px) 100vw, 720px" className="object-cover" />
        </div>
      )}
      {item.paragraphs?.map((p, i) => <p key={i} className="mt-4 text-[18px] leading-[1.7] text-hueso">{p}</p>)}
      {item.list && (
        <ul className="mt-4 border-t border-raya">
          {item.list.map((li) => (
            <li key={li.label} className="border-b border-raya py-3 text-[17px] leading-[1.6] text-hueso">
              <strong className="font-semibold text-white">{li.label}</strong>: {li.text}
            </li>
          ))}
        </ul>
      )}
      {item.tip && (
        <aside className="mt-6 border-l-2 border-beige pl-5">
          <p className="font-titulo text-[16px] text-beige">{item.tip.label || c.consejo}</p>
          <p className="mt-1 text-[17px] leading-[1.6] text-hueso">{item.tip.text}</p>
        </aside>
      )}
      {item.cta && (
        <p className="mt-6 text-[17px] leading-[1.6] text-hueso">
          {item.cta.text}{' '}
          <Link href={item.cta.href} className="text-white underline underline-offset-4 hover:text-naranja">{item.cta.linkText}</Link>
          {item.cta.suffix && ` ${item.cta.suffix}`}
        </p>
      )}
    </section>
  );
}
