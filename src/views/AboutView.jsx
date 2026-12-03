import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import WhatIsTrue from '@/components/WhatIsTrue';
import WhyTrue from '@/components/WhyTrue';
import NosotrosHero from './NosotrosHero';

export default function AboutView() {
  return (
    <>
      <Nav />
      <NosotrosHero />
      <WhatIsTrue />
      <WhyTrue />
      <Footer />
    </>
  );
}
