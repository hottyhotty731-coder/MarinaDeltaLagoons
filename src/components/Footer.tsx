import { Facebook, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-white text-navy/80 pt-20 pb-10 border-t border-sand/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 border-b border-sand/50 pb-16">
        
        <div className="space-y-6">
          <div className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-navy shrink-0">
              <div className="w-4 h-4 border-2 transform rotate-45 border-white"></div>
            </div>
            <span className="text-2xl font-serif font-bold tracking-tighter uppercase text-navy">
              Marina Delta Lagoons
            </span>
          </div>
          <p className="text-sm leading-relaxed max-w-xs font-sans">
            {t('hero.subtitle')}
          </p>
          <div className="flex space-x-4">
            <a 
              href="https://www.facebook.com/share/1EHcgM2FoL/?mibextid=wwXIfr" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-gold transition-colors flex items-center gap-2 font-medium text-xs tracking-wider uppercase bg-navy/5 px-4 py-2 rounded-full"
            >
              <Facebook size={18} />
              <span>Facebook</span>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-navy font-bold mb-6 uppercase tracking-[0.2em] text-[10px]">{t('footer.explore')}</h4>
          <ul className="space-y-4 text-sm font-sans">
            <li><a href="#chalet" className="hover:text-gold transition-colors">{t('nav.chalet')}</a></li>
            <li><a href="#amenities" className="hover:text-gold transition-colors">{t('nav.amenities')}</a></li>
            <li><a href="#gallery" className="hover:text-gold transition-colors">{t('nav.gallery')}</a></li>
            <li><a href="#reviews" className="hover:text-gold transition-colors">{t('nav.reviews')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-navy font-bold mb-6 uppercase tracking-[0.2em] text-[10px]">{t('footer.contact')}</h4>
          <ul className="space-y-4 text-sm font-sans">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-gold shrink-0 mt-0.5 rtl:ml-3" />
              <div>
                <a 
                  href="https://maps.app.goo.gl/L27GDjXRKJogqGDY7?g_st=iw" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="hover:text-gold transition-colors block"
                >
                  Marina Delta Lagoons, Egypt
                  <span className="block text-[10px] uppercase text-gold font-bold tracking-widest mt-1">View Location on Google Maps →</span>
                </a>
              </div>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-gold shrink-0 rtl:ml-3" />
              <a href="tel:+201555770147" className="hover:text-gold transition-colors">+20 15 55770147</a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-bold tracking-widest uppercase text-navy/50">
        <p>&copy; {new Date().getFullYear()} Marina Delta Lagoons. All rights reserved.</p>
        
        <div className="flex items-center space-x-2 mt-4 md:mt-0">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span>Website Built by:</span>
          <a 
            href="https://built-by-salah.vercel.app/" 
            target="_blank" 
            rel="noreferrer" 
            className="text-navy hover:text-gold transition-colors underline underline-offset-4 lowercase"
          >
            BuiltBySalah
          </a>
        </div>

        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gold transition-colors rtl:ml-6">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
