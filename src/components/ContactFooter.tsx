import React, { useState } from 'react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { Mail, Phone, MapPin, Send, ArrowUp, Instagram, Facebook, Award, Sparkles, Check } from 'lucide-react';

export const ContactFooter: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const [eventForm, setEventForm] = useState({
    name: '',
    email: '',
    date: '',
    eventType: 'Private Gala Buyout',
    guests: '20',
    message: ''
  });
  const [eventSubmitted, setEventSubmitted] = useState(false);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSubscribed(false), 4000);
  };

  const handleEventSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/private-events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventForm)
      });
      setEventSubmitted(true);
    } catch (err) {
      setEventSubmitted(true);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#0A0A0A] border-t border-white/5 text-xs text-white/50 relative pt-20 pb-12 overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Private Event Inquiry & Newsletter Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start pb-16 border-b border-white/5">
          
          {/* Private Event Form */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-medium">
                EXCLUSIVE CELEBRATIONS
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-light mt-1">
                Private Dining & Venue Buyouts
              </h3>
              <p className="text-xs text-white/50 mt-1 font-light">
                Inquire for intimate private dining chambers or full multi-salon buyouts for corporate galas and wedding receptions.
              </p>
            </div>

            {eventSubmitted ? (
              <div className="p-6 bg-black/40 border border-[#C5A059]/40 rounded-xl text-center space-y-2">
                <Check className="w-8 h-8 text-[#C5A059] mx-auto" />
                <p className="font-serif text-xl text-white font-normal">Inquiry Dispatched</p>
                <p className="text-xs text-white/50">
                  Our Private Event Concierge will contact you within 24 hours to review your requirements.
                </p>
              </div>
            ) : (
              <form onSubmit={handleEventSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Your Name *"
                    required
                    value={eventForm.name}
                    onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-white/10 rounded-xl text-white focus:border-[#C5A059] focus:outline-none text-xs"
                  />
                  <input
                    type="email"
                    placeholder="Email Address *"
                    required
                    value={eventForm.email}
                    onChange={(e) => setEventForm({ ...eventForm, email: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-white/10 rounded-xl text-white focus:border-[#C5A059] focus:outline-none text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <input
                    type="date"
                    required
                    value={eventForm.date}
                    onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-white/10 rounded-xl text-white focus:border-[#C5A059] focus:outline-none text-xs"
                  />
                  <select
                    value={eventForm.eventType}
                    onChange={(e) => setEventForm({ ...eventForm, eventType: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-white/10 rounded-xl text-white focus:border-[#C5A059] focus:outline-none text-xs"
                  >
                    <option value="Private Gala Buyout">Private Gala Buyout</option>
                    <option value="Cellar Vault Intimate Dinner">Cellar Vault Dinner</option>
                    <option value="Wedding Reception">Wedding Reception</option>
                    <option value="Executive Corporate Gala">Executive Corporate Gala</option>
                  </select>
                  <input
                    type="number"
                    placeholder="Approx. Guests"
                    value={eventForm.guests}
                    onChange={(e) => setEventForm({ ...eventForm, guests: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-white/10 rounded-xl text-white focus:border-[#C5A059] focus:outline-none text-xs"
                  />
                </div>

                <textarea
                  rows={2}
                  placeholder="Tell us about your event vision, special wine requests, or audio-visual needs..."
                  value={eventForm.message}
                  onChange={(e) => setEventForm({ ...eventForm, message: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#0A0A0A] border border-white/10 rounded-xl text-white focus:border-[#C5A059] focus:outline-none text-xs"
                />

                <button
                  type="submit"
                  className="w-full py-3 rounded-full border border-[#C5A059]/40 bg-[#C5A059] text-black font-semibold text-[10px] uppercase tracking-[0.25em] hover:bg-white hover:border-white transition-all"
                >
                  Submit Private Event Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 bg-[#111111] border border-white/5 rounded-2xl space-y-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-medium">
                HERITAGE GAZETTE
              </span>
              <h4 className="font-serif text-2xl text-white font-light">
                Subscribe to L'Étoile Gazette
              </h4>
              <p className="text-xs text-white/50 font-light leading-relaxed">
                Receive private invitations to seasonal tasting launches, Master Sommelier cellar releases, and guest chef collaborations.
              </p>

              {newsletterSubscribed ? (
                <div className="p-3 bg-[#C5A059]/10 border border-[#C5A059] text-[#C5A059] rounded-xl text-center text-xs font-medium">
                  ✨ Welcome to L'Étoile Private Gazette.
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email..."
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 bg-[#C5A059] text-black rounded-xl font-semibold text-xs uppercase tracking-wider hover:bg-white transition-colors"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            {/* Quick Contact Specs */}
            <div className="p-6 bg-[#111111] border border-white/5 rounded-2xl space-y-3">
              <p className="text-[#C5A059] font-medium uppercase tracking-[0.25em] text-[9px]">Concierge Desk</p>
              <p className="text-white flex items-center gap-2"><Phone className="w-4 h-4 text-[#C5A059]" /> {RESTAURANT_INFO.phone}</p>
              <p className="text-white flex items-center gap-2"><Mail className="w-4 h-4 text-[#C5A059]" /> {RESTAURANT_INFO.email}</p>
              <p className="text-white flex items-center gap-2"><MapPin className="w-4 h-4 text-[#C5A059]" /> {RESTAURANT_INFO.address}</p>
            </div>
          </div>

        </div>

        {/* Footer Navigation & Brand Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start">
            <span className="font-serif text-2xl font-normal tracking-[0.3em] text-[#C5A059]">
              ÉTOILE
            </span>
            <span className="text-[9px] uppercase tracking-[0.4em] text-white/40 mt-0.5">
              Three Michelin Stars • New York
            </span>
          </div>

          <div className="flex items-center gap-6 text-[10px] uppercase tracking-[0.2em] text-white/60">
            <a href="#menu" className="hover:text-[#C5A059] transition-colors">Menu</a>
            <a href="#experience" className="hover:text-[#C5A059] transition-colors">Reservations</a>
            <a href="#chef" className="hover:text-[#C5A059] transition-colors">The Chef</a>
            <a href="#wine-cellar" className="hover:text-[#C5A059] transition-colors">Wine Cellar</a>
            <a href="#gallery" className="hover:text-[#C5A059] transition-colors">Gallery</a>
          </div>

          <div className="flex items-center gap-3">
            <a href="#" className="p-2.5 rounded-full border border-white/10 hover:border-[#C5A059] text-white hover:text-[#C5A059] transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="#" className="p-2.5 rounded-full border border-white/10 hover:border-[#C5A059] text-white hover:text-[#C5A059] transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              title="Back to Top"
              className="p-2.5 rounded-full bg-[#111111] border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059] hover:text-black transition-all"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom Rights */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] uppercase tracking-wider text-white/40 gap-2">
          <p>© 2026 ÉTOILE Haute Gastronomie. All Rights Reserved.</p>
          <div className="flex items-center gap-4 text-[9px]">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Dress Code Policy</span>
          </div>
        </div>

      </div>
    </footer>
  );
};

