/**
 * page.js
 * Main application page — assembles all sections.
 * Uses ToastProvider to enable toast notifications site-wide.
 */

import { ToastProvider } from '@/components/Toast';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import MenuSection from '@/components/MenuSection';
import Location from '@/components/Location';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <ToastProvider>
      {/* Skip to main content — accessibility */}
      <a href="#main-content" className="skip-link">
        Langsung ke konten utama
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <About />
        <MenuSection />
        <Location />
        <ContactSection />
      </main>

      <Footer />
    </ToastProvider>
  );
}
