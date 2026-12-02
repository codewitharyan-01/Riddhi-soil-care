import { useState } from 'react';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { SectionRail } from './components/SectionRail';
import { HeroSection } from './components/HeroSection';
import { ActionFormulaSection } from './components/ActionFormulaSection';
import { ParallaxSoilBand } from './components/ParallaxSoilBand';
import { ProductApothecary } from './components/ProductApothecary';
import { ServicesAndCerts } from './components/ServicesAndCerts';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ActivityGallery } from './components/ActivityGallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { InquiryModal } from './components/InquiryModal';
import type { Product } from './data/products';

export function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedProblemId, setSelectedProblemId] = useState<string | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquirySubject, setInquirySubject] = useState<string | undefined>(undefined);
  const [ecosystemTab, setEcosystemTab] = useState<'services' | 'certs'>('services');

  const handleOpenCerts = () => {
    setEcosystemTab('certs');
    const el = document.getElementById('services');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectProblem = (problemId: string) => {
    setSelectedProblemId(problemId);
    const el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenInquiry = (subject?: string) => {
    setInquirySubject(subject);
    setInquiryOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EC] text-[#1D1B18]">
      <Preloader />

      <Navbar
        onOpenInquiry={handleOpenInquiry}
        onSelectProduct={setSelectedProduct}
        onOpenCerts={handleOpenCerts}
      />

      <SectionRail />

      <main className="flex-1">
        <HeroSection
          onSelectProblem={handleSelectProblem}
          onOpenInquiry={handleOpenInquiry}
        />

        <ActionFormulaSection onSelectProduct={setSelectedProduct} />

        <ParallaxSoilBand fromBg="#14281D" toBg="#F7F4EC" />

        <ProductApothecary
          selectedProblemId={selectedProblemId}
          onClearProblem={() => setSelectedProblemId(null)}
          onSelectProduct={setSelectedProduct}
        />

        <ServicesAndCerts
          onOpenInquiry={handleOpenInquiry}
          activeTab={ecosystemTab}
          onTabChange={setEcosystemTab}
        />

        <ParallaxSoilBand fromBg="#EFEAE0" toBg="#14281D" />

        <TestimonialsSection />

        <ParallaxSoilBand fromBg="#14281D" toBg="#F7F4EC" />

        <ActivityGallery />

        <ContactSection />
      </main>

      <Footer
        onSelectProduct={setSelectedProduct}
        onOpenInquiry={handleOpenInquiry}
        onOpenCerts={handleOpenCerts}
      />

      <ProductModal
        key={selectedProduct?.id ?? 'none'}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onInquire={(prodName) => handleOpenInquiry(prodName)}
      />

      <InquiryModal
        key={`${inquiryOpen}-${inquirySubject ?? 'default'}`}
        open={inquiryOpen}
        defaultSubject={inquirySubject}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}

export default App;
