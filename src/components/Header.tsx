import React, { useState } from 'react';
import { ShoppingBag, Calendar, Sparkles, MapPin, Instagram, Menu, X, Phone, ShieldCheck } from 'lucide-react';
import { CartItem, TableBookingConfirmation } from '../types';

interface HeaderProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenBooking: () => void;
  onOpenAiConcierge: () => void;
  onOpenAdmin: () => void;
  activeBooking: TableBookingConfirmation | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartItems,
  onOpenCart,
  onOpenBooking,
  onOpenAiConcierge,
  onOpenAdmin,
  activeBooking,
  activeTab,
  setActiveTab,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Online Menu' },
    { id: 'booking', label: 'Table Reservation' },
    { id: 'story', label: 'Ambience & Story' },
    { id: 'location', label: 'Location & Hours' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#EADFCF] text-[#1C1917] shadow-xs">
      {/* Top Banner Ticker - Swiggy Partnership */}
      <div className="bg-[#D96B43] text-white px-4 py-1.5 text-xs font-medium flex items-center justify-between overflow-x-auto">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4 whitespace-nowrap">
          <div className="flex items-center gap-2">
            <span className="bg-white/20 text-white px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> Official Partner
            </span>
            <span>Amaya Experience x <strong>SWIGGY</strong> — Order Online or Book Tables with Swiggy Dineout for up to 15% Cashback!</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[11px] opacity-90">
            <a
              href="https://maps.app.goo.gl/Y52T4juLEgZYMVJv7"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              <MapPin className="w-3 h-3" /> Google Maps Directions
            </a>
            <span className="opacity-40">|</span>
            <a
              href="https://www.instagram.com/amai_experience?igsh=NzR6dGVrM3ZrNDVu&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
            >
              <Instagram className="w-3 h-3" /> @amai_experience
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <button
          onClick={() => {
            setActiveTab('home');
            window.location.hash = 'home';
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 sm:gap-3 text-left group cursor-pointer focus:outline-none min-w-0 shrink"
        >
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl sm:rounded-2xl bg-gradient-to-tr from-[#C2542C] to-[#E07A5F] flex items-center justify-center text-white font-serif font-bold text-xl sm:text-2xl shadow-sm group-hover:scale-105 transition-transform shrink-0">
            甘
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-2">
              <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-[#1C1917] whitespace-nowrap">
                AMAYA <span className="text-[#C2542C] font-sans text-sm sm:text-lg font-semibold tracking-wider uppercase">Experience</span>
              </span>
            </div>
            <p className="hidden sm:block text-[10px] sm:text-[11px] text-[#786C5E] tracking-widest uppercase font-medium whitespace-nowrap">
              Japanese & Pan-Asian Bistro
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F5EFE6] px-3 py-1.5 rounded-full border border-[#E3D7C5]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                window.location.hash = link.id;
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeTab === link.id
                  ? 'bg-[#C2542C] text-white shadow-xs'
                  : 'text-[#5C5246] hover:text-[#1C1917] hover:bg-[#EAE0D2]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Staff Admin Portal Button */}
          <button
            onClick={onOpenAdmin}
            className="hidden sm:flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl bg-[#1C1917]/10 hover:bg-[#1C1917]/20 text-[#1C1917] font-semibold text-xs border border-[#1C1917]/20 transition-all cursor-pointer shadow-2xs"
            title="Access Kitchen & Reservation Admin Dashboard"
          >
            <ShieldCheck className="w-4 h-4 text-[#C2542C]" />
            <span className="hidden xl:inline">Admin Portal</span>
          </button>

          {/* AI Concierge Button */}
          <button
            onClick={onOpenAiConcierge}
            className="hidden md:flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#6A8D73]/10 text-[#4E6E56] border border-[#6A8D73]/30 hover:bg-[#6A8D73]/20 font-medium text-xs transition-all cursor-pointer shadow-xs"
            title="Ask Amaya AI Concierge for Dish Recommendations"
          >
            <Sparkles className="w-4 h-4 text-[#4E6E56] animate-pulse" />
            <span className="font-semibold">AI Concierge</span>
          </button>

          {/* Table Reservation Button */}
          <button
            onClick={onOpenBooking}
            className="relative flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-[#1C1917] text-white hover:bg-[#292524] font-medium text-xs transition-all cursor-pointer shadow-sm"
            title="Reserve Table"
          >
            <Calendar className="w-4 h-4 text-[#E07A5F]" />
            <span className="hidden md:inline">Reserve Table</span>
            <span className="hidden sm:inline md:hidden">Reserve</span>
            {activeBooking && (
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#4E6E56] border-2 border-white rounded-full animate-ping" />
            )}
          </button>

          {/* Cart Button */}
          <button
            onClick={onOpenCart}
            className="relative flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-2 rounded-xl bg-[#C2542C] text-white hover:bg-[#A33E1A] font-semibold text-xs transition-all cursor-pointer shadow-sm"
            title="View Order Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Order Cart</span>
            {totalCartCount > 0 && (
              <span className="bg-white text-[#C2542C] font-bold px-1.5 sm:px-2 py-0.5 rounded-full text-xs animate-bounce shadow-xs">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl text-[#1C1917] hover:bg-[#EAE0D2] transition-colors shrink-0 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF7F2] border-b border-[#EADFCF] px-4 pt-2 pb-6 space-y-3">
          <div className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  window.location.hash = link.id;
                  setMobileMenuOpen(false);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`text-left px-4 py-2.5 rounded-xl font-medium text-sm transition-colors cursor-pointer ${
                  activeTab === link.id
                    ? 'bg-[#C2542C] text-white font-semibold'
                    : 'text-[#5C5246] hover:bg-[#F5EFE6]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-[#EADFCF] flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenAdmin();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1C1917] text-white font-semibold text-xs shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-[#E07A5F]" /> Kitchen & Admin Portal
            </button>
            <button
              onClick={() => {
                onOpenAiConcierge();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#6A8D73]/15 text-[#4E6E56] font-semibold text-xs border border-[#6A8D73]/30"
            >
              <Sparkles className="w-4 h-4" /> Ask Amaya AI Concierge
            </button>
            <div className="flex items-center justify-between text-xs text-[#786C5E] pt-2 px-1">
              <span className="flex items-center gap-1"><Phone className="w-3.5 h-3.5" /> +91 98230 45678</span>
              <a
                href="https://maps.app.goo.gl/Y52T4juLEgZYMVJv7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C2542C] font-semibold underline"
              >
                Open Google Maps
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
