import { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { chaletDetails } from '../data/mockData';
import { MapPin, Play, Pause, Volume2, VolumeX } from 'lucide-react';

function VideoCard({ src, label }: { src: string; label: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;
    video.playsInline = true;

    const playVideo = async () => {
      try {
        await video.play();
        setIsPlaying(true);
      } catch (err) {
        console.log("Autoplay blocked or waiting for user interaction:", err);
        setIsPlaying(false);
      }
    };

    playVideo();
  }, [src]);

  const togglePlay = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const video = videoRef.current;
    if (!video) return;
    
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    videoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  return (
    <div 
      className="w-full h-[360px] sm:h-[460px] md:h-[520px] relative rounded-[24px] sm:rounded-[36px] overflow-hidden shadow-[0_15px_30px_-10px_rgba(0,0,0,0.25)] border-[4px] sm:border-[6px] border-white bg-black flex items-center justify-center group cursor-pointer select-none"
      onClick={togglePlay}
    >
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setHasError(true)}
        className="w-full h-full object-cover pointer-events-none"
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Label Badge */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest text-navy shadow-lg z-10">
        {label}
      </div>

      {/* Mute/Unmute Quick Toggle */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 backdrop-blur-sm text-white p-2 rounded-full transition-transform hover:scale-110 z-20"
        title={isMuted ? "Unmute" : "Mute"}
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-gold" />}
      </button>

      {/* Play/Pause Overlay Indicator when paused or on hover */}
      {!isPlaying && !hasError && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity z-10">
          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl backdrop-blur-sm text-navy animate-pulse">
            <Play className="w-7 h-7 fill-navy ml-1" />
          </div>
        </div>
      )}

      {hasError && (
        <div className="absolute inset-0 bg-slate-900/90 text-white flex flex-col items-center justify-center p-6 text-center z-10">
          <p className="text-xs font-semibold mb-2">Unable to load video</p>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setHasError(false);
              if (videoRef.current) {
                videoRef.current.load();
                videoRef.current.play().catch(() => {});
              }
            }}
            className="text-[10px] uppercase font-bold text-gold underline tracking-widest mt-2"
          >
            Retry Loading
          </button>
        </div>
      )}
    </div>
  );
}

export default function ChaletDetails() {
  return (
    <section id="chalet" className="py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="h-px w-8 bg-gold hidden sm:block"></div>
            <span className="uppercase text-gold text-[10px] tracking-[0.4em] font-bold">The Experience</span>
            <div className="h-px w-8 bg-gold hidden sm:block"></div>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-[56px] font-serif text-navy mt-4 mb-6 font-light italic"
          >
            {chaletDetails.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-navy/70 leading-relaxed"
          >
            {chaletDetails.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Video / Image Showcase */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full"
          >
            <div className="grid grid-cols-2 gap-3 sm:gap-6 w-full">
              {/* Video 1: Rooms */}
              <VideoCard src="public/chalet-video.40.16 AM.mp4" label="Inside Rooms" />

              {/* Video 2: Balcony View */}
              <VideoCard src="/my-balcony-video.mp4" label="Balcony View" />
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white p-10 rounded-[48px] shadow-xl border border-sand/30 relative">
              <a href="https://maps.app.goo.gl/PaRnbmqwm7VTAHR57?g_st=iw" target="_blank" rel="noreferrer" className="flex items-center text-navy/60 text-[10px] uppercase tracking-widest font-bold mb-8 hover:text-gold transition-colors">
                <MapPin className="w-3 h-3 mr-1 text-gold" />
                {chaletDetails.location}
              </a>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {chaletDetails.features.map((feature, idx) => (
                  <div key={idx} className="flex flex-col">
                    <span className="text-[10px] uppercase tracking-widest text-navy/50 font-bold mb-1">{feature.label}</span>
                    <span className="text-lg font-serif text-navy">{feature.value}</span>
                  </div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2 mb-10">
                {chaletDetails.amenities.map((amenity, i) => (
                  <span key={i} className="text-[10px] uppercase tracking-widest font-bold px-4 py-2 bg-sand-light text-navy rounded-full">
                    {amenity}
                  </span>
                ))}
              </div>
              
              <a href="https://wa.me/201555770147" target="_blank" rel="noreferrer" className="w-full flex items-center justify-center py-4 bg-navy text-sand rounded-full text-xs uppercase tracking-widest font-bold hover:bg-ocean transition-colors duration-300 shadow-lg">
                <svg className="w-4 h-4 mr-2 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Book via WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
