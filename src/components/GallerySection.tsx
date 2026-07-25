import React, { useState } from 'react';
import { GALLERY_ITEMS } from '../data/restaurantData';
import { GalleryItem } from '../types';
import { Camera, X, ZoomIn, Sparkles } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const filteredGallery = GALLERY_ITEMS.filter((item) =>
    activeCategory === 'all' ? true : item.category === activeCategory
  );

  return (
    <section id="gallery" className="relative py-24 bg-[#0A0A0A] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-2 font-sans">
            <Camera className="w-4 h-4" />
            <span>Visual Odyssey</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light mb-4">
            The ÉTOILE <span className="italic text-[#C5A059] font-normal">Atmosphere</span>
          </h2>
          <p className="text-sm text-white/50 font-sans font-light leading-relaxed">
            A glimpse into our Michelin-starred culinary studio, grand crystal dining salon, and subterranean wine cellar vault.
          </p>
        </div>

        {/* Filter Categories */}
        <div className="flex justify-center gap-2 overflow-x-auto pb-4 mb-10 font-sans">
          {[
            { id: 'all', label: 'All Artifacts' },
            { id: 'cuisine', label: 'Plated Cuisine' },
            { id: 'ambiance', label: 'Grand Salon' },
            { id: 'cellar', label: 'Wine Vault' },
            { id: 'kitchen', label: 'Kitchen Precision' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full text-[10px] uppercase tracking-[0.2em] transition-all whitespace-nowrap ${
                activeCategory === cat.id
                  ? 'bg-[#C5A059] text-black font-semibold shadow-lg shadow-[#C5A059]/10'
                  : 'bg-[#111111] text-white/50 hover:text-white border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative h-80 rounded-2xl overflow-hidden border border-white/5 cursor-pointer"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 font-sans">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059] font-medium mb-1">
                  {item.category}
                </span>
                <h3 className="font-serif text-xl text-white font-normal mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-white/50 font-light line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.description}
                </p>
              </div>

              <div className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4 text-[#C5A059]" />
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-fadeIn">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-3 text-white bg-black/60 border border-white/10 rounded-full hover:bg-black transition-colors"
            >
              <X className="w-6 h-6 text-[#C5A059]" />
            </button>

            <div className="max-w-4xl w-full bg-[#111111] border border-[#C5A059]/30 rounded-2xl overflow-hidden shadow-2xl font-sans">
              <div className="h-[450px] w-full overflow-hidden">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6">
                <span className="text-[9px] uppercase tracking-[0.25em] text-[#C5A059] font-medium">
                  {selectedImage.category}
                </span>
                <h3 className="font-serif text-2xl text-white font-normal mt-1 mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-xs text-white/60 font-light">
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

