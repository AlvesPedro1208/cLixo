import React from 'react';
import HeroSection from '@/components/sections/HeroSection';
import DataCollectionSection from '@/components/sections/DataCollectionSection';
import ImpactMapSection from '@/components/sections/ImpactMapSection';
import AboutSection from '@/components/sections/AboutSection';
import HowItWorksSection from '@/components/sections/HowItWorksSection';
import ImpactSection from '@/components/sections/ImpactSection';
import IndustryConnectSection from '@/components/sections/IndustryConnectSection';
import RecyclingPartnersSection from '@/components/sections/RecyclingPartnersSection';
import ConnectGroupsSection from '@/components/sections/ConnectGroupsSection';
import GetInvolvedSection from '@/components/sections/GetInvolvedSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import CTASection from '@/components/sections/CTASection';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <DataCollectionSection />
      <ImpactMapSection />
      <ImpactSection />
      <HowItWorksSection />
      <GetInvolvedSection />
      <AboutSection />
      <IndustryConnectSection />
      <RecyclingPartnersSection />
      <ConnectGroupsSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  );
};

export default HomePage;