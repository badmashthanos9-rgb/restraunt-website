import React from 'react';
import { WINE_ITEMS } from '../data/restaurantData';
import { WineItem } from '../types';
import { Wine, Sparkles, Award, Shield, Check } from 'lucide-react';

interface SommelierVaultProps {
  onSelectWine: (wine: WineItem) => void;
  onOpenSommelier: () => void;
}

export const SommelierVault: React.FC<SommelierVaultProps> = ({ onSelectWine, onOpenSommelier }) => {
  const pairingPackages = [
    {
      name: "The Heritage Pairing",
      price: "$195 / guest",
      description: "6 curated glasses highlighting premier cru vineyards of Burgundy, Bordeaux, and Champagne.",
      features: ["Sommelier introduction", "Classic regional pairings", "Curated dessert nectar"]
    },
    {
      name: "The Grand Cru Prestige Allocation",
      price: "$375 / guest",
      description: "Rare allocations featuring aged vintages from top-tier Premier & Grand Cru estates.",
      features: ["Tableside decanting", "Vintage cellar storytelling", "Rare 20-yr Sauternes finish"]
    },
    {
      name: "The Master Sommelier Private Vault",
      price: "$850 / guest",
      description: "Exclusive access to legendary rare vintage bottles personally selected by Jean-Luc Dupuis.",
      features: ["Private cellar tour", "Iconic Romanée-Conti & Margaux", "Custom commemorative bottle list"]
    }
  ];

  return (
    <section id="wine-cellar" className="relative py-24 bg-[#0A0A0A] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-2 font-sans">
            <Wine className="w-4 h-4" />
            <span>Grand Cru Cellar</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light mb-4">
            The Sommelier's <span className="italic text-[#C5A059] font-normal">Private Vault</span>
          </h2>
          <p className="text-sm text-white/50 font-sans font-light leading-relaxed">
            Preserving over 3,500 historic allocations in our subterranean mahogany cellars, under strict climate and humidity control.
          </p>
        </div>

        {/* Featured Wine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {WINE_ITEMS.map((wine) => (
            <div
              key={wine.id}
              onClick={() => onSelectWine(wine)}
              className="bg-[#111111] border border-white/5 hover:border-[#C5A059]/40 rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer group flex flex-col justify-between"
            >
              <div>
                <div className="relative h-60 w-full overflow-hidden">
                  <img
                    src={wine.image}
                    alt={wine.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.2em] bg-black/80 text-[#C5A059] px-3 py-1 rounded-full border border-[#C5A059]/20 font-sans">
                    {wine.vintage} Vintage
                  </span>
                </div>

                <div className="p-6 space-y-2">
                  <p className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-medium font-sans">
                    {wine.region}
                  </p>
                  <h3 className="font-serif text-xl text-white font-normal group-hover:text-[#C5A059] transition-colors">
                    {wine.name}
                  </h3>
                  <p className="text-xs text-white/50 font-sans font-light line-clamp-3 leading-relaxed">
                    {wine.description}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-white/5 mt-4 font-sans">
                <div>
                  <p className="text-[9px] text-white/40 uppercase tracking-[0.2em]">Bottle Allocation</p>
                  <p className="font-serif text-xl text-[#C5A059] font-normal">${wine.bottlePrice}</p>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenSommelier();
                  }}
                  className="px-3 py-1.5 rounded-full border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059] hover:text-black text-[10px] font-medium tracking-[0.2em] uppercase transition-colors"
                >
                  Ask Pairing
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Pairing Experience Packages */}
        <div className="bg-[#111111] border border-white/5 rounded-2xl p-8 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#C5A059] font-medium font-sans">
              CURATED TASTING EXPERIENCES
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-light mt-2">
              Wine Pairing Collections
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 font-sans">
            {pairingPackages.map((pkg, i) => (
              <div
                key={i}
                className="bg-black/40 border border-white/5 hover:border-[#C5A059]/30 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <h4 className="font-serif text-xl text-white font-normal mb-1">{pkg.name}</h4>
                  <p className="text-lg font-serif text-[#C5A059] font-normal mb-3">{pkg.price}</p>
                  <p className="text-xs text-white/50 font-light mb-4 leading-relaxed">{pkg.description}</p>
                  <ul className="space-y-2 mb-6 text-xs text-white/70">
                    {pkg.features.map((feat, f) => (
                      <li key={f} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onOpenSommelier}
                  className="w-full py-2.5 rounded-full border border-[#C5A059]/30 text-[#C5A059] hover:bg-[#C5A059] hover:text-black text-[10px] uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Consult Sommelier
                </button>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

