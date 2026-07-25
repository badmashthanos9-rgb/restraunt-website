import React, { useState } from 'react';
import { DINING_AREAS } from '../data/restaurantData';
import { ReservationDetails } from '../types';
import { Calendar, Clock, Users, MapPin, CheckCircle2, Sparkles, AlertCircle, Copy, Check } from 'lucide-react';

interface ReservationSectionProps {
  onReservationCreated?: (res: ReservationDetails) => void;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({ onReservationCreated }) => {
  const [selectedArea, setSelectedArea] = useState<string>('main-dining');
  const [date, setDate] = useState<string>('2026-08-15');
  const [time, setTime] = useState<string>('19:30');
  const [guests, setGuests] = useState<number>(2);
  const [guestName, setGuestName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [occasion, setOccasion] = useState<string>('Anniversary');
  const [dietary, setDietary] = useState<string>('');
  const [specialRequests, setSpecialRequests] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [confirmedReservation, setConfirmedReservation] = useState<ReservationDetails | null>(null);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  const timeSlots = [
    '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !email) {
      alert('Please fill in your name and email address.');
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date,
          time,
          guests,
          areaId: selectedArea,
          guestName,
          email,
          phone,
          occasion,
          dietaryRestrictions: dietary,
          specialRequests
        })
      });

      const data = await response.json();
      if (data.success && data.reservation) {
        setConfirmedReservation(data.reservation);
        if (onReservationCreated) {
          onReservationCreated(data.reservation);
        }
      } else {
        alert(data.error || 'Failed to complete reservation. Please try again.');
      }
    } catch (err) {
      // Fallback client confirmation
      const fallbackRes: ReservationDetails = {
        id: `ETOILE-${Math.floor(1000 + Math.random() * 9000)}`,
        date,
        time,
        guests,
        areaId: selectedArea,
        guestName,
        email,
        phone,
        occasion,
        dietaryRestrictions: dietary,
        specialRequests,
        status: 'confirmed',
        createdAt: new Date().toISOString()
      };
      setConfirmedReservation(fallbackRes);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyCode = () => {
    if (confirmedReservation?.id) {
      navigator.clipboard.writeText(confirmedReservation.id);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    }
  };

  const activeAreaObj = DINING_AREAS.find((a) => a.id === selectedArea) || DINING_AREAS[0];

  return (
    <section id="experience" className="relative py-24 bg-[#0A0A0A] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.4em] text-[#C5A059] font-medium mb-2 font-sans">
            <Calendar className="w-4 h-4" />
            <span>Table Reservation</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light mb-4">
            Reserve Your <span className="italic text-[#C5A059] font-normal">Dining Sanctuary</span>
          </h2>
          <p className="text-sm text-white/50 font-sans font-light leading-relaxed">
            Select your preferred dining environment and date. For parties exceeding 12 guests or private venue buyouts, please contact our Sommelier Concierge.
          </p>
        </div>

        {/* Confirmation State */}
        {confirmedReservation ? (
          <div className="max-w-2xl mx-auto bg-[#111111] border border-[#C5A059]/40 rounded-3xl p-8 sm:p-12 text-center shadow-2xl relative overflow-hidden animate-fadeIn">
            <div className="w-16 h-16 bg-[#C5A059]/20 border border-[#C5A059] rounded-full flex items-center justify-center mx-auto mb-6 text-[#C5A059]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-medium bg-[#C5A059]/10 px-4 py-1.5 rounded-full border border-[#C5A059]/30 font-sans">
              RESERVATION CONFIRMED
            </span>

            <h3 className="font-serif text-3xl text-white font-normal mt-4 mb-2">
              Welcome to ÉTOILE, {confirmedReservation.guestName}
            </h3>

            <p className="text-xs text-white/50 mb-8 font-sans">
              A confirmation email has been dispatched to <strong className="text-white">{confirmedReservation.email}</strong>.
            </p>

            {/* Ticket Card */}
            <div className="bg-black/60 border border-white/5 rounded-2xl p-6 mb-8 text-left space-y-4 font-sans">
              <div className="flex items-center justify-between border-b border-white/5 pb-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Booking Reference</p>
                  <p className="font-serif text-2xl text-[#C5A059] font-normal">{confirmedReservation.id}</p>
                </div>
                <button
                  onClick={copyCode}
                  className="px-3 py-1.5 rounded-lg border border-[#C5A059]/30 text-[#C5A059] text-xs flex items-center gap-1.5 hover:bg-[#C5A059]/10"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider">Date & Time</p>
                  <p className="font-medium text-white">{confirmedReservation.date} at {confirmedReservation.time}</p>
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider">Party Size</p>
                  <p className="font-medium text-white">{confirmedReservation.guests} Guests</p>
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-wider">Dining Chamber</p>
                  <p className="font-medium text-[#C5A059]">{activeAreaObj.name}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-white/5 text-[11px] text-white/50 space-y-1">
                <p><strong>Dress Code Reminder:</strong> Smart Elegant (Jackets required for gentlemen).</p>
                <p><strong>Address:</strong> 740 Fifth Avenue, Upper East Side, New York, NY 10019</p>
              </div>
            </div>

            <button
              onClick={() => setConfirmedReservation(null)}
              className="px-8 py-3 rounded-full border border-white/10 bg-[#111111] hover:bg-white hover:text-black text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors font-sans"
            >
              Make Another Reservation
            </button>
          </div>
        ) : (
          /* Main Reservation Form */
          <form onSubmit={handleSubmit} className="space-y-12">
            
            {/* Step 1: Dining Area Selection */}
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium mb-4 font-sans">
                1. Choose Dining Chamber
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {DINING_AREAS.map((area) => (
                  <div
                    key={area.id}
                    onClick={() => setSelectedArea(area.id)}
                    className={`cursor-pointer rounded-2xl border transition-all duration-300 p-5 flex flex-col justify-between relative overflow-hidden ${
                      selectedArea === area.id
                        ? 'border-[#C5A059] bg-[#C5A059]/10 shadow-xl shadow-[#C5A059]/10'
                        : 'border-white/5 bg-[#111111] hover:border-[#C5A059]/30'
                    }`}
                  >
                    <div>
                      <div className="h-36 w-full rounded-xl overflow-hidden mb-4">
                        <img
                          src={area.image}
                          alt={area.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <h4 className="font-serif text-xl text-white font-normal mb-1">{area.name}</h4>
                      <p className="text-[10px] uppercase tracking-wider text-[#C5A059] mb-2 font-sans">{area.tagline}</p>
                      <p className="text-xs text-white/50 font-sans font-light leading-relaxed line-clamp-3">{area.description}</p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-white/5 flex items-center justify-between text-[11px] text-white/60 font-sans">
                      <span>{area.capacity}</span>
                      {selectedArea === area.id && (
                        <span className="text-[#C5A059] font-medium flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" /> Selected
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Step 2: Date, Time, Party Size */}
            <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6 font-sans">
              <p className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                2. Schedule Date & Party Size
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {/* Date */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Reservation Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                    required
                  />
                </div>

                {/* Party Size */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Number of Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                      <option key={num} value={num}>{num} Guest{num > 1 ? 's' : ''}</option>
                    ))}
                  </select>
                </div>

                {/* Time Selection */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Seating Time Slot</label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>{slot} PM Seating</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Step 3: Guest Details & Requirements */}
            <div className="bg-[#111111] border border-white/5 rounded-2xl p-6 sm:p-8 space-y-6 font-sans">
              <p className="text-xs uppercase tracking-[0.3em] text-[#C5A059] font-medium">
                3. Guest Details & Special Requests
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Full Name *</label>
                  <input
                    type="text"
                    placeholder="e.g. Lord Kensington"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Email Address *</label>
                  <input
                    type="email"
                    placeholder="kensington@luxury.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 019-2831"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Special Occasion</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                  >
                    <option value="Anniversary">Anniversary Celebration</option>
                    <option value="Birthday">Birthday Gala</option>
                    <option value="Business Dinner">Executive Business Dinner</option>
                    <option value="Romantic Evening">Romantic Date Night</option>
                    <option value="Fine Dining Odyssey">Gastronomic Tasting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Dietary Restrictions & Allergies</label>
                  <input
                    type="text"
                    placeholder="e.g., Pescatarian, Shellfish allergy, No nuts"
                    value={dietary}
                    onChange={(e) => setDietary(e.target.value)}
                    className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-white/40 mb-2">Special Notes for Chef Julien & Concierge</label>
                <textarea
                  rows={3}
                  placeholder="Seating preferences, quiet table, pre-selected wine pairings..."
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0A0A0A] border border-white/10 rounded-xl text-white text-xs focus:border-[#C5A059] focus:outline-none"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="text-center pt-4 font-sans">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-12 py-4 rounded-full border border-[#C5A059]/40 bg-[#C5A059] text-black font-semibold text-xs tracking-[0.25em] uppercase hover:bg-white hover:border-white transition-all shadow-xl shadow-[#C5A059]/20 transform active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? 'Confirming Sanctuary Table...' : 'Confirm Reservation'}
              </button>
            </div>

          </form>
        )}

      </div>
    </section>
  );
};

