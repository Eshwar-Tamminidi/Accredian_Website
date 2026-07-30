'use client';

import { useState } from 'react';
import { ThemeProvider } from '@/components/ThemeProvider';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import StatsBanner from '@/components/StatsBanner';
import ServicesFeatures from '@/components/ServicesFeatures';
import ProgramsGrid from '@/components/ProgramsGrid';
import ClientPartners from '@/components/ClientPartners';
import Testimonials from '@/components/Testimonials';
import LeadModal from '@/components/LeadModal';
import Footer from '@/components/Footer';

export default function Home() {
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  const handleOpenLeadModal = () => setIsLeadModalOpen(true);
  const handleCloseLeadModal = () => setIsLeadModalOpen(false);

  return (
    <ThemeProvider>
      <main className="min-h-screen transition-colors duration-300 flex flex-col selection:bg-brand-500 selection:text-white">
        {/* Responsive Navigation Bar */}
        <Navbar onOpenLeadModal={handleOpenLeadModal} />

        {/* Hero Section */}
        <Hero onOpenLeadModal={handleOpenLeadModal} />

        {/* Impact Stats Banner */}
        <StatsBanner />

        {/* Core Enterprise Features */}
        <ServicesFeatures onOpenLeadModal={handleOpenLeadModal} />

        {/* Curricula & Programs Grid */}
        <ProgramsGrid onOpenLeadModal={handleOpenLeadModal} />

        {/* Corporate Partners & Trust */}
        <ClientPartners />

        {/* Testimonials */}
        <Testimonials />

        {/* Footer */}
        <Footer onOpenLeadModal={handleOpenLeadModal} />

        {/* Lead Capture Modal */}
        <LeadModal isOpen={isLeadModalOpen} onClose={handleCloseLeadModal} />
      </main>
    </ThemeProvider>
  );
}
