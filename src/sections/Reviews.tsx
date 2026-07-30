import { motion } from 'motion/react';
import { reviews } from '../data/mockData';
import { Star, Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { useLanguage } from '../contexts/LanguageContext';

export default function Reviews() {
  const { t } = useLanguage();

  return (
    <section id="reviews" className="py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-px w-8 bg-gold hidden sm:block"></div>
            <span className="uppercase text-gold text-[10px] tracking-[0.4em] font-bold">{t('reviews.title')}</span>
            <div className="h-px w-8 bg-gold hidden sm:block"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-serif text-navy mt-4 mb-4 font-light italic"
          >
            {t('reviews.subtitle')}
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: {
                slidesPerView: 2,
              },
              1024: {
                slidesPerView: 3,
              },
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            className="pb-16"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <div className="bg-white p-8 rounded-[32px] h-full border border-sand/50 shadow-xl flex flex-col relative mt-8">
                  <div className="absolute -top-6 left-8 rtl:right-8 rtl:left-auto bg-navy w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                    <Quote className="text-sand-light w-5 h-5 fill-sand-light" />
                  </div>
                  
                  <div className="flex text-gold mb-6 mt-4">
                    {[...Array(Math.floor(review.rating))].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-gold" />
                    ))}
                  </div>
                  
                  <p className="text-navy/70 mb-8 italic flex-grow leading-relaxed">
                    "{review.review}"
                  </p>
                  
                  <div className="flex items-center space-x-4 border-t border-sand/30 pt-6">
                    <div>
                      <h4 className="font-serif font-medium text-navy text-lg">{review.name}</h4>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
