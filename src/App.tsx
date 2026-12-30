import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { ServiceId } from './data/services';

export default function App() {
  const [selectedService, setSelectedService] = useState<ServiceId>('business-call');

  const handleSelectService = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    const target = document.getElementById('book');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F2] text-[#141413]">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection onSelectService={handleSelectService} />
        <HowItWorksSection />
        <BookingSection
          selectedService={selectedService}
          onServiceChange={setSelectedService}
        />
      </main>
      <Footer />
    </div>
  );
}
