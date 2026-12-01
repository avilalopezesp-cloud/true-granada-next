import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import AdventurePlanner from '@/components/AdventurePlannerBoundary';
import PlazaLargaMap from '@/components/PlazaLargaMap';
import FearlessAdventure from '@/components/FearlessAdventure';
import SocialProof from '@/components/SocialProof';
import WinterEscapeStrip from '@/components/WinterEscapeStrip';
import Footer from '@/components/Footer';
import HomeAdventureHeading from './HomeAdventureHeading';

// Home in five blocks: hero + 30-second test, Plaza Larga map with prices,
// "adventure without fear", reviews (hidden until there are real ones) and
// the Winter Escape waiting list. TRUE Social and the blog live in the footer.
export default function HomeView() {
  return (
    <>
      <Nav />
      <Hero />

      <section className="relative overflow-hidden bg-ink py-[100px]" id="adventure">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(201,165,90,.08),transparent_65%)]" />
        <div className="relative mx-auto max-w-[1160px] px-7">
          <HomeAdventureHeading />
          <AdventurePlanner />
        </div>
      </section>

      <PlazaLargaMap />
      <FearlessAdventure />
      <SocialProof />
      <WinterEscapeStrip />
      <Footer />
    </>
  );
}
