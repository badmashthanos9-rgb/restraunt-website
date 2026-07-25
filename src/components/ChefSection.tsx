import React from 'react';
import chefImg from '../assets/images/etoile_chef_portrait_1784964687244.jpg';
import { Sparkles, Award, Utensils, Compass } from 'lucide-react';

export const ChefSection: React.FC = () => {
  const philosophyPillars = [
    {
      icon: <Sparkles className="w-5 h-5 text-[#C5A059]" />,
      title: "Hyper-Seasonal Terroir",
      description: "Daily forged partnerships with micro-organic farmers, foraging botanists, and deep-sea divers across North America and coastal France."
    },
    {
      icon: <Utensils className="w-5 h-5 text-[#C5A059]" />,
      title: "Molecular & Classic Fusion",
      description: "Mastering classical Escoffier foundations while introducing liquid nitrogen cryo-infusions and vacuum distillation."
    },
    {
      icon: <Compass className="w-5 h-5 text-[#C5A059]" />,
      title: "Sustainable Gastronomy",
      description: "A zero-waste ethos where every botanical stem, fish bone, and fruit rind is transformed into precious garums, elixirs, and reductions."
    }
  ];

  return (
    <section id="chef" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Chef Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/5 shadow-2xl group">
              <img
                src={chefImg}
                alt="Executive Chef Julien Laurent"
                referrerPolicy="no-referrer"
                className="w-full h-[520px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 bg-black/80 backdrop-blur-md rounded-xl border border-[#C5A059]/30">
                <p className="font-serif text-2xl text-white font-normal">Julien Laurent</p>
                <p className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-sans">Chef-Patron & Culinary Architect</p>
              </div>
            </div>

            {/* Decorative Gold Framing */}
            <div className="absolute -top-4 -left-4 w-32 h-32 border-t border-l border-[#C5A059]/40 rounded-tl-2xl pointer-events-none" />
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-b border-r border-[#C5A059]/40 rounded-br-2xl pointer-events-none" />
          </div>

          {/* Text Content Column */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-3 font-sans">
              <Award className="w-4 h-4" />
              <span>Culinary Philosophy</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl text-white font-light leading-tight mb-6">
              "Cooking is not merely sustenance—it is <span className="italic font-normal text-[#C5A059]">emotional architecture</span>."
            </h2>

            <p className="text-sm sm:text-base text-white/60 font-sans font-light leading-relaxed mb-6">
              Born in Lyon and honed in 3-Michelin-starred kitchens across Paris, London, and Tokyo, Chef Julien Laurent brings over two decades of uncompromising mastery to ÉTOILE. His cuisine celebrates raw natural beauty, bringing intense emotional clarity to every course.
            </p>

            <blockquote className="p-6 bg-[#111111] border-l-2 border-[#C5A059] rounded-r-xl mb-8 italic font-serif text-lg text-white/90">
              "At ÉTOILE, every dish tells a story of pristine origin, human passion, and fleeting seasonal perfection. We honor ingredients by pushing them beyond their known boundaries."
            </blockquote>

            {/* Philosophy Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {philosophyPillars.map((pillar, i) => (
                <div key={i} className="p-4 bg-[#111111] border border-white/5 rounded-xl hover:border-[#C5A059]/30 transition-colors">
                  <div className="mb-2">{pillar.icon}</div>
                  <h4 className="font-serif text-base text-white font-normal mb-1">{pillar.title}</h4>
                  <p className="text-xs text-white/40 font-sans font-light leading-relaxed">{pillar.description}</p>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

