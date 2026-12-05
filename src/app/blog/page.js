import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import BlogListClient from './BlogListClient';
import { alt } from '@/i18n/rutas';

export const metadata = {
  alternates: alt('/blog'),
  title: 'Granada de Verdad — Guías para viajeros reales | TRUE Granada',
  description: 'Guías y planes reales para vivir Granada como un local: aventura, naturaleza, miradores y rutas fuera del circuito turístico habitual.',
  openGraph: {
    type: 'website',
    title: 'Granada de Verdad — Guías para viajeros reales',
    description: 'Guías y planes reales para vivir Granada como un local.',
    locale: 'es_ES',
  },
};

export default function BlogIndexPage() {
  return (
    <div className="pagina-negra">
      <Nav />
      <BlogListClient />
      <Footer />
    </div>
  );
}
