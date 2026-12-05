'use client';

import Image from 'next/image';
import Link from '@/i18n/Link';
import IconInstagram from './icons/IconInstagram';
import IconTikTok from './icons/IconTikTok';
import IconFacebook from './icons/IconFacebook';
import { useLanguage } from '@/i18n/LanguageContext';

const REDES = [
  { Icon: IconInstagram, label: 'Instagram', href: 'https://instagram.com/betrue.esp' },
  { Icon: IconTikTok, label: 'TikTok', href: 'https://www.tiktok.com/@betrue.es' },
  { Icon: IconFacebook, label: 'Facebook', href: 'https://www.facebook.com/betrue.esp' },
];

const COPY = {
  es: {
    frase: 'Granada en e-bike, con gente de todo el mundo. Salimos de Plaza Larga, en el Albaicín.',
    columnas: [
      {
        titulo: 'Experiencias',
        links: [
          { href: '/disena', label: 'Diseña tu ruta' },
          { href: '/experiencias/ebike', label: 'E-bike por el Albaicín' },
          { href: '/experiencias/barranquismo', label: 'Barranquismo' },
          { href: '/experiencias/ferrata', label: 'Vía ferrata' },
          { href: '/winter-escape', label: 'Winter Escape' },
        ],
      },
      {
        titulo: 'TRUE',
        links: [
          { href: '/crew', label: 'TRUE Crew' },
          { href: '/colaboradores', label: 'Para hostels' },
          { href: '/colaboradores/socios', label: 'Para bares y talleres' },
          { href: '/preguntas-frecuentes', label: 'Preguntas frecuentes' },
          { href: '/blog', label: 'Blog' },
          { href: '/contacto', label: 'Contacto' },
        ],
      },
    ],
    redes: 'Síguenos',
    direccion: 'Plaza Larga, Albaicín, Granada',
  },
  en: {
    frase: 'Granada by e-bike, with people from all over the world. We leave from Plaza Larga, in the Albaicín.',
    columnas: [
      {
        titulo: 'Experiences',
        links: [
          { href: '/disena', label: 'Design your route' },
          { href: '/experiencias/ebike', label: 'E-bike through the Albaicín' },
          { href: '/experiencias/barranquismo', label: 'Canyoning' },
          { href: '/experiencias/ferrata', label: 'Via ferrata' },
          { href: '/winter-escape', label: 'Winter Escape' },
        ],
      },
      {
        titulo: 'TRUE',
        links: [
          { href: '/crew', label: 'TRUE Crew' },
          { href: '/colaboradores', label: 'For hostels' },
          { href: '/colaboradores/socios', label: 'For bars and workshops' },
          { href: '/preguntas-frecuentes', label: 'FAQ' },
          { href: '/blog', label: 'Blog' },
          { href: '/contacto', label: 'Contact' },
        ],
      },
    ],
    redes: 'Follow us',
    direccion: 'Plaza Larga, Albaicín, Granada',
  },
};

export default function Footer() {
  const { lang } = useLanguage();
  const c = COPY[lang];

  return (
    <footer className="foco border-t border-raya bg-negro px-[clamp(20px,4.4vw,64px)] pb-10 pt-16 text-humo">
      <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Image src="/images/logo-true.png" alt="T.R.U.E. Albayzín" width={917} height={500} sizes="104px" className="h-[56px] w-auto" />
          <p className="mt-5 max-w-[28em] text-[16px] leading-[1.55]">{c.frase}</p>
          <p className="mt-5 text-[16px] leading-[1.7]">
            <a href="https://wa.me/34689507099" className="text-white hover:text-naranja">+34 689 50 70 99</a><br />
            <a href="mailto:info@betrue.es" className="text-white hover:text-naranja">info@betrue.es</a><br />
            {c.direccion}
          </p>
        </div>

        {c.columnas.map((col) => (
          <div key={col.titulo}>
            <h2 className="font-titulo text-[17px] text-beige">{col.titulo}</h2>
            <ul className="mt-4 space-y-2.5 text-[16px]">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="font-titulo text-[17px] text-beige">{c.redes}</h2>
          <ul className="mt-4 space-y-2.5 text-[16px]">
            {REDES.map(({ Icon, label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                  <Icon className="h-4 w-4" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-14 border-t border-raya pt-6 text-[14px] text-ceniza">© 2026 TRUE Granada Experiences</p>
    </footer>
  );
}
