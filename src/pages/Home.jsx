import React from 'react';
import HeroSection from '../components/HeroSection';
import FeaturedCauses from '../components/FeaturedCauses';
import ProgramCards from '../components/ProgramCards';
import ImpactCounters from '../components/ImpactCounters';
import DonateSection from '../components/DonateSection';
import CsrSection from '../components/CsrSection';
import OurStrength from '../components/OurStrength';
import GallerySection from '../components/GallerySection';
import QuickDonateBar from '../components/QuickDonateBar';
import BankCardsSection from '../components/BankCardsSection';
import RegulatoryCompliance from '../components/RegulatoryCompliance';

export default function Home() {
  return (
    <div className="flex flex-col relative animate-in fade-in duration-500">
      {/* 1. Hero Animated Carousel */}
      <HeroSection />

      {/* 2. Featured Fundraising Campaigns */}
      <FeaturedCauses />

      {/* 3. Numeric Impact Achievements */}
      <ImpactCounters />

      {/* 4. Interactive Program Cards Grid */}
      <ProgramCards />

      {/* 5. Quick Pre-filled Donation Section */}
      <DonateSection />

      {/* 6. CSR Partnerships Info */}
      <CsrSection />

      {/* 7. Corporate Partners - Our Strength Orbiting Logos */}
      <OurStrength />

      {/* 8. Direct Bank Transfer Cards */}
      <BankCardsSection />

      {/* 9. Gallery Preview Section */}
      <GallerySection />

      {/* 10. Regulatory compliance trust badges - Under Surveillance */}
      <RegulatoryCompliance />

      {/* Floating Bottom Quick Donate Bar */}
      <QuickDonateBar />
    </div>
  );
}
