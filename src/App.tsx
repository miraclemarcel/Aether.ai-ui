import { useState, useEffect } from 'react';
import GlowBg from './components/GlowBg';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedBy from './components/TrustedBy';
import AboutUs from './components/AboutUs';
import MissionVision from './components/MissionVision';
import Products from './components/Products';
import WhyChooseUs from './components/WhyChooseUs';
import BentoFeatures from './components/BentoFeatures';
import TimelineProcess from './components/TimelineProcess';
import DashboardShowcase from './components/DashboardShowcase';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Handle syncing theme state with document.documentElement
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-[#030303] dark:text-gray-100 transition-colors duration-500 relative selection:bg-cyan-500/30 selection:text-white">
      {/* Immersive background decoration layer */}
      <GlowBg />

      {/* 1. Header Navigation Bar */}
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      {/* Main Container Core */}
      <main className="relative z-10">
        {/* 2. Hero Presentation Deck */}
        <Hero />

        {/* 3. Infinite loop client marquee */}
        <TrustedBy />

        {/* 4. Innovation split layer */}
        <AboutUs />

        {/* 5. Purpose Glass decks */}
        <MissionVision />

        {/* 6. Products & Services block (10 elements) */}
        <Products />

        {/* 7. Real-Time Telemetry estimation & Auditing statistics */}
        <WhyChooseUs />

        {/* 8. Asymmetric Hardware Core Bento */}
        <BentoFeatures />

        {/* 9. Sequential Handshake timelines */}
        <TimelineProcess />

        {/* 10. Showcase live tab previews */}
        <DashboardShowcase />

        {/* 11. Testimonials validations */}
        <Testimonials />

        {/* 12. Tomorrow newsletter gateway */}
        <Newsletter />

        {/* 13. Direct communications grid */}
        <Contact />
      </main>

      {/* 14. Luxury system Status Footer */}
      <Footer />
    </div>
  );
}
