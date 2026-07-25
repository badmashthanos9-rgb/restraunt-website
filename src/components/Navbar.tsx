import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Volume2, VolumeX, Calendar, Wine, MapPin, Phone } from 'lucide-react';
import { ambientAudio } from '../lib/ambientAudio';

interface NavbarProps {
  onOpenReservation: () => void;
  onOpenSommelier: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenReservation, onOpenSommelier }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const playing = ambientAudio.toggle();
    setIsAudioPlaying(playing);
  };

  const navLinks = [
    { name: 'Menu', href: '#menu' },
    { name: 'Experience', href: '#experience' },
    { name: 'The Chef', href: '#chef' },
    { name: 'Wine Cellar', href: '#wine-cellar' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Location & Hours', href: '#location' },
  ];

  return (
    <>
      {/* Top Banner Notice */}
      <div className="bg-[#080808] border-b border-white/5 py-2 px-4 text-xs tracking-wider text-center text-white/50 flex justify-center items-center gap-4 flex-wrap font-sans">
        <span className="flex items-center gap-1.5 text-[#C5A059]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Voted #3 in World's 50 Best Restaurants 2025</span>
        </span>
        <span className="hidden md:inline text-white/20">|</span>
        <span className="hidden md:flex items-center gap-1.5">
          <MapPin className="w-3 h-3 text-[#C5A059]" />
          <span>740 Fifth Avenue, Upper East Side, NY</span>
        </span>
        <span className="hidden md:inline text-white/20">|</span>
        <span className="hidden md:flex items-center gap-1.5">
          <Phone className="w-3 h-3 text-[#C5A059]" />
          <span>+1 (212) 555-8800</span>
        </span>
      </div>

      {/* Main Navbar */}
      <header
        className={`fixed top-[33px] left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/5 py-4 shadow-2xl'
            : 'bg-gradient-to-b from-black/90 via-black/50 to-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col group focus:outline-none">
            <span className="font-serif text-2xl sm:text-3xl font-light tracking-[0.4em] text-[#C5A059] transition-all duration-300 group-hover:tracking-[0.45em]">
              ÉTOILE
            </span>
            <span className="text-[9px] uppercase tracking-[0.5em] text-white/40 font-sans font-light">
              Haute Gastronomie
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center space-x-8 font-sans">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[10px] uppercase tracking-[0.25em] text-white/60 hover:text-[#C5A059] transition-colors duration-300 relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C5A059] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Actions Right */}
          <div className="hidden sm:flex items-center space-x-3 font-sans">
            {/* Ambient Soundscape Toggle */}
            <button
              onClick={toggleAudio}
              title={isAudioPlaying ? 'Mute Ambient Soundscape' : 'Enable Ambient Soundscape'}
              className={`p-2 rounded-full border transition-all duration-300 flex items-center gap-2 text-xs ${
                isAudioPlaying
                  ? 'border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059]'
                  : 'border-white/10 text-white/50 hover:border-[#C5A059]/60 hover:text-[#C5A059]'
              }`}
            >
              {isAudioPlaying ? (
                <>
                  <Volume2 className="w-4 h-4 animate-pulse text-[#C5A059]" />
                  <span className="hidden xl:inline text-[9px] tracking-widest uppercase">Ambiance On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-4 h-4" />
                  <span className="hidden xl:inline text-[9px] tracking-widest uppercase">Ambiance</span>
                </>
              )}
            </button>

            {/* AI Sommelier Concierge Trigger */}
            <button
              onClick={onOpenSommelier}
              className="px-4 py-2 rounded-full border border-[#C5A059]/30 bg-[#111111] text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all duration-300 text-[10px] font-medium tracking-[0.2em] uppercase flex items-center gap-1.5 shadow-lg group"
            >
              <Wine className="w-3.5 h-3.5 transition-transform group-hover:scale-110" />
              <span>AI Sommelier</span>
            </button>

            {/* Reservation Button */}
            <button
              onClick={onOpenReservation}
              className="px-6 py-2.5 rounded-full border border-[#C5A059]/40 bg-[#C5A059] text-black font-semibold text-[10px] tracking-[0.2em] uppercase hover:bg-white hover:border-white transition-all duration-300 shadow-lg shadow-[#C5A059]/20 flex items-center gap-2 transform active:scale-95"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book a Table</span>
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={toggleAudio}
              className={`p-2 rounded-full border ${isAudioPlaying ? 'border-[#C5A059] text-[#C5A059]' : 'border-white/10 text-white/50'}`}
            >
              {isAudioPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-white/80 hover:text-[#C5A059] focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-xl flex flex-col justify-between p-8 pt-28 animate-fadeIn sm:hidden">
          <div className="flex flex-col space-y-6 text-center font-sans">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm uppercase tracking-[0.25em] text-white/80 hover:text-[#C5A059] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex flex-col space-y-4 pt-8 border-t border-white/10 font-sans">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSommelier();
              }}
              className="w-full py-3 rounded-full border border-[#C5A059]/30 text-[#C5A059] font-medium text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2"
            >
              <Wine className="w-4 h-4" />
              <span>Consult AI Sommelier</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenReservation();
              }}
              className="w-full py-3.5 rounded-full bg-[#C5A059] text-black font-semibold text-xs tracking-[0.25em] uppercase shadow-lg shadow-[#C5A059]/20 flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Table</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

