import { motion } from 'motion/react';
import { Send, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-sand-light relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-4"
            >
              <div className="h-px w-8 bg-gold"></div>
              <span className="uppercase text-gold text-[10px] tracking-[0.4em] font-bold">Get in Touch</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-serif text-navy mt-4 mb-6 font-light italic"
            >
              Plan Your Escape
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-navy/70 mb-12 max-w-md leading-relaxed"
            >
              Our concierge team is available 24/7 to assist with your reservation, special requests, and curated local experiences.
            </motion.p>
            
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start space-x-4"
              >
                <div className="w-12 h-12 bg-sand-light rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="text-navy w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-navy mb-1">Location</h4>
                  <a href="https://maps.app.goo.gl/PaRnbmqwm7VTAHR57?g_st=iw" target="_blank" rel="noreferrer" className="text-slate-600 hover:text-gold transition-colors">
                    Marina Delta Lagoons<br/>North Coast, Egypt
                  </a>
                </div>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start space-x-4"
              >
                <div className="w-12 h-12 bg-sand-light rounded-full flex items-center justify-center shrink-0">
                  <Phone className="text-navy w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-medium text-navy mb-1">Phone & WhatsApp</h4>
                  <a href="tel:+201555770147" className="text-slate-600 hover:text-gold transition-colors">+20 15 55770147</a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Direct Contact Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-white p-8 md:p-12 rounded-[48px] shadow-2xl border border-sand flex flex-col justify-center items-center text-center relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full bg-gold py-2">
              <p className="text-navy text-[10px] uppercase font-bold tracking-widest">Limited Time Discount Sale Active</p>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-serif text-navy mb-6 italic mt-8">Connect With Us Now</h3>
            <p className="text-navy/70 mb-10 max-w-sm">
              Skip the forms. Reach out directly via WhatsApp or Phone for immediate assistance and to claim your discount on Chalet 85/203.
            </p>
            
            <div className="flex flex-col w-full space-y-4">
              <a 
                href="https://wa.me/201555770147" 
                target="_blank" 
                rel="noreferrer"
                className="w-full bg-[#25D366] text-white rounded-full px-6 py-5 text-xs uppercase tracking-widest font-bold hover:bg-[#1EBE5D] transition-colors flex items-center justify-center shadow-lg"
              >
                <svg className="w-5 h-5 mr-3 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Message on WhatsApp
              </a>
              
              <a 
                href="tel:+201555770147" 
                className="w-full bg-navy text-sand rounded-full px-6 py-5 text-xs uppercase tracking-widest font-bold hover:bg-ocean transition-colors flex items-center justify-center shadow-lg"
              >
                <Phone className="w-5 h-5 mr-3" />
                Call +20 15 55770147
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
