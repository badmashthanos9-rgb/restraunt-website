import React, { useState, useEffect } from 'react';
import { ChevronDown, Calendar, Sparkles, Wine, Star, Clock, MapPin, ShieldCheck } from 'lucide-react';
import heroDishImg from '../assets/images/etoile_hero_dish_1784964673112.jpg';
import heroInteriorImg from '../assets/images/etoile_interior_ambiance_1784964702412.jpg';

interface HeroProps {
  onOpenReservation: () => void;
  onOpenSommelier: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenReservation, onOpenSommelier }) => {
  const images = [
    heroDishImg,
    heroInteriorImg,
    "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=1920",
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&q=80&w=1920"
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % images.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-36 pb-12 overflow-hidden bg-[#0A0A0A]">
      {/* Background Images Carousel */}
      {images.map((img, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-50 scale-105 transition-transform duration-10000 ease-linear' : 'opacity-0 scale-100'
          }`}
        >
          <img
            src={img}
            alt="ÉTOILE Michelin Gastronomy"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        </div>
      ))}

      {/* Dark Vignette Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/70 to-black/80" />

      {/* Radial Gold Glow in background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,_rgba(197,160,89,0.12)_0%,transparent_70%)] pointer-events-none animate-gold-pulse" />

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center my-auto flex flex-col items-center">
        {/* Top Michelin Badge */}
        <span className="text-[#C5A059] text-xs uppercase tracking-[0.5em] mb-6 font-sans">
          Haute Cuisine Parisienne
        </span>

        {/* Main Title */}
        <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.92] font-light mb-8 italic text-white tracking-tight">
          A Symphony <br />
          <span className="not-italic font-normal text-white">of Senses</span>
        </h1>

        {/* Subtitle */}
        <p className="max-w-md text-white/50 leading-relaxed font-sans text-sm sm:text-base mb-10 tracking-wide">
          Led by Michelin-starred Chef Julien Laurent, ÉTOILE redefines the boundaries of modern gastronomy through ancestral techniques and seasonal alchemy.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md font-sans">
          <button
            onClick={onOpenReservation}
            className="w-full sm:w-auto px-8 py-3.5 border border-[#C5A059]/40 bg-[#C5A059] text-black font-semibold text-[10px] tracking-[0.25em] uppercase hover:bg-white hover:border-white transition-all duration-300 shadow-xl shadow-[#C5A059]/20 flex items-center justify-center gap-2 transform active:scale-95"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Book a Table</span>
          </button>

          <a
            href="#menu"
            className="w-full sm:w-auto px-8 py-3.5 border border-white/10 bg-black/40 backdrop-blur-md text-white/80 hover:border-[#C5A059] hover:text-[#C5A059] font-medium text-[10px] tracking-[0.25em] uppercase transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Explore Menu</span>
          </a>

          <button
            onClick={onOpenSommelier}
            className="w-full sm:w-auto px-6 py-3.5 border border-[#C5A059]/30 bg-[#111111]/80 text-[#C5A059] hover:bg-[#C5A059] hover:text-black font-medium text-[10px] tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2"
          >
            <Wine className="w-3.5 h-3.5" />
            <span>AI Sommelier</span>
          </button>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="relative z-10 flex justify-center gap-2 my-6">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={`h-[2px] transition-all duration-500 ${
              i === currentSlide ? 'w-8 bg-[#C5A059]' : 'w-2 bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Bottom Info Bar */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 w-full">
        <div className="bg-[#111111] border border-white/5 rounded-xl p-4 sm:p-6 grid grid-cols-2 md:grid-cols-4 gap-4 divide-y md:divide-y-0 md:divide-x divide-white/5 text-xs font-sans">
          <div className="flex items-center gap-3 p-2">
            <Clock className="w-4 h-4 text-[#C5A059] shrink-0" />
            <div>
              <p className="text-white/30 uppercase tracking-[0.2em] text-[9px]">Service Hours</p>
              <p className="text-xs text-white font-sans">Tue — Sun | 19:00 - 23:30</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 pt-3 md:pt-2">
            <MapPin className="w-4 h-4 text-[#C5A059] shrink-0" />
            <div>
              <p className="text-white/30 uppercase tracking-[0.2em] text-[9px]">Location</p>
              <p className="text-xs text-white font-sans">740 Fifth Ave, Manhattan</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 pt-3 md:pt-2">
            <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
            <div>
              <p className="text-white/30 uppercase tracking-[0.2em] text-[9px]">Dress Code</p>
              <p className="text-xs text-white font-sans">Smart Elegant</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-2 pt-3 md:pt-2">
            <Star className="w-4 h-4 text-[#C5A059] shrink-0 fill-[#C5A059]" />
            <div>
              <p className="text-white/30 uppercase tracking-[0.2em] text-[9px]">Accolades</p>
              <p className="text-xs text-[#C5A059] font-sans">3 Michelin Stars • #3 World</p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#awards"
          className="flex flex-col items-center gap-1 text-white/30 hover:text-[#C5A059] text-[9px] uppercase tracking-[0.3em] mt-6 transition-colors duration-300 font-sans"
        >
          <span>Scroll To Discover</span>
          <ChevronDown className="w-4 h-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
};

