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

export default function App() {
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

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/201555770147" 
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 hover:shadow-[0_0_20px_rgba(37,211,102,0.5)] transition-all duration-300 flex items-center justify-center group"
        aria-label="Contact on WhatsApp"
      >
        <MessageCircle size={28} />
        <span className="absolute right-full mr-4 bg-white text-slate-800 text-sm py-2 px-4 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
          Chat with us
        </span>
      </a>
    </div>
  );
}
