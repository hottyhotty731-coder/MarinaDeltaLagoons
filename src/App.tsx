import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import ChaletDetails from './sections/ChaletDetails';
import Amenities from './sections/Amenities';
import Gallery from './sections/Gallery';
import Reviews from './sections/Reviews';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from './contexts/LanguageContext';

export default function App() {
  const { t } = useLanguage();

  return (
    <div className="font-sans text-navy bg-sand-light min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        <ChaletDetails />
        <Amenities />
        <Gallery />
        <Reviews />
        <FAQ />
        <CTA />
        <Contact />
      </main>

      <Footer />

      <a 
        href="https://wa.me/201555770147" 
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[0_0_25px_rgba(37,211,102,0.6)] transition-all duration-300 flex items-center justify-center group overflow-hidden"
        aria-label="Contact on WhatsApp"
      >
        <div className="absolute inset-0 bg-white/20 scale-0 rounded-full group-hover:scale-150 transition-transform duration-700 ease-out z-0"></div>
        <MessageCircle size={28} className="relative z-10" />
        <span className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-75"></span>
        <span className="absolute rtl:left-full rtl:right-auto rtl:ml-4 rtl:mr-0 ltr:right-full ltr:mr-4 bg-white text-navy font-bold text-xs px-3 py-1.5 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          {t('app.chat')}
        </span>
      </a>

      <a 
        href="#faq"
        className="fixed bottom-6 left-6 z-50 bg-gold text-navy px-5 py-3 rounded-full shadow-2xl hover:scale-105 hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] transition-all duration-300 flex items-center gap-3 group border border-gold-light/50 overflow-hidden"
        aria-label="Check FAQs"
      >
        <div className="absolute inset-0 bg-white/20 scale-0 rounded-full group-hover:scale-150 transition-transform duration-700 ease-out z-0"></div>
        <span className="font-bold text-sm tracking-wide relative z-10">{t('app.faq')}</span>
        <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full bg-navy text-gold font-bold text-sm transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 shadow-inner">
          ?
        </span>
      </a>
    </div>
  );
}
