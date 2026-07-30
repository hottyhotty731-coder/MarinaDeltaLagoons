import React, { createContext, useState, useContext, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.chalet': 'The Chalet',
    'nav.amenities': 'Amenities',
    'nav.gallery': 'Gallery',
    'nav.reviews': 'Reviews',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.book': 'Book Now',
    
    'hero.title1': 'Experience the Ultimate',
    'hero.title2': 'Coastal Escape',
    'hero.subtitle': 'Discover a world of luxury and relaxation at Marina Delta Lagoons. Your perfect beach getaway awaits in our premium chalets with breathtaking views and world-class amenities.',
    'hero.claim': 'Claim Discount Now',
    'hero.call': 'Call Us',

    'chalet.label1': 'Inside Rooms',
    'chalet.label2': 'Balcony View',
    'chalet.label3': 'Close to Aqua Park',
    'chalet.title': 'Premium 3-Bedroom Chalet',
    'chalet.subtitle': 'Located in the prestigious Marina Delta Lagoons, this spacious chalet offers everything you need for an unforgettable coastal vacation.',
    'chalet.bed': '3 Bedrooms (2 Master, 1 Kids)',
    'chalet.bath': '2 Bathrooms',
    'chalet.kitchen': 'American Kitchen',
    'chalet.view': 'Full Aqua Park View',
    'chalet.book': 'Book via WhatsApp',

    'amenities.title': 'Resort Amenities',
    'amenities.subtitle': 'Unparalleled Luxury',
    'amenities.desc': 'Every detail is meticulously crafted to ensure your stay is comfortable, indulgent, and unforgettable.',

    'gallery.title': 'Gallery',
    'gallery.subtitle': 'A glimpse into your next vacation',

    'reviews.title': 'Guest Reviews',
    'reviews.subtitle': 'What our guests say about their stay',
    'reviews.rating': 'Overall Rating',

    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Everything you need to know',

    'cta.title1': 'Your Luxury Egyptian',
    'cta.title2': 'Escape Awaits',
    'cta.subtitle': 'Plan Your Trip',
    'cta.desc': 'Book directly with us for exclusive rates, complimentary upgrades, and a seamless arrival experience.',
    'cta.book': 'Book via WhatsApp',

    'contact.title': 'Plan Your Escape',
    'contact.subtitle': 'Get in Touch',
    'contact.desc': 'Our concierge team is available 24/7 to assist with your reservation, special requests, and curated local experiences.',
    'contact.location': 'Location',
    'contact.phone': 'Phone & WhatsApp',
    'contact.sale': 'Limited Time Discount Sale Active',
    'contact.connect': 'Connect With Us Now',
    'contact.connectDesc': 'Skip the forms. Reach out directly via WhatsApp or Phone for immediate assistance and to claim your discount on Chalet 85/203.',
    'contact.msgWa': 'Message on WhatsApp',
    'contact.callNum': 'Call +20 15 55770147',

    'footer.description': 'Experience luxury coastal living at its finest. Your perfect getaway awaits.',
    'footer.explore': 'Explore',
    'footer.contact': 'Contact & Location',
    'footer.rights': 'All rights reserved.',

    'app.chat': 'Chat with us',
    'app.faq': 'Most Asked Questions',
  },
  ar: {
    'nav.home': 'الرئيسية',
    'nav.chalet': 'الشاليه',
    'nav.amenities': 'المرافق',
    'nav.gallery': 'الصور',
    'nav.reviews': 'الآراء',
    'nav.faq': 'الأسئلة الشائعة',
    'nav.contact': 'اتصل بنا',
    'nav.book': 'احجز الآن',

    'hero.title1': 'استمتع بأروع',
    'hero.title2': 'عطلة ساحلية',
    'hero.subtitle': 'اكتشف عالماً من الفخامة والاسترخاء في مارينا دلتا لاجونز. عطلتك المثالية بانتظارك في شاليهاتنا الفاخرة مع إطلالات خلابة ومرافق عالمية المستوى.',
    'hero.claim': 'احصل على خصم الآن',
    'hero.call': 'اتصل بنا',

    'chalet.label1': 'الغرف من الداخل',
    'chalet.label2': 'إطلالة البلكونة',
    'chalet.label3': 'القرب من الأكوا بارك',
    'chalet.title': 'شاليه فاخر بـ 3 غرف نوم',
    'chalet.subtitle': 'يقع في مارينا دلتا لاجونز المرموقة، يقدم هذا الشاليه الفسيح كل ما تحتاجه لقضاء عطلة ساحلية لا تُنسى.',
    'chalet.bed': '3 غرف نوم (2 ماستر، 1 أطفال)',
    'chalet.bath': '2 حمام',
    'chalet.kitchen': 'مطبخ أمريكي',
    'chalet.view': 'إطلالة كاملة على الأكوا بارك',
    'chalet.book': 'احجز عبر واتساب',

    'amenities.title': 'مرافق المنتجع',
    'amenities.subtitle': 'فخامة لا مثيل لها',
    'amenities.desc': 'تم تصميم كل التفاصيل بدقة لضمان أن تكون إقامتك مريحة، ممتعة، ولا تُنسى.',

    'gallery.title': 'الصور',
    'gallery.subtitle': 'لمحة عن عطلتك القادمة',

    'reviews.title': 'آراء الضيوف',
    'reviews.subtitle': 'ماذا يقول ضيوفنا عن إقامتهم',
    'reviews.rating': 'التقييم العام',

    'faq.title': 'الأسئلة الشائعة',
    'faq.subtitle': 'كل ما تحتاج لمعرفته',

    'cta.title1': 'عطلتك الساحرة في مصر',
    'cta.title2': 'بانتظارك',
    'cta.subtitle': 'خطط لرحلتك',
    'cta.desc': 'احجز مباشرة معنا للحصول على أسعار حصرية، ترقيات مجانية، وتجربة وصول سلسة.',
    'cta.book': 'احجز عبر واتساب',

    'contact.title': 'خطط لعطلتك',
    'contact.subtitle': 'تواصل معنا',
    'contact.desc': 'فريق الكونسيرج متاح على مدار الساعة طوال أيام الأسبوع للمساعدة في حجزك، والطلبات الخاصة، والتجارب المحلية المنسقة.',
    'contact.location': 'الموقع',
    'contact.phone': 'الهاتف وواتساب',
    'contact.sale': 'خصم لفترة محدودة متاح الآن',
    'contact.connect': 'تواصل معنا الآن',
    'contact.connectDesc': 'تخطى النماذج. تواصل معنا مباشرة عبر واتساب أو الهاتف للحصول على مساعدة فورية وللمطالبة بخصمك على شاليه 85/203.',
    'contact.msgWa': 'راسلنا على واتساب',
    'contact.callNum': 'اتصل بنا +20 15 55770147',

    'footer.description': 'استمتع بالحياة الساحلية الفاخرة في أبهى صورها. عطلتك المثالية بانتظارك.',
    'footer.explore': 'استكشف',
    'footer.contact': 'الاتصال والموقع',
    'footer.rights': 'جميع الحقوق محفوظة.',

    'app.chat': 'تحدث معنا',
    'app.faq': 'أكثر الأسئلة شيوعاً',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
