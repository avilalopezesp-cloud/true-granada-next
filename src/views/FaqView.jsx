import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import FAQAccordion from '@/components/FAQAccordion';
import JsonLd from '@/components/JsonLd';
import { FAQS } from '@/data/faq';
import { faqJsonLd } from '@/lib/seo';
import FaqHero from './FaqHero';

export default function FaqView({ lang }) {
  return (
    <>
      <JsonLd data={faqJsonLd(FAQS[lang])} />
      <Nav />
      <FaqHero />
      <section className="bg-paper py-20">
        <div className="px-7">
          <FAQAccordion />
        </div>
      </section>
      <Footer />
    </>
  );
}
