import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import Experiences from '@/components/Experiences';
import WinterEscapeStrip from '@/components/WinterEscapeStrip';
import ExperienciasHero from './ExperienciasHero';

export default function ExperiencesView() {
  return (
    <>
      <Nav />
      <ExperienciasHero />
      <Experiences mobileCarousel={false} />
      <WinterEscapeStrip />
      <Footer />
    </>
  );
}
