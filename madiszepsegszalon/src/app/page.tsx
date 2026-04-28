import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import HeroSection from '@/app/components/HeroSection';
import ServicesSection from '@/app/components/ServicesSection';
import AboutSection from '@/app/components/AboutSection';
import ReviewsSection from '@/app/components/ReviewsSection';
import GallerySection from '@/app/components/GallerySection';
import BookingCTA from '@/app/components/BookingCTA';
import ContactSection from '@/app/components/ContactSection';
import FAQSection from '@/app/components/FAQSection';
import FloatingPhone from '@/app/components/FloatingPhone';
import ScrollRevealInit from '@/app/components/ScrollRevealInit';

export default function HomePage() {
  return (
    <div className="noise-overlay relative overflow-x-hidden bg-background">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <ReviewsSection />
        <GallerySection />
        <BookingCTA />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingPhone />
      <ScrollRevealInit />
    </div>
  );
}