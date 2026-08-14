import React from 'react';
import { Instagram, MapPin, Phone, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenBooking, onOpenAdmin }) => {
  return (
    <footer className="bg-[#1C1917] text-white pt-12 pb-8 border-t border-[#292524]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#292524]">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#C2542C] flex items-center justify-center font-serif text-2xl font-bold text-white shadow-xs">
                甘
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight">
                AMAYA <span className="text-[#E07A5F]">Experience</span>
              </span>
            </div>
            <p className="text-xs text-gray-400 leading-relaxed max-w-sm">
              An authentic Japanese & Pan-Asian Bistro offering flame-torched gourmet sushi, steamed dim sum, artisanal brown sugar boba teas, and signature Japanese Basque burnt cheesecakes.
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-300">
              <span className="flex items-center gap-1 text-[#FC8019] font-bold">
                <ShieldCheck className="w-4 h-4" /> Official Swiggy Partner
              </span>
              <span>•</span>
              <a
                href="https://www.instagram.com/amai_experience?igsh=NzR6dGVrM3ZrNDVu&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white underline flex items-center gap-1"
              >
                <Instagram className="w-3.5 h-3.5" /> @amai_experience
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif font-bold text-sm text-[#E07A5F] uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button
                  onClick={() => {
                    setActiveTab('menu');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-white cursor-pointer"
                >
                  Online Order Menu
                </button>
              </li>
              <li>
                <button onClick={onOpenBooking} className="hover:text-white cursor-pointer">
                  Swiggy Table Reservation
                </button>
              </li>
              <li>
                <button onClick={onOpenAdmin} className="text-[#E07A5F] font-semibold hover:underline cursor-pointer flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Kitchen & Staff Admin Portal
                </button>
              </li>
              <li>
                <a
                  href="https://maps.app.goo.gl/Y52T4juLEgZYMVJv7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Google Maps Location
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/amai_experience?igsh=NzR6dGVrM3ZrNDVu&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white"
                >
                  Instagram Feed (@amai_experience)
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4 space-y-3 text-xs text-gray-300">
            <h4 className="font-serif font-bold text-sm text-[#E07A5F] uppercase tracking-wider">Contact & Hours</h4>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#C2542C] shrink-0" />
              <span>Sd Waichalpath, Ruikar Colony & Tarabai Park, Kolhapur</span>
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#C2542C] shrink-0" />
              <span>+91 98230 45678 / +91 91234 56789</span>
            </p>
            <p className="text-[11px] text-gray-400">Open Daily: 11:30 AM – 11:00 PM</p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Amaya Experience. All Rights Reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for Japanese & Asian Fusion Food Lovers in Kolhapur
          </p>
        </div>

      </div>
    </footer>
  );
};
