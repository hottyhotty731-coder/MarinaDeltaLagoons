import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';

const photos = [
  {
    url: "https://i.postimg.cc/Kv9tbDrT/Whats-App-Image-2026-07-28-at-9-52-58-AM.jpg",
    alt: "Chalet Interior View 1",
  },
  {
    url: "https://i.postimg.cc/Gt4dyRNQ/Whats-App-Image-2026-07-28-at-10-04-01-AM.jpg",
    alt: "Chalet Interior View 2",
  },
  {
    url: "https://i.postimg.cc/tgbqmLZY/Whats-App-Image-2026-07-28-at-10-03-54-AM.jpg",
    alt: "Chalet Balcony View 1",
  },
  {
    url: "https://i.postimg.cc/9Q5CrvBv/Whats-App-Image-2026-07-28-at-10-06-32-AM.jpg",
    alt: "Chalet Balcony View 2",
  },
  {
    url: "https://i.postimg.cc/2yXSTGR5/Whats-App-Image-2026-07-30-at-1-57-55-PM.jpg",
    alt: "Chalet View 5",
  },
  {
    url: "https://i.postimg.cc/TYFPDtJk/Whats-App-Image-2026-07-30-at-1-57-55-PM-(1).jpg",
    alt: "Chalet View 6",
  },
  {
    url: "https://i.postimg.cc/HLCsSjKz/Whats-App-Image-2026-07-30-at-1-57-55-PM-(2).jpg",
    alt: "Chalet View 7",
  },
  {
    url: "https://i.postimg.cc/8P215jT2/Whats-App-Image-2026-07-30-at-1-57-55-PM-(3).jpg",
    alt: "Chalet View 8",
  },
  {
    url: "https://i.postimg.cc/T2Sx7p5c/Whats-App-Image-2026-07-30-at-1-57-56-PM.jpg",
    alt: "Chalet View 9",
  },
  {
    url: "https://i.postimg.cc/3RcsccNd/Whats-App-Image-2026-07-30-at-1-57-56-PM-(2).jpg",
    alt: "Chalet View 10",
  },
  {
    url: "https://i.postimg.cc/Y2J94X3n/Whats-App-Image-2026-07-30-at-1-57-56-PM-(3).jpg",
    alt: "Chalet View 11",
  },
  {
    url: "https://i.postimg.cc/8zbP0TV0/Whats-App-Image-2026-07-30-at-1-57-56-PM-(4).jpg",
    alt: "Chalet View 12",
  },
  {
    url: "https://i.postimg.cc/BvYZJNbH/Whats-App-Image-2026-07-30-at-1-57-56-PM-(5).jpg",
    alt: "Chalet View 13",
  }
];

export default function Gallery() {
  const { t } = useLanguage();

  return (
    <section id="gallery" className="py-24 bg-sand/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-px w-8 bg-gold hidden sm:block"></div>
            <span className="uppercase text-gold text-[10px] tracking-[0.4em] font-bold">{t('gallery.title')}</span>
            <div className="h-px w-8 bg-gold hidden sm:block"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-serif text-navy mt-4 mb-6 font-light italic"
          >
            {t('gallery.subtitle')}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[250px] md:auto-rows-[300px]">
          {photos.map((photo, index) => {
            let colSpan = "md:col-span-1";
            let rowSpan = "md:row-span-1";
            
            if (index === 0) {
              colSpan = "md:col-span-2";
              rowSpan = "md:row-span-2";
            } else if (index === 3) {
              colSpan = "md:col-span-1";
              rowSpan = "md:row-span-1"; 
            }
            
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className={`relative rounded-[32px] overflow-hidden group shadow-lg ${colSpan} ${rowSpan}`}
              >
                <img 
                  src={photo.url} 
                  alt={photo.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-navy/10 group-hover:bg-transparent transition-colors duration-500"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
