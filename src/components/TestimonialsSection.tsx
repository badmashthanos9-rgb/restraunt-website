import React from 'react';
import { TESTIMONIALS } from '../data/restaurantData';
import { Star, Quote, MessageSquare } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="relative py-24 bg-[#0A0A0A] border-t border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-2 font-sans">
            <MessageSquare className="w-4 h-4" />
            <span>Critical Acclaim</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light mb-4">
            Voices of <span className="italic text-[#C5A059] font-normal">Gastronomic Authority</span>
          </h2>
          <p className="text-sm text-white/50 font-sans font-light leading-relaxed">
            Reviews from international culinary critics, Michelin inspectors, and valued patrons.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="bg-[#111111] border border-white/5 hover:border-[#C5A059]/30 rounded-2xl p-8 transition-all duration-300 flex flex-col justify-between relative group"
            >
              <Quote className="w-10 h-10 text-[#C5A059]/20 absolute top-6 right-6 pointer-events-none group-hover:text-[#C5A059]/40 transition-colors" />

              <div>
                <div className="flex text-[#C5A059] mb-4">
                  {[...Array(item.stars)].map((_, s) => (
                    <Star key={s} className="w-4 h-4 fill-[#C5A059]" />
                  ))}
                </div>

                <blockquote className="font-serif text-lg text-white font-light italic leading-relaxed mb-6">
                  "{item.quote}"
                </blockquote>
              </div>

              <div className="pt-4 border-t border-white/5 font-sans">
                <p className="font-medium text-white text-sm">{item.author}</p>
                <p className="text-xs text-[#C5A059]">{item.publication}</p>
                <p className="text-[9px] text-white/40 uppercase tracking-[0.2em] mt-0.5">{item.role} ({item.year})</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

