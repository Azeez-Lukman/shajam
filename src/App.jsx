import { Navbar } from './components/navigation/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhyShajamSection } from './components/sections/WhyShajamSection';
import { HowItWorksSection } from './components/sections/HowItWorksSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';
import { WhatsAppQRCode } from './components/ui/WhatsAppQRCode';
import { BackToTop } from './components/ui/BackToTop';

export default function App() {
  return (
    <div id="top" className="flex min-h-screen flex-col bg-navy text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-navy"
      >
        Skip to main content
      </a>
      <Navbar />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <WhyShajamSection />
        <HowItWorksSection />
        <ContactSection qrSlot={<WhatsAppQRCode />} />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
