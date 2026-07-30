import { motion } from 'motion/react';
import { reviews } from '../data/mockData';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { useLanguage } from '../contexts/LanguageContext';

export default function Reviews() {
  const { t, language } = useLanguage();

  return (
    <section id="reviews" className="py-24 bg-transparent overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between mb-16">
          <div className="text-center md:text-left rtl:md:text-right mb-6 md:mb-0">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center md:justify-start gap-4 mb-4"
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

          <div className="flex items-center gap-3">
            <button className="reviews-prev-btn w-12 h-12 rounded-full border border-navy/20 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-all shadow-sm cursor-pointer">
              <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
            </button>
            <button className="reviews-next-btn w-12 h-12 rounded-full border border-navy/20 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-all shadow-sm cursor-pointer">
              <ChevronRight className="w-5 h-5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <Swiper
            key={language}
            dir={language === 'ar' ? 'rtl' : 'ltr'}
            modules={[Autoplay, Pagination, Navigation]}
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
            navigation={{
              prevEl: '.reviews-prev-btn',
              nextEl: '.reviews-next-btn',
            }}
            className="pb-16"
          >
            {reviews.map((review) => (
              <SwiperSlide key={review.id} className="h-auto">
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
