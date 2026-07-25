import React, { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/restaurantData';
import { MenuItem } from '../types';
import { Sparkles, Wine, Flame, Eye, Leaf, Award } from 'lucide-react';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onOpenReservation: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectItem, onOpenReservation }) => {
  const [activeCategory, setActiveCategory] = useState<string>('tasting');
  const [dietaryFilter, setDietaryFilter] = useState<string>('all');

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = item.category === activeCategory;
    if (dietaryFilter === 'all') return matchesCategory;
    return matchesCategory && item.dietary.includes(dietaryFilter as any);
  });

  return (
    <section id="menu" className="relative py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-2 font-sans">
            <Award className="w-4 h-4" />
            <span>Haute Cuisine Selection</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light mb-4">
            The Signature <span className="italic text-[#C5A059] font-normal">Gastronomic Menu</span>
          </h2>
          <p className="text-sm text-white/50 font-sans font-light leading-relaxed">
            Every dish at ÉTOILE is a harmonious composition of hyper-seasonal ingredients, crafted with pinpoint culinary mastery.
          </p>
        </div>

        {/* Grand Tasting Menu Banner */}
        <div className="bg-[#111111] border border-[#C5A059]/30 rounded-2xl p-6 sm:p-8 mb-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[radial-gradient(circle_at_center,_rgba(197,160,89,0.12)_0%,transparent_70%)] pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10 font-sans">
            <div className="md:col-span-8">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium bg-[#C5A059]/10 px-3 py-1 rounded-full border border-[#C5A059]/20">
                L'ÉTOILE GRAND ODYSSEY • 9-COURSES
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mt-3 mb-2">
                Executive Chef's 9-Course Tasting Journey
              </h3>
              <p className="text-xs sm:text-sm text-white/60 font-light leading-relaxed mb-4">
                Includes Oscietra Caviar, Brittany Blue Lobster, Grade A5 Miyazaki Wagyu BMS 12, and Valrhona Gold Leaf Chocolate Sphere. Optional Grand Cru Sommelier pairing available.
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-white/50">
                <span className="text-[#C5A059] font-semibold text-lg">$395 per guest</span>
                <span className="self-center">•</span>
                <span className="self-center">Duration ~ 3 Hours</span>
                <span className="self-center">•</span>
                <span className="self-center">Grand Cru Pairing +$275</span>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-start md:justify-end">
              <button
                onClick={onOpenReservation}
                className="w-full sm:w-auto px-6 py-3.5 border border-[#C5A059]/40 bg-[#C5A059] text-black font-semibold text-xs tracking-[0.2em] uppercase hover:bg-white transition-all shadow-lg shadow-[#C5A059]/15"
              >
                Reserve Tasting Odyssey
              </button>
            </div>
          </div>
        </div>

        {/* Category Navigation Tabs */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none font-sans">
          {MENU_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-black font-semibold shadow-lg shadow-[#C5A059]/20'
                  : 'bg-[#111111] text-white/50 hover:text-white border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dietary Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 text-xs text-white/40 font-sans">
          <span className="mr-2 uppercase tracking-[0.2em] text-[10px]">Filter Dietary:</span>
          {[
            { id: 'all', label: 'All Items' },
            { id: 'chef-signature', label: "Chef's Signature 🌟" },
            { id: 'gluten-free', label: 'Gluten-Free' },
            { id: 'vegetarian', label: 'Vegetarian' }
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setDietaryFilter(filter.id)}
              className={`px-3 py-1 rounded-full border text-[10px] uppercase tracking-wider transition-colors ${
                dietaryFilter === filter.id
                  ? 'border-[#C5A059] bg-[#C5A059]/10 text-[#C5A059] font-medium'
                  : 'border-white/5 text-white/40 hover:border-white/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="bg-[#111111] border border-white/5 hover:border-[#C5A059]/40 rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-52 w-full overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-80" />
                  
                  {item.dietary.includes('chef-signature') && (
                    <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.2em] bg-[#C5A059] text-black font-semibold px-2.5 py-1 rounded-full shadow-lg font-sans">
                      Signature
                    </span>
                  )}

                  <span className="absolute bottom-3 right-3 text-lg font-serif text-[#C5A059] font-normal bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-[#C5A059]/20">
                    {item.currency}{item.price}
                  </span>
                </div>

                {/* Body Details */}
                <div className="p-6 space-y-3">
                  {item.frenchName && (
                    <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-medium font-sans">
                      {item.frenchName}
                    </p>
                  )}
                  <h4 className="font-serif text-xl text-white font-normal group-hover:text-[#C5A059] transition-colors">
                    {item.name}
                  </h4>
                  <p className="text-xs text-white/50 font-sans font-light line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-0 border-t border-white/5 flex items-center justify-between text-xs text-white/40 font-sans">
                <div className="flex items-center gap-1.5 text-[#C5A059]">
                  <Wine className="w-3.5 h-3.5" />
                  <span className="text-[10px] truncate max-w-[180px]">{item.pairing || "Sommelier Curated"}</span>
                </div>

                <span className="text-[10px] uppercase tracking-[0.2em] text-[#C5A059] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  <span>View Details</span>
                  <Eye className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-[#111111] border border-white/5 rounded-xl font-sans">
            <p className="text-sm text-white/50">No culinary items matched the selected filter.</p>
            <button
              onClick={() => setDietaryFilter('all')}
              className="mt-3 text-xs text-[#C5A059] underline"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

