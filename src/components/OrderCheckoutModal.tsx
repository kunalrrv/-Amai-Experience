import React, { useState } from 'react';
import { X, ShieldCheck, MapPin, Phone, User, CreditCard, ArrowRight, CheckCircle2 } from 'lucide-react';
import { CartItem, SwiggyVoucher, OrderState } from '../types';

interface OrderCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  voucher: SwiggyVoucher | null;
  orderType: 'delivery' | 'pickup';
  onOrderPlaced: (order: OrderState) => void;
}

export const OrderCheckoutModal: React.FC<OrderCheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  voucher,
  orderType,
  onOrderPlaced,
}) => {
  if (!isOpen) return null;

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('Flat 402, Royal Palms, Tarabai Park, Kolhapur');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Swiggy Pay' | 'Card' | 'COD'>('UPI');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);
  const discount = voucher && subtotal >= voucher.minOrder ? Math.round((subtotal * voucher.discountPercentage) / 100) : 0;
  const deliveryFee = orderType === 'delivery' ? (subtotal > 499 ? 0 : 45) : 0;
  const taxes = Math.round(subtotal * 0.05);
  const total = Math.max(0, subtotal - discount + deliveryFee + taxes);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerPhone) return;

    setIsSubmitting(true);

    const newOrderPayload: Partial<OrderState> = {
      orderId: 'AMAYA-SWG-' + Math.floor(100000 + Math.random() * 900000),
      items: cartItems,
      orderType,
      address: orderType === 'delivery' ? address : 'Self Pickup: Amaya Experience, Ruikar Colony, Kolhapur',
      customerName,
      customerPhone,
      paymentMethod,
      subtotal,
      discount,
      deliveryFee,
      taxes,
      total,
      status: 'confirmed',
      estimatedMinutes: 32,
      placedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      riderName: 'Vikram Singh (Swiggy Partner)',
      riderPhone: '+91 98765 43210',
    };

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newOrderPayload),
      });
      const data = await res.json();

      setIsSubmitting(false);
      onOrderPlaced(data.order || (newOrderPayload as OrderState));
      onClose();
    } catch (err) {
      console.error('Order submission error:', err);
      setIsSubmitting(false);
      onOrderPlaced(newOrderPayload as OrderState);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF7F2] w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-[#EADFCF] flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-[#FAF7F2] border-b border-[#EADFCF] flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#FC8019] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Swiggy Express Checkout
            </div>
            <h3 className="font-serif text-2xl font-bold text-[#1C1917]">Complete Your Order</h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-[#F5EFE6] text-[#1C1917] hover:bg-[#EAE0D2] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5 flex-1 text-[#1C1917]">
          
          {/* Customer Info */}
          <div className="space-y-3">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E]">
              Contact & Delivery Details
            </label>

            <div>
              <div className="relative">
                <User className="w-4 h-4 absolute left-3.5 top-3 text-[#786C5E]" />
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-medium focus:outline-none focus:border-[#C2542C]"
                />
              </div>
            </div>

            <div>
              <div className="relative">
                <Phone className="w-4 h-4 absolute left-3.5 top-3 text-[#786C5E]" />
                <input
                  type="tel"
                  required
                  placeholder="Mobile Number (for Swiggy SMS tracking)"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#EADFCF] text-xs font-medium focus:outline-none focus:border-[#C2542C]"
                />
              </div>
            </div>

            {orderType === 'delivery' && (
              <div>
                <div className="relative">
                  <MapPin className="w-4 h-4 absolute left-3.5 top-3 text-[#786C5E]" />
                  <textarea
                    required
                    rows={2}
                    placeholder="Complete Delivery Address & Landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl bg-white border border-[#EADFCF] text-xs font-medium focus:outline-none focus:border-[#C2542C]"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E]">
              Select Payment Method
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'UPI', label: '📱 Instant UPI (GPay/PhonePe)', desc: 'Fastest & Zero Fee' },
                { id: 'Swiggy Pay', label: '🟧 Swiggy Pay Wallet', desc: '10% Extra Cashback' },
                { id: 'Card', label: '💳 Credit / Debit Card', desc: 'Visa, MasterCard, Amex' },
                { id: 'COD', label: '💵 Cash on Delivery', desc: 'Pay on Doorstep' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`p-3 rounded-2xl border text-xs text-left transition-all cursor-pointer ${
                    paymentMethod === m.id
                      ? 'bg-[#C2542C]/10 border-[#C2542C] text-[#C2542C] font-bold'
                      : 'bg-white border-[#EADFCF] text-[#5C5246] hover:bg-[#F5EFE6]'
                  }`}
                >
                  <p className="font-bold">{m.label}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5">{m.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* Order Summary Box */}
          <div className="p-4 rounded-2xl bg-[#F5EFE6] border border-[#EADFCF] space-y-1.5 text-xs text-[#5C5246]">
            <div className="flex justify-between font-bold text-[#1C1917] pb-1 border-b border-[#EADFCF]">
              <span>Items ({cartItems.length})</span>
              <span>₹{subtotal}</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#C2542C]">
                <span>Swiggy Offer Discount</span>
                <span>-₹{discount}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span>
            </div>
            <div className="flex justify-between">
              <span>GST & Packing</span>
              <span>₹{taxes}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-[#EADFCF] font-bold text-sm text-[#1C1917]">
              <span>Total Payable</span>
              <span className="text-[#C2542C] text-base">₹{total}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#C2542C] hover:bg-[#A33E1A] text-white font-bold text-sm transition-all shadow-md cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? (
              <span>Connecting to Swiggy Express...</span>
            ) : (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Pay ₹{total} & Confirm Order</span>
              </>
            )}
          </button>

        </form>

      </div>
    </div>
  );
};
