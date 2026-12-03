import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import ContactoHero from './ContactoHero';

export default function ContactView() {
  return (
    <>
      <Nav />
      <ContactoHero />
      <section className="bg-ink px-7 pb-20">
        <ContactForm />
      </section>
      <Footer />
    </>
  );
}
