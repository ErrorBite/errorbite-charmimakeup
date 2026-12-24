import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { LookbookSection } from './components/LookbookSection';
import { ServicesSection } from './components/ServicesSection';
import { EnquiryBuilder, type EnquiryPreset } from './components/EnquiryBuilder';
import { ExperienceSection } from './components/ExperienceSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import type { ServiceItem } from './data/services';

export function App() {
  const [enquiryPreset, setEnquiryPreset] = useState<EnquiryPreset | null>(null);

  const handleSelectService = (service: ServiceItem) => {
    setEnquiryPreset({
      occasion: service.enquiryOccasionValue,
      service: service.enquiryServiceValue,
    });
    const el = document.getElementById('enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-ivory text-deep-brown">
        <Navbar />
        <main>
          <Hero />
          <AboutSection />
          <LookbookSection />
          <ServicesSection onSelectService={handleSelectService} />
          <EnquiryBuilder preset={enquiryPreset} />
          <ExperienceSection />
          <FaqSection />
          <FinalCtaSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
