import { motion } from 'motion/react';
import { amenitiesList } from '../data/mockData';
import { Droplet, Sun, Wifi, Wind, Coffee, Tv, Shield, Car, LucideIcon } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const iconMap: Record<string, LucideIcon> = {
  droplet: Droplet,
  sun: Sun,
  wifi: Wifi,
  wind: Wind,
  coffee: Coffee,
  tv: Tv,
  shield: Shield,
  car: Car,
};

export default function Amenities() {
  const { t, language } = useLanguage();
  return (
    <section id="amenities" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="h-px w-8 bg-gold"></div>
              <span className="uppercase text-gold text-[10px] tracking-[0.4em] font-bold">{t('amenities.subtitle')}</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-[56px] font-serif text-navy mt-4 font-light italic"
            >
              {t('amenities.title')}
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className={`text-navy/70 max-w-md leading-relaxed ${language === 'en' ? 'md:text-right' : 'md:text-left'}`}
          >
            {t('amenities.desc')}
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {amenitiesList.map((amenity, index) => {
            const Icon = iconMap[amenity.icon];
            return (
              <motion.div
                key={amenity.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center p-8 rounded-[32px] bg-sand-light border border-white hover:shadow-2xl hover:bg-white transition-all duration-300 group shadow-sm"
              >
                <div className="w-16 h-16 rounded-full border border-navy/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-gold transition-all duration-300">
                  {Icon && <Icon className="w-6 h-6 text-navy group-hover:text-gold transition-colors" strokeWidth={1.5} />}
                </div>
                <h3 className="text-[10px] uppercase font-bold tracking-widest text-navy">{language === 'en' ? amenity.label : (amenity.arLabel || amenity.label)}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
