import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  const navLinks = [
    { name: t('nav.chalet'), href: '#chalet' },
    { name: t('nav.amenities'), href: '#amenities' },
    { name: t('nav.gallery'), href: '#gallery' },
    { name: t('nav.reviews'), href: '#reviews' },
    { name: t('nav.faq'), href: '#faq' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="w-full bg-navy text-sand py-2 text-center">
        <p className="text-[10px] uppercase tracking-widest font-bold">
          Limited Time Offer: Discount Sale Now — <a href="tel:+201555770147" className="text-gold hover:underline">Call +20 15 55770147</a>
        </p>
      </div>
      <div className={`transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${isScrolled ? 'bg-navy' : 'bg-white'}`}>
            <div className={`w-4 h-4 border-2 transform rotate-45 transition-colors duration-300 ${isScrolled ? 'border-white' : 'border-navy'}`}></div>
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tighter uppercase transition-colors duration-300 ${isScrolled ? 'text-navy' : 'text-white'}`}>
            Marina Delta Lagoons
          </span>
        </a>

        <div className="hidden lg:flex items-center gap-6 xl:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-xs uppercase tracking-[0.2em] font-semibold transition-colors duration-300 hover:text-gold ${
                isScrolled ? 'text-navy/70 hover:text-navy' : 'text-white/80 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
          
          <button 
            onClick={toggleLanguage}
            className={`flex items-center gap-2 text-xs uppercase font-bold tracking-widest transition-colors duration-300 hover:text-gold ${
              isScrolled ? 'text-navy' : 'text-white'
            }`}
          >
            <Globe size={16} />
            {language === 'en' ? 'AR' : 'EN'}
          </button>

          <a
            href="https://wa.me/201555770147"
            target="_blank"
            rel="noreferrer"
            className={`relative overflow-hidden px-8 py-3 rounded-full text-xs uppercase tracking-widest font-bold shadow-lg transition-all duration-500 hover:scale-105 active:scale-95 flex items-center justify-center group ${
              isScrolled
                ? 'bg-navy text-white hover:shadow-[0_0_20px_rgba(26,46,68,0.4)]'
                : 'bg-white text-navy hover:shadow-[0_0_20px_rgba(255,255,255,0.4)]'
            }`}
          >
            <div className={`absolute inset-0 scale-0 rounded-full group-hover:scale-150 transition-transform duration-700 ease-out z-0 ${isScrolled ? 'bg-white/10' : 'bg-black/10'}`}></div>
            <span className="relative z-10">{t('nav.book')}</span>
          </a>
        </div>

        <div className="flex items-center gap-4 lg:hidden">
          <button 
            onClick={toggleLanguage}
            className={`flex items-center gap-1 text-xs uppercase font-bold tracking-widest transition-colors duration-300 ${
              isScrolled ? 'text-navy' : 'text-white'
            }`}
          >
            <Globe size={16} />
            {language === 'en' ? 'AR' : 'EN'}
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <X className={isScrolled ? 'text-navy' : 'text-white'} size={24} />
            ) : (
              <Menu className={isScrolled ? 'text-navy' : 'text-white'} size={24} />
            )}
          </button>
        </div>
      </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: '100vh' }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed inset-0 bg-navy z-40 flex flex-col items-center justify-center space-y-8"
          >
            <button
              className="absolute top-6 right-6 text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-white text-2xl font-serif tracking-wide hover:text-gold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="https://wa.me/201555770147"
              target="_blank"
              rel="noreferrer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="mt-8 relative overflow-hidden px-10 py-4 bg-gold text-navy rounded-full text-lg font-medium shadow-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.5)] transition-all duration-500 hover:scale-105 active:scale-95 group flex items-center justify-center"
            >
              <div className="absolute inset-0 bg-white/20 scale-0 rounded-full group-hover:scale-150 transition-transform duration-700 ease-out z-0"></div>
              <span className="relative z-10">{t('nav.book')}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
