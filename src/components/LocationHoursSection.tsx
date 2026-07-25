import React, { useState } from 'react';
import { OPENING_HOURS, RESTAURANT_INFO } from '../data/restaurantData';
import { MapPin, Clock, Phone, Mail, ShieldAlert, Car, Navigation, Sparkles } from 'lucide-react';

export const LocationHoursSection: React.FC = () => {
  const [dressCodeModalOpen, setDressCodeModalOpen] = useState(false);

  return (
    <section id="location" className="relative py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-2 font-sans">
            <MapPin className="w-4 h-4" />
            <span>Upper East Side Manhattan</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light mb-4">
            Sanctuary & <span className="italic text-[#C5A059] font-normal">Opening Hours</span>
          </h2>
          <p className="text-sm text-white/50 font-sans font-light leading-relaxed">
            Situated on prestigious Fifth Avenue, steps from Central Park and the Museum Mile.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Location & Map Card Column */}
          <div className="lg:col-span-7 bg-[#111111] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-white/5 pb-4">
              <div>
                <h3 className="font-serif text-2xl text-white font-normal">{RESTAURANT_INFO.name} Manhattan</h3>
                <p className="text-xs text-white/50 font-sans mt-0.5">{RESTAURANT_INFO.address}</p>
              </div>
              
              <a
                href="https://maps.google.com/?q=740+Fifth+Avenue+New+York+NY"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-full border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059] hover:text-black text-[10px] uppercase font-medium tracking-[0.2em] transition-colors flex items-center gap-1.5 font-sans"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
              </a>
            </div>

            {/* Interactive Map Visual Placeholder */}
            <div className="relative h-72 w-full rounded-xl overflow-hidden border border-white/5 group">
              <iframe
                title="ÉTOILE Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.02271836173!2d-73.97541628459353!3d40.76258897932644!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258f97bf1277f%3A0xb35a0cf786657929!2s740%205th%20Ave%2C%20New%20York%2C%20NY%2010019!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(92%) contrast(83%)' }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 p-3 bg-black/80 backdrop-blur-md rounded-xl border border-[#C5A059]/30 text-xs font-sans">
                <p className="font-serif text-[#C5A059] font-normal">ÉTOILE Private Entrance</p>
                <p className="text-[10px] text-white/50">Valet available at 57th St corner</p>
              </div>
            </div>

            {/* Additional Perks */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-sans">
              <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex items-start gap-3">
                <Car className="w-5 h-5 text-[#C5A059] shrink-0" />
                <div>
                  <h4 className="text-xs uppercase font-medium text-white tracking-wider">Private Valet Parking</h4>
                  <p className="text-[11px] text-white/50 font-light mt-0.5">{RESTAURANT_INFO.valetParking}</p>
                </div>
              </div>

              <div className="p-4 bg-black/40 border border-white/5 rounded-xl flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-[#C5A059] shrink-0" />
                <div>
                  <h4 className="text-xs uppercase font-medium text-white tracking-wider">Smart Elegant Policy</h4>
                  <button
                    onClick={() => setDressCodeModalOpen(true)}
                    className="text-[11px] text-[#C5A059] underline font-medium mt-0.5"
                  >
                    View Dress Code Details
                  </button>
                </div>
              </div>
            </div>

          </div>

          {/* Opening Hours Schedule */}
          <div className="lg:col-span-5 bg-[#111111] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center gap-2 border-b border-white/5 pb-4">
              <Clock className="w-5 h-5 text-[#C5A059]" />
              <h3 className="font-serif text-2xl text-white font-normal">Service Hours</h3>
            </div>

            <div className="divide-y divide-white/5 text-xs font-sans">
              {OPENING_HOURS.map((oh, i) => (
                <div key={i} className="py-3 flex justify-between items-center">
                  <span className="font-medium text-white">{oh.day}</span>
                  <div className="text-right">
                    <p className="text-[#C5A059]">{oh.dinner}</p>
                    {oh.lunch !== "Closed" && <p className="text-[10px] text-white/40">Lunch: {oh.lunch}</p>}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 bg-black/40 border border-[#C5A059]/20 rounded-xl space-y-2 text-xs font-sans">
              <p className="text-[#C5A059] uppercase font-medium text-[9px] tracking-[0.25em]">Direct Concierge Enquiries</p>
              <p className="text-white/70 flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C5A059]" /> {RESTAURANT_INFO.phone}
              </p>
              <p className="text-white/70 flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059]" /> {RESTAURANT_INFO.email}
              </p>
            </div>
          </div>

        </div>

        {/* Dress Code Modal */}
        {dressCodeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="max-w-md w-full bg-[#111111] border border-[#C5A059]/40 rounded-2xl p-6 shadow-2xl space-y-4 text-left font-sans">
              <h3 className="font-serif text-2xl text-white font-normal">ÉTOILE Dress Code Policy</h3>
              <p className="text-xs text-white/60 leading-relaxed font-light">
                To preserve an atmosphere of elevated luxury for all patrons, ÉTOILE enforces a strict <strong>Smart Elegant</strong> dress code:
              </p>
              <ul className="text-xs text-white/50 space-y-2 list-disc list-inside">
                <li>Gentlemen are required to wear tailored jackets or blazers.</li>
                <li>Athletic wear, t-shirts, flip-flops, or casual denim are strictly prohibited.</li>
                <li>Hats and athletic footwear are not permitted inside the Grand Salon.</li>
              </ul>
              <div className="text-right pt-4">
                <button
                  onClick={() => setDressCodeModalOpen(false)}
                  className="px-6 py-2 rounded-full border border-[#C5A059]/30 bg-[#C5A059] text-black font-semibold text-xs uppercase tracking-[0.2em]"
                >
                  Understood
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

