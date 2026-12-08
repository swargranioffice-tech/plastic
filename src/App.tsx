import { useState } from 'react';
import { CalculatorSection } from './components/CalculatorSection';
import { CategoriesSection } from './components/CategoriesSection';
import { ComplianceSection } from './components/ComplianceSection';
import { ConsultationModal } from './components/ConsultationModal';
import { ContactSection } from './components/ContactSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState<string | undefined>(undefined);

  const handleOpenConsultation = (context?: string) => {
    setModalContext(context);
    setModalOpen(true);
  };

  const handleCloseConsultation = () => {
    setModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#065F46] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar onOpenConsultation={handleOpenConsultation} />

      <main id="main-content">
        <HeroSection onOpenConsultation={handleOpenConsultation} />
        <CalculatorSection onOpenConsultation={handleOpenConsultation} />
        <CategoriesSection />
        <ComplianceSection onOpenConsultation={handleOpenConsultation} />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      <ConsultationModal
        isOpen={modalOpen}
        contextNote={modalContext}
        onClose={handleCloseConsultation}
      />
    </div>
  );
}
