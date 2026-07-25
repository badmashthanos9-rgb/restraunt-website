import React from 'react';
import { MenuItem, WineItem } from '../types';
import { X, Sparkles, Wine, Flame, MapPin, CheckCircle } from 'lucide-react';

interface ItemModalProps {
  item: MenuItem | WineItem | null;
  onClose: () => void;
  onOpenSommelier: () => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({ item, onClose, onOpenSommelier }) => {
  if (!item) return null;

  const isMenuItem = 'category' in item;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#111111] border border-[#C5A059]/30 rounded-2xl overflow-hidden shadow-2xl text-left font-sans">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 text-white/50 hover:text-white bg-black/60 hover:bg-black border border-white/10 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header Image */}
        <div className="relative h-64 sm:h-72 w-full overflow-hidden">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
          
          <div className="absolute bottom-4 left-6 right-6">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059] font-medium bg-black/70 px-3 py-1 rounded-full border border-[#C5A059]/20 font-sans">
              {isMenuItem ? (item as MenuItem).frenchName || 'Haute Gastronomie' : `${(item as WineItem).vintage} Vintage`}
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mt-2">
              {item.name}
            </h3>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div>
              <p className="text-[10px] text-white/40 uppercase tracking-[0.2em]">Price</p>
              <p className="font-serif text-3xl text-[#C5A059] font-normal">
                {isMenuItem ? `${(item as MenuItem).currency}${(item as MenuItem).price}` : `$${(item as WineItem).bottlePrice}`}
                {!isMenuItem && (item as WineItem).glassPrice && (
                  <span className="text-xs text-white/50 font-sans font-normal ml-2">
                    (${ (item as WineItem).glassPrice } / glass)
                  </span>
                )}
              </p>
            </div>

            {isMenuItem && (item as MenuItem).origin && (
              <div className="text-right">
                <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] flex items-center justify-end gap-1">
                  <MapPin className="w-3 h-3 text-[#C5A059]" /> Origin
                </p>
                <p className="text-xs text-white font-medium">{(item as MenuItem).origin}</p>
              </div>
            )}
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] mb-2 font-medium">Culinary Profile & Description</h4>
            <p className="text-sm text-white/60 leading-relaxed font-light">
              {item.description}
            </p>
          </div>

          {/* Highlights / Sommelier Notes */}
          {isMenuItem && (item as MenuItem).highlights && (
            <div>
              <h4 className="text-[10px] uppercase tracking-[0.25em] text-[#C5A059] mb-2 font-medium">Key Components</h4>
              <div className="flex flex-wrap gap-2">
                {(item as MenuItem).highlights?.map((h, i) => (
                  <span key={i} className="text-xs px-3 py-1 bg-black/40 border border-white/5 rounded-full text-white/80 flex items-center gap-1.5">
                    <CheckCircle className="w-3 h-3 text-[#C5A059]" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Wine Pairing Recommendation */}
          {isMenuItem && (item as MenuItem).pairing && (
            <div className="p-4 bg-black/40 border border-[#C5A059]/20 rounded-xl flex items-start gap-3">
              <Wine className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5" />
              <div>
                <p className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059] font-medium">Recommended Sommelier Vintage</p>
                <p className="text-xs text-white font-medium mt-0.5">{(item as MenuItem).pairing}</p>
              </div>
            </div>
          )}

          {!isMenuItem && (item as WineItem).sommelierNotes && (
            <div className="p-4 bg-black/40 border border-[#C5A059]/20 rounded-xl">
              <p className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-1">Sommelier Cellar Notes</p>
              <p className="text-xs text-white/60">{(item as WineItem).sommelierNotes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <button
              onClick={() => {
                onClose();
                onOpenSommelier();
              }}
              className="text-xs text-[#C5A059] hover:underline flex items-center gap-1.5 uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Ask AI Sommelier About This Dish
            </button>

            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-full border border-white/10 bg-[#111111] text-white hover:bg-white hover:text-black font-medium text-xs tracking-wider uppercase transition-colors"
            >
              Close
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

