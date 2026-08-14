import React, { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { ItemCustomizerModal } from './components/ItemCustomizerModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderCheckoutModal } from './components/OrderCheckoutModal';
import { OrderTracker } from './components/OrderTracker';
import { TableBookingSection } from './components/TableBookingSection';
import { AiConciergeModal } from './components/AiConciergeModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';
import { InstagramFeed } from './components/InstagramFeed';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';

import { MenuItem, CartItem, SwiggyVoucher, OrderState, TableBookingConfirmation } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Hash-based Page Syncing
  React.useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'menu', 'booking', 'story', 'location'].includes(hash)) {
        setActiveTab(hash);
      } else if (!hash) {
        setActiveTab('home');
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = (page: string) => {
    setActiveTab(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cart & Order State
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [appliedVoucher, setAppliedVoucher] = useState<SwiggyVoucher | null>(null);
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [activeOrder, setActiveOrder] = useState<OrderState | null>(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);

  // Customizer Modal State
  const [selectedCustomizerItem, setSelectedCustomizerItem] = useState<MenuItem | null>(null);

  // Table Booking State
  const [activeBooking, setActiveBooking] = useState<TableBookingConfirmation | null>(null);

  // AI Concierge Modal State
  const [isAiConciergeOpen, setIsAiConciergeOpen] = useState(false);

  // Admin Dashboard State
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Cart Handlers
  const handleAddToCart = (item: CartItem) => {
    setCartItems((prev) => {
      // Check if identical item with same customizations exists
      const existingIndex = prev.findIndex(
        (ci) =>
          ci.menuItem.id === item.menuItem.id &&
          ci.selectedSpiceLevel === item.selectedSpiceLevel &&
          ci.selectedSweetness === item.selectedSweetness &&
          ci.selectedIceLevel === item.selectedIceLevel &&
          JSON.stringify(ci.selectedAddOns) === JSON.stringify(item.selectedAddOns)
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        const currentItem = updated[existingIndex];
        const newQuantity = currentItem.quantity + item.quantity;
        const unitPrice = currentItem.itemTotal / currentItem.quantity;
        updated[existingIndex] = {
          ...currentItem,
          quantity: newQuantity,
          itemTotal: unitPrice * newQuantity,
        };
        return updated;
      }

      return [...prev, item];
    });

    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(cartItemId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) => {
        if (item.cartItemId === cartItemId) {
          const unitPrice = item.itemTotal / item.quantity;
          return {
            ...item,
            quantity: newQty,
            itemTotal: unitPrice * newQty,
          };
        }
        return item;
      })
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleProceedToCheckout = (voucher: SwiggyVoucher | null, type: 'delivery' | 'pickup') => {
    setAppliedVoucher(voucher);
    setOrderType(type);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderPlaced = (order: OrderState) => {
    setActiveOrder(order);
    setCartItems([]);
    setIsCheckoutOpen(false);
    setIsTrackerOpen(true);
  };

  const scrollToBooking = () => {
    navigateToPage('booking');
  };

  const scrollToMenu = () => {
    navigateToPage('menu');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#1C1917] font-sans selection:bg-[#C2542C] selection:text-white antialiased">
      
      {/* Header Bar */}
      <Header
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBooking={scrollToBooking}
        onOpenAiConcierge={() => setIsAiConciergeOpen(true)}
        onOpenAdmin={() => setIsAdminOpen(true)}
        activeBooking={activeBooking}
        activeTab={activeTab}
        setActiveTab={navigateToPage}
      />

      {/* Page Breadcrumb / Quick View Bar */}
      <div className="bg-[#F5EFE6] border-b border-[#EADFCF] py-2.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-2">
            <span className="text-[#786C5E]">Location:</span>
            <span className="font-serif font-bold text-[#1C1917] capitalize flex items-center gap-1">
              {activeTab === 'home' && '📍 Home • Amaya Experience Japanese Bistro'}
              {activeTab === 'menu' && '🍱 Online Ordering & Custom Menu'}
              {activeTab === 'booking' && '⛩️ Swiggy Dineout Table Reservation'}
              {activeTab === 'story' && '🌸 Ambience, Reviews & Instagram Story'}
              {activeTab === 'location' && '🗺️ Location, Google Maps & Directions'}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-2">
            {['home', 'menu', 'booking', 'story', 'location'].map((pg) => (
              <button
                key={pg}
                onClick={() => navigateToPage(pg)}
                className={`px-3 py-1 rounded-full font-bold text-[11px] capitalize cursor-pointer transition-all ${
                  activeTab === pg
                    ? 'bg-[#C2542C] text-white'
                    : 'bg-white/60 text-[#5C5246] hover:bg-white'
                }`}
              >
                {pg === 'home' ? 'Home' : pg === 'booking' ? 'Table Booking' : pg}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main>
        {/* PAGE 1: HOME PAGE */}
        {activeTab === 'home' && (
          <div>
            <Hero
              onOpenOrder={() => navigateToPage('menu')}
              onOpenBooking={() => navigateToPage('booking')}
              onOpenAiConcierge={() => setIsAiConciergeOpen(true)}
            />

            {/* Quick Teaser Cards for Pages */}
            <div className="py-12 px-4 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div
                onClick={() => navigateToPage('menu')}
                className="bg-white p-6 rounded-3xl border border-[#EADFCF] shadow-xs hover:shadow-md transition-all cursor-pointer group space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#C2542C]/10 text-[#C2542C] flex items-center justify-center font-serif text-2xl font-bold group-hover:scale-110 transition-transform">
                  🍱
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">Explore Full Menu</h3>
                <p className="text-xs text-[#786C5E]">Volcano Salmon Rolls, Truffle Dim Sum, Artisanal Boba & Basque Cheesecakes.</p>
                <span className="inline-block text-xs font-bold text-[#C2542C] group-hover:underline">Open Menu Page →</span>
              </div>

              <div
                onClick={() => navigateToPage('booking')}
                className="bg-white p-6 rounded-3xl border border-[#EADFCF] shadow-xs hover:shadow-md transition-all cursor-pointer group space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FC8019]/10 text-[#FC8019] flex items-center justify-center font-serif text-2xl font-bold group-hover:scale-110 transition-transform">
                  ⛩️
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">Reserve Table via Swiggy</h3>
                <p className="text-xs text-[#786C5E]">Book Zen booths or Omakase counter with 15% instant cashback via Swiggy Dineout.</p>
                <span className="inline-block text-xs font-bold text-[#FC8019] group-hover:underline">Open Booking Page →</span>
              </div>

              <div
                onClick={() => navigateToPage('location')}
                className="bg-white p-6 rounded-3xl border border-[#EADFCF] shadow-xs hover:shadow-md transition-all cursor-pointer group space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#6A8D73]/10 text-[#4E6E56] flex items-center justify-center font-serif text-2xl font-bold group-hover:scale-110 transition-transform">
                  📍
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1C1917]">Location & Directions</h3>
                <p className="text-xs text-[#786C5E]">Ruikar Colony, Kolhapur • Open 12 PM - 11 PM Daily • Free Valet Parking.</p>
                <span className="inline-block text-xs font-bold text-[#4E6E56] group-hover:underline">View Google Maps →</span>
              </div>
            </div>

            {/* Featured Menu Highlights Preview */}
            <MenuSection
              onSelectItem={(item) => setSelectedCustomizerItem(item)}
              onOpenAiConcierge={() => setIsAiConciergeOpen(true)}
            />
          </div>
        )}

        {/* PAGE 2: MENU PAGE */}
        {activeTab === 'menu' && (
          <div className="animate-in fade-in duration-300">
            <MenuSection
              onSelectItem={(item) => setSelectedCustomizerItem(item)}
              onOpenAiConcierge={() => setIsAiConciergeOpen(true)}
            />
          </div>
        )}

        {/* PAGE 3: TABLE BOOKING PAGE */}
        {activeTab === 'booking' && (
          <div className="animate-in fade-in duration-300">
            <TableBookingSection
              onBookingConfirmed={(confirmation) => setActiveBooking(confirmation)}
              activeBooking={activeBooking}
            />
          </div>
        )}

        {/* PAGE 4: AMBIENCE & INSTAGRAM STORY PAGE */}
        {activeTab === 'story' && (
          <div className="animate-in fade-in duration-300">
            <InstagramFeed />
          </div>
        )}

        {/* PAGE 5: LOCATION & HOURS PAGE */}
        {activeTab === 'location' && (
          <div className="animate-in fade-in duration-300">
            <LocationSection />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenBooking={scrollToBooking}
        onOpenAdmin={() => setIsAdminOpen(true)}
      />

      {/* Item Customization Modal */}
      <ItemCustomizerModal
        item={selectedCustomizerItem}
        onClose={() => setSelectedCustomizerItem(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      {/* Order Checkout Modal */}
      <OrderCheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        voucher={appliedVoucher}
        orderType={orderType}
        onOrderPlaced={handleOrderPlaced}
      />

      {/* Live Order Tracker Modal */}
      {isTrackerOpen && (
        <OrderTracker
          order={activeOrder}
          onClose={() => setIsTrackerOpen(false)}
        />
      )}

      {/* Gemini AI Concierge Modal */}
      <AiConciergeModal
        isOpen={isAiConciergeOpen}
        onClose={() => setIsAiConciergeOpen(false)}
        onAddToCart={handleAddToCart}
      />

      {/* Staff & Manager Admin Portal Modal */}
      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

    </div>
  );
}
