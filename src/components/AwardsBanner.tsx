import React from 'react';
import { PRESS_AWARDS } from '../data/restaurantData';

export const AwardsBanner: React.FC = () => {
  return (
    <section id="awards" className="relative py-16 bg-[#0A0A0A] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <p className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-2 font-sans">
            Global Acclaim & Recognition
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-white font-light tracking-wide">
            Awarded Highest Distinctions in <span className="italic font-normal text-[#C5A059]">World Gastronomy</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRESS_AWARDS.map((award, idx) => (
            <div
              key={idx}
              className="bg-[#111111] border border-white/5 hover:border-[#C5A059]/40 rounded-xl p-6 transition-all duration-300 transform hover:-translate-y-1 group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#C5A059]/5 rounded-bl-full pointer-events-none group-hover:bg-[#C5A059]/12 transition-all duration-500" />
              <div className="text-3xl mb-3">{award.badge}</div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] font-bold mb-1 font-sans">
                {award.organization} ({award.year})
              </p>
              <h3 className="font-serif text-xl text-white font-normal mb-1 group-hover:text-[#C5A059] transition-colors">
                {award.title}
              </h3>
              <p className="text-xs text-white/50 font-sans font-light leading-relaxed">
                {award.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

