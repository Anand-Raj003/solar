import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import WhatWeDo from '../components/WhatWeDo';
import CoreCapabilities from '../components/CoreCapabilities';
import HowWeDeliver from '../components/HowWeDeliver';
import WhyChooseUs from '../components/WhyChooseUs';
import SolarBenefits from '../components/SolarBenefits';
import AfterSalesSupport from '../components/AfterSalesSupport';
import Excellence from '../components/Excellence';
import Impact from '../components/Impact';
import TrustStrip from '../components/TrustStrip';

export default function Home() {
  return (
    <main className="flex-grow">
      <Hero />
      <TrustStrip />
      <WhatWeDo />
      <HowWeDeliver />
      <Services />
      <WhyChooseUs />
      <SolarBenefits />
      <AfterSalesSupport />
      <Excellence />
      <Impact />
    </main>
  );
}
