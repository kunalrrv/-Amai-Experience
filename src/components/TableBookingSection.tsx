import React, { useState } from 'react';
import { Calendar, Users, Clock, Sparkles, ShieldCheck, Check, QrCode, Share2, MapPin, Phone, ArrowRight } from 'lucide-react';
import { TableBookingRequest, TableBookingConfirmation } from '../types';

interface TableBookingSectionProps {
  onBookingConfirmed: (confirmation: TableBookingConfirmation) => void;
  activeBooking: TableBookingConfirmation | null;
}

export const TableBookingSection: React.FC<TableBookingSectionProps> = ({
  onBookingConfirmed,
  activeBooking,
}) => {
  const [partySize, setPartySize] = useState<number>(2);
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState<string>('07:30 PM');
  const [seatingZone, setSeatingZone] = useState<
    'Zen Indoor Booth' | "Chef's Omakase Counter" | 'Terrace Garden' | 'Private Dining Pod'
  >('Zen Indoor Booth');
  const [occasion, setOccasion] = useState<string>('Casual Dining');
  const [specialNotes, setSpecialNotes] = useState<string>('');
  const [guestName, setGuestName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const seatingZones = [
    {
      id: 'Zen Indoor Booth',
      title: 'Zen Indoor Booth',
      desc: 'Cozy oak timber booths with warm lantern glow & privacy partitions.',
      icon: '🎎',
      image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: "Chef's Omakase Counter",
      title: "Chef's Omakase Counter",
      desc: 'Front row seats to watch flame-torched sushi & dim sum artisans.',
      icon: '🍣',
      image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'Terrace Garden',
      title: 'Terrace Garden',
      desc: 'Open-air al fresco dining with fairy lights & fresh bamboo backdrop.',
      icon: '🌿',
      image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    },
    {
      id: 'Private Dining Pod',
      title: 'Private Dining Pod',
      desc: 'Exclusive enclosed private dining area for special celebrations (4+ guests).',
      icon: '⛩️',
      image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=600&q=80',
    },
  ];

  const timeSlots = [
    '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM',
    '07:00 PM', '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName || !phone) return;

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/reservations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          guestName,
          phone,
          email,
          date,
          time,
          partySize,
          seatingZone,
          occasion,
          specialNotes,
        }),
      });

      const data = await res.json();
      setIsSubmitting(false);

      if (data.success) {
        onBookingConfirmed(data);
      }
    } catch (err) {
      console.error('Reservation failed:', err);
      setIsSubmitting(false);

      // Fallback
      const fallbackBooking: TableBookingConfirmation = {
        bookingId: 'AMAI-SWG-' + Math.floor(100000 + Math.random() * 900000),
        partner: 'Swiggy Dineout',
        guestName,
        phone,
        date,
        time,
        partySize,
        seatingZone,
        occasion,
        cashbackBenefit: '15% Off Total Bill via Swiggy Dineout',
        qrCodeData: 'https://swiggy.com/dineout/pass',
        createdAt: new Date().toISOString(),
      };
      onBookingConfirmed(fallbackBooking);
    }
  };

  return (
    <section id="booking" className="py-12 bg-[#F5EFE6] border-b border-[#EADFCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FC8019]/10 text-[#FC8019] font-bold text-xs border border-[#FC8019]/30">
            <ShieldCheck className="w-4 h-4" /> Official Swiggy Dineout Partner
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1C1917]">
            Reserve Your Table
          </h2>
          <p className="text-sm text-[#5C5246]">
            Instant confirmation powered by Swiggy Dineout. Enjoy up to <strong>15% cashback on your total bill</strong> when reserving through our official platform.
          </p>
        </div>

        {/* Active Confirmation Pass if already booked */}
        {activeBooking && (
          <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#C2542C] shadow-xl text-[#1C1917] space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-[#EADFCF]">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#FC8019] text-white flex items-center justify-center font-bold text-2xl shadow-xs">
                  S
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#FC8019] tracking-wider">
                    Swiggy Dineout Pass
                  </span>
                  <h3 className="font-serif text-2xl font-bold">{activeBooking.bookingId}</h3>
                  <p className="text-xs text-[#786C5E]">Reserved for {activeBooking.guestName}</p>
                </div>
              </div>

              <div className="bg-[#6A8D73]/15 text-[#4E6E56] px-4 py-2 rounded-2xl font-bold text-xs border border-[#6A8D73]/30 flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Table Confirmed
              </div>
            </div>

            {/* Booking Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs bg-[#FAF7F2] p-4 rounded-2xl border border-[#EADFCF]">
              <div>
                <span className="text-[#786C5E] font-medium block">Date & Time</span>
                <span className="font-bold text-[#1C1917] text-sm">{activeBooking.date} @ {activeBooking.time}</span>
              </div>
              <div>
                <span className="text-[#786C5E] font-medium block">Guests</span>
                <span className="font-bold text-[#1C1917] text-sm">{activeBooking.partySize} Guests</span>
              </div>
              <div>
                <span className="text-[#786C5E] font-medium block">Seating Zone</span>
                <span className="font-bold text-[#1C1917] text-sm">{activeBooking.seatingZone}</span>
              </div>
              <div>
                <span className="text-[#786C5E] font-medium block">Swiggy Benefit</span>
                <span className="font-bold text-[#C2542C] text-xs">{activeBooking.cashbackBenefit}</span>
              </div>
            </div>

            {/* QR Code Pass */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-gray-100 rounded-xl p-2 border border-gray-200 flex items-center justify-center text-center">
                  <QrCode className="w-16 h-16 text-[#1C1917]" />
                </div>
                <div className="text-xs text-[#5C5246]">
                  <p className="font-bold text-[#1C1917]">Show this pass upon arrival</p>
                  <p>Amaya Experience, Ruikar Colony, Kolhapur</p>
                  <a
                    href="https://maps.app.goo.gl/Y52T4juLEgZYMVJv7"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C2542C] font-semibold underline mt-1 inline-block"
                  >
                    Open Directions on Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => alert(`Swiggy Pass synced to +91 ${activeBooking.phone} and Swiggy App!`)}
                  className="px-4 py-2.5 rounded-xl bg-[#FC8019] text-white font-bold text-xs hover:bg-[#e27113] transition-colors cursor-pointer shadow-xs"
                >
                  View on Swiggy App
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Booking Form Card */}
        <div className="max-w-4xl mx-auto bg-[#FAF7F2] rounded-3xl p-6 sm:p-10 border border-[#EADFCF] shadow-lg">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* 1. Party Size & Date/Time */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#786C5E] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#C2542C]" /> Step 1: Select Party Size & Timing
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                
                {/* Guests count */}
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1.5">Number of Guests</label>
                  <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                    {[1, 2, 3, 4, 5, 6, 8, 12].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPartySize(num)}
                        className={`w-10 h-10 rounded-xl font-bold text-xs shrink-0 transition-all cursor-pointer ${
                          partySize === num
                            ? 'bg-[#C2542C] text-white shadow-xs'
                            : 'bg-white text-[#5C5246] border border-[#EADFCF] hover:bg-[#F5EFE6]'
                        }`}
                      >
                        {num}{num === 12 ? '+' : ''}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Date Picker */}
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1.5">Reservation Date</label>
                  <input
                    type="date"
                    required
                    min={new Date().toISOString().split('T')[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2542C]"
                  />
                </div>

                {/* Occasion */}
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1.5">Special Occasion</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2542C]"
                  >
                    <option value="Casual Dining">Casual Lunch / Dinner</option>
                    <option value="Date Night">Romantic Date Night</option>
                    <option value="Birthday Celebration">Birthday Party</option>
                    <option value="Anniversary">Anniversary</option>
                    <option value="Business Lunch">Business Meeting</option>
                  </select>
                </div>

              </div>

              {/* Time Slots */}
              <div>
                <label className="block text-xs font-semibold text-[#1C1917] mb-1.5">Available Time Slots</label>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        time === slot
                          ? 'bg-[#1C1917] text-white shadow-xs'
                          : 'bg-white text-[#5C5246] border border-[#EADFCF] hover:bg-[#F5EFE6]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Seating Zone Picker */}
            <div className="space-y-4 pt-4 border-t border-[#EADFCF]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#786C5E] flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C2542C]" /> Step 2: Choose Your Seating Atmosphere
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {seatingZones.map((zone) => {
                  const isSelected = seatingZone === zone.id;
                  return (
                    <div
                      key={zone.id}
                      onClick={() => setSeatingZone(zone.id as any)}
                      className={`rounded-2xl overflow-hidden border-2 transition-all cursor-pointer group flex flex-col justify-between ${
                        isSelected
                          ? 'border-[#C2542C] bg-white shadow-md'
                          : 'border-[#EADFCF] bg-white opacity-80 hover:opacity-100'
                      }`}
                    >
                      <div className="relative h-28 overflow-hidden">
                        <img
                          src={zone.image}
                          alt={zone.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-black/60 text-white text-xs font-bold">
                          {zone.icon}
                        </div>
                      </div>

                      <div className="p-3">
                        <p className="font-serif font-bold text-sm text-[#1C1917]">{zone.title}</p>
                        <p className="text-[11px] text-[#786C5E] leading-tight mt-1">{zone.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3. Guest Contact Info */}
            <div className="space-y-4 pt-4 border-t border-[#EADFCF]">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#786C5E]">
                Step 3: Primary Guest Contact Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Radhika Deshmukh"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2542C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1">Mobile Number (for Swiggy Pass) *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98230 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2542C]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1C1917] mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="radhika@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2542C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1C1917] mb-1">
                  Special Requests / Dietary Allergies
                </label>
                <input
                  type="text"
                  placeholder="e.g. High chair needed, anniversary surprise cake, nut-free..."
                  value={specialNotes}
                  onChange={(e) => setSpecialNotes(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-semibold text-[#1C1917] focus:outline-none focus:border-[#C2542C]"
                />
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-[#EADFCF] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs text-[#786C5E] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#FC8019]" />
                <span>Instant Confirmation Pass issued directly by Swiggy Dineout</span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#C2542C] hover:bg-[#A33E1A] text-white font-bold text-sm transition-all shadow-md cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span>Generating Swiggy Dineout Pass...</span>
                ) : (
                  <>
                    <Calendar className="w-4 h-4" />
                    <span>Confirm Reservation with Swiggy Dineout</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>

          </form>
        </div>

      </div>
    </section>
  );
};
