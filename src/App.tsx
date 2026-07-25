import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AwardsBanner } from './components/AwardsBanner';
import { ChefSection } from './components/ChefSection';
import { MenuSection } from './components/MenuSection';
import { SommelierVault } from './components/SommelierVault';
import { ReservationSection } from './components/ReservationSection';
import { GallerySection } from './components/GallerySection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LocationHoursSection } from './components/LocationHoursSection';
import { ContactFooter } from './components/ContactFooter';
import { ItemModal } from './components/ItemModal';
import { AiSommelierModal } from './components/AiSommelierModal';
import { MenuItem, WineItem } from './types';

export default function App() {
  const [selectedItem, setSelectedItem] = useState<MenuItem | WineItem | null>(null);
  const [isSommelierOpen, setIsSommelierOpen] = useState<boolean>(false);

  const scrollToReservation = () => {
    const el = document.getElementById('experience');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#E5E5E7] selection:bg-[#D4AF37] selection:text-black">
      {/* Navigation */}
      <Navbar
        onOpenReservation={scrollToReservation}
        onOpenSommelier={() => setIsSommelierOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        onOpenReservation={scrollToReservation}
        onOpenSommelier={() => setIsSommelierOpen(true)}
      />

      {/* Michelin & World Awards Banner */}
      <AwardsBanner />

      {/* Chef Julien Laurent Philosophy */}
      <ChefSection />

      {/* Signature Menu */}
      <MenuSection
        onSelectItem={(item) => setSelectedItem(item)}
        onOpenReservation={scrollToReservation}
      />

      {/* Grand Cru Sommelier Wine Vault */}
      <SommelierVault
        onSelectWine={(wine) => setSelectedItem(wine)}
        onOpenSommelier={() => setIsSommelierOpen(true)}
      />

      {/* Online Table Reservation Engine */}
      <ReservationSection />

      {/* Interactive Visual Gallery */}
      <GallerySection />

      {/* Testimonials & Critical Acclaim */}
      <TestimonialsSection />

      {/* Location, Google Map & Opening Hours */}
      <LocationHoursSection />

      {/* Contact & Private Events Footer */}
      <ContactFooter />

      {/* Modal View for Menu Items & Wine */}
      <ItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onOpenSommelier={() => {
          setSelectedItem(null);
          setIsSommelierOpen(true);
        }}
      />

      {/* AI Sommelier Concierge Modal */}
      <AiSommelierModal
        isOpen={isSommelierOpen}
        onClose={() => setIsSommelierOpen(false)}
      />
    </div>
  );
}
