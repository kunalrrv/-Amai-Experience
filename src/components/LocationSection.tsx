import React from 'react';
import { MapPin, Clock, Phone, Navigation, Star, ShieldCheck, Car, ExternalLink } from 'lucide-react';

export const LocationSection: React.FC = () => {
  return (
    <section id="location" className="py-12 bg-[#F5EFE6] border-b border-[#EADFCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-xs font-bold text-[#C2542C] tracking-widest uppercase">Visit Amaya Experience</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">Location & Operating Hours</h2>
          <p className="text-xs text-[#5C5246]">
            Located in the heart of Kolhapur. Open daily for dine-in, takeaway, and Swiggy delivery.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Details */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-[#EADFCF] shadow-sm flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#C2542C]/10 text-[#C2542C] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1C1917]">Amaya Experience</h3>
                  <p className="text-xs text-[#5C5246] mt-1 leading-relaxed">
                    Sd Waichalpath, Ruikar Colony & Tarabai Park (Opposite Datt Mandir / RTO Office Road), Kolhapur, Maharashtra 416005
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#6A8D73]/10 text-[#4E6E56] flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1C1917]">Operating Hours</h3>
                  <p className="text-xs text-[#5C5246] mt-1">Monday – Sunday: <strong>11:30 AM – 11:00 PM</strong></p>
                  <p className="text-[11px] text-[#786C5E]">Kitchen Last Order: 10:30 PM</p>
                </div>
              </div>

              {/* Phone & Contact */}
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FC8019]/10 text-[#FC8019] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-base text-[#1C1917]">Reservations & Swiggy Helpline</h3>
                  <p className="text-xs text-[#5C5246] mt-1">+91 98230 45678 / +91 91234 56789</p>
                </div>
              </div>

              {/* Facilities */}
              <div className="pt-2 flex flex-wrap gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#EADFCF] text-[#5C5246] font-medium flex items-center gap-1">
                  <Car className="w-3.5 h-3.5" /> Valet Parking Available
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#EADFCF] text-[#5C5246] font-medium flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FC8019]" /> Swiggy Dineout Partner
                </span>
                <span className="px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#EADFCF] text-[#5C5246] font-medium flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> 4.9 Stars on Google
                </span>
              </div>
            </div>

            {/* Direct Google Maps Link Button */}
            <a
              href="https://maps.app.goo.gl/Y52T4juLEgZYMVJv7"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#C2542C] hover:bg-[#A33E1A] text-white font-bold text-xs shadow-md transition-all cursor-pointer"
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions on Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

          </div>

          {/* Map Preview Frame */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-[#EADFCF] shadow-sm relative min-h-[350px]">
            <iframe
              title="Amai Express Google Maps Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3821.5794017688536!2d74.2389!3d16.705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc1000000000000%3A0x0!2sKolhapur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-2 rounded-2xl shadow-md border border-white/50 text-xs">
              <p className="font-serif font-bold text-[#1C1917]">Amai Express & Experience</p>
              <p className="text-[10px] text-[#786C5E]">Ruikar Colony, Kolhapur</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
