import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { GapScanProof } from './components/GapScanProof';
import { RouteExplainer } from './components/RouteExplainer';
import { DivisionsSection } from './components/DivisionsSection';
import { PackagesSection } from './components/PackagesSection';
import { QuotationCalculator } from './components/QuotationCalculator';
import { BookingSystem } from './components/BookingSystem';
import { TestimonialsSection } from './components/TestimonialsSection';
import { SectorsSection } from './components/SectorsSection';
import { AutomationSpotlight } from './components/AutomationSpotlight';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { BookingModal } from './components/BookingModal';
import { AuditModal } from './components/AuditModal';
import { AGENCY_INFO } from './data/agencyData';
import { MessageSquare, Calendar, Phone, Sparkles } from 'lucide-react';

export default function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [bookingConsultationType, setBookingConsultationType] = useState<string>('Free 20-Min Growth & Compliance Audit');
  const [bookingPackageId, setBookingPackageId] = useState<string | undefined>(undefined);
  const [calculatorPackageId, setCalculatorPackageId] = useState<string>('professional-business');

  const handleOpenBooking = (type?: string, packageId?: string) => {
    if (type) setBookingConsultationType(type);
    if (packageId) setBookingPackageId(packageId);
    setIsBookingModalOpen(true);
  };

  const handleOpenAudit = () => {
    setIsAuditModalOpen(true);
  };

  const handleOpenQuoteBuilder = (packageId?: string) => {
    if (packageId) setCalculatorPackageId(packageId);
    const element = document.getElementById('calculator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToPackages = () => {
    const element = document.getElementById('packages');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenBookingWithScope = (scopeSummary: string, total: number) => {
    setBookingConsultationType(`Custom Scope: ${scopeSummary} (Est: R${total.toLocaleString('en-ZA')})`);
    setIsBookingModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 relative font-sans">
      
      {/* Header */}
      <Header
        onOpenBooking={handleOpenBooking}
        onOpenAudit={handleOpenAudit}
        onOpenQuoteBuilder={handleOpenQuoteBuilder}
      />

      {/* Main Content Sections */}
      <main id="main" className="flex-1">
        {/* 1. Hero Section with Interactive Mogalakwena Map */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenAudit={handleOpenAudit}
          onScrollToPackages={handleScrollToPackages}
        />

        {/* 2. Proof / Gap Scan & Interactive Self-Assessment */}
        <GapScanProof
          onOpenBooking={handleOpenBooking}
        />

        {/* 3. The 8-Stop Route Explainer (Registration to Revenue) */}
        <RouteExplainer
          onOpenBooking={handleOpenBooking}
        />

        {/* 4. The 6 Core Divisions (Catalogue) */}
        <DivisionsSection
          onOpenBooking={handleOpenBooking}
          onOpenQuoteBuilder={handleOpenQuoteBuilder}
        />

        {/* 5. 14 Packages Ladder & Features */}
        <PackagesSection
          onOpenBooking={handleOpenBooking}
          onOpenQuoteBuilder={handleOpenQuoteBuilder}
        />

        {/* 6. Live Quotation & Custom Add-on Scope Calculator */}
        <QuotationCalculator
          initialPackageId={calculatorPackageId}
          onOpenBookingWithScope={handleOpenBookingWithScope}
        />

        {/* 7. Dedicated Booking System & Calendar */}
        <BookingSystem
          initialType={bookingConsultationType}
          initialPackageId={bookingPackageId}
        />

        {/* 8. Client Testimonials & Authentic Case Studies */}
        <TestimonialsSection
          onOpenBooking={handleOpenBooking}
        />

        {/* 9. Target Sectors Spotlight */}
        <SectorsSection
          onOpenBooking={handleOpenBooking}
        />

        {/* 10. Division 6: n8n Workflow Automation Engine */}
        <AutomationSpotlight
          onOpenBooking={handleOpenBooking}
        />

        {/* 11. Frequently Asked Questions */}
        <FaqSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenBooking={handleOpenBooking}
        onOpenAudit={handleOpenAudit}
      />

      {/* Floating Action Buttons for Mobile & Desktop */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
        <button
          onClick={() => handleOpenBooking('Quick Consultation Request')}
          className="p-3.5 bg-slate-900 hover:bg-indigo-600 text-white rounded-full shadow-lg border border-slate-700/60 flex items-center gap-2 group transition-all transform hover:scale-105 cursor-pointer"
          title="Schedule an Appointment"
        >
          <Calendar className="w-5 h-5 text-indigo-400" />
          <span className="hidden sm:inline font-mono text-xs font-semibold uppercase tracking-wider pr-1">
            Book Appointment
          </span>
        </button>

        <a
          href={`https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent("Hi Oxtailer Crafts, I'd like a free consultation on registration, marketing & compliance.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg border border-emerald-400/40 flex items-center gap-2 group transition-all transform hover:scale-105"
          title="Chat on WhatsApp"
        >
          <MessageSquare className="w-5 h-5" />
          <span className="hidden sm:inline font-mono text-xs font-semibold uppercase tracking-wider pr-1">
            WhatsApp Us
          </span>
        </a>
      </div>

      {/* Modals */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialType={bookingConsultationType}
        initialPackageId={bookingPackageId}
      />

      <AuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
        onOpenBooking={handleOpenBooking}
      />

    </div>
  );
}
