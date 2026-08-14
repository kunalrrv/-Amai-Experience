import React from 'react';
import { ShoppingBag, Calendar, Star, Sparkles, ShieldCheck, MapPin, ArrowRight } from 'lucide-react';
import heroBannerImg from '../assets/images/amai_hero_banner_1786558686487.jpg';

interface HeroProps {
  onOpenOrder: () => void;
  onOpenBooking: () => void;
  onOpenAiConcierge: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenOrder, onOpenBooking, onOpenAiConcierge }) => {
  return (
    <section className="relative bg-[#FAF7F2] overflow-hidden pt-6 pb-12 lg:pt-10 lg:pb-20 border-b border-[#EADFCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Text & Content */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Partnership Badges */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C2542C]/10 text-[#C2542C] font-semibold border border-[#C2542C]/20">
                <ShieldCheck className="w-3.5 h-3.5" /> Swiggy Express & Dineout Partner
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F5EFE6] text-[#5C5246] font-medium border border-[#E3D7C5]">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> 4.9 Rating (680+ Reviews)
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1C1917] leading-[1.15] tracking-tight">
                Where Japanese Artisanship Meets <span className="text-[#C2542C] underline decoration-[#E07A5F]/40 underline-offset-8">Sweet Indulgence</span>.
              </h1>
              <p className="text-base sm:text-lg text-[#5C5246] max-w-xl leading-relaxed font-normal">
                Welcome to <strong>Amaya Experience</strong>. Taste our flame-torched gourmet sushi, steamed dim sum, artisanal brown sugar boba milk teas, and famous Japanese Basque burnt cheesecakes.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onOpenOrder}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#C2542C] text-white hover:bg-[#A33E1A] font-semibold text-sm transition-all shadow-md hover:shadow-lg cursor-pointer group"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Order Online (Swiggy Delivery)</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenBooking}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#1C1917] text-white hover:bg-[#292524] font-semibold text-sm transition-all shadow-md cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-[#E07A5F]" />
                <span>Book Table (Swiggy Dineout)</span>
              </button>
            </div>

            {/* AI Assistant Quick Prompt */}
            <div className="pt-2">
              <button
                onClick={onOpenAiConcierge}
                className="w-full sm:w-auto flex items-center justify-between gap-4 p-3.5 rounded-2xl bg-[#F5EFE6] hover:bg-[#EAE0D2] border border-[#E3D7C5] transition-all text-left cursor-pointer group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-[#6A8D73] text-white flex items-center justify-center shadow-xs">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1C1917]">Undecided what to order?</p>
                    <p className="text-[11px] text-[#786C5E]">Ask Amaya AI Concierge for pairing ideas & dietary recommendations</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#6A8D73] group-hover:underline pr-1">Ask AI &rarr;</span>
              </button>
            </div>

            {/* Location & Swiggy Note */}
            <div className="pt-2 flex items-center gap-4 text-xs text-[#786C5E] border-t border-[#EADFCF]">
              <a
                href="https://maps.app.goo.gl/Y52T4juLEgZYMVJv7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#C2542C] font-semibold hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" /> Find Us on Google Maps
              </a>
              <span className="text-[#C2542C] font-semibold">•</span>
              <span>Open Daily 11:30 AM – 11:00 PM</span>
            </div>

          </div>

          {/* Right Column: Visual Showcase Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-[#1C1917] group">
              <img
                src={heroBannerImg}
                alt="Amaya Experience Japanese Pan Asian Bistro Interior"
                className="w-full h-[380px] sm:h-[460px] object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Floating Swiggy Partner Badge */}
              <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2 rounded-2xl shadow-lg border border-white/50 flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-[#FC8019] flex items-center justify-center text-white font-bold text-xs shadow-xs">
                  S
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-[#786C5E]">Official Partner</p>
                  <p className="text-xs font-bold text-[#1C1917]">Swiggy Dineout Reserve</p>
                </div>
              </div>

              {/* Floating Signature Item Badge */}
              <div className="absolute bottom-4 right-4 left-4 sm:left-auto bg-black/75 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-white max-w-sm">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-[#C2542C] flex items-center justify-center font-serif text-2xl font-bold text-white shrink-0">
                    甘
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#E07A5F] uppercase tracking-wider">Chef Special Highlight</p>
                    <p className="text-sm font-semibold text-white">Flame-Torched Salmon Roll & Basque Cheesecake</p>
                    <p className="text-[11px] text-gray-300">Available for dine-in & Swiggy express delivery</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
