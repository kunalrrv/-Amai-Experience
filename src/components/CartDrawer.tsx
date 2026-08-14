import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ShieldCheck, Tag, ArrowRight, Check } from 'lucide-react';
import { CartItem, SwiggyVoucher } from '../types';
import { SWIGGY_VOUCHERS } from '../data/menu';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: (appliedVoucher: SwiggyVoucher | null, orderType: 'delivery' | 'pickup') => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [selectedVoucherCode, setSelectedVoucherCode] = useState<string>('AMAIEXPRESS10');

  const subtotal = cartItems.reduce((sum, item) => sum + item.itemTotal, 0);

  // Voucher calculation
  const currentVoucher = SWIGGY_VOUCHERS.find((v) => v.code === selectedVoucherCode) || null;
  const discountAmount =
    currentVoucher && subtotal >= currentVoucher.minOrder
      ? Math.round((subtotal * currentVoucher.discountPercentage) / 100)
      : 0;

  const deliveryFee = orderType === 'delivery' ? (subtotal > 499 || subtotal === 0 ? 0 : 45) : 0;
  const taxes = Math.round(subtotal * 0.05); // 5% GST
  const finalTotal = Math.max(0, subtotal - discountAmount + deliveryFee + taxes);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden animate-in fade-in duration-200">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#FAF7F2] border-l border-[#EADFCF] shadow-2xl flex flex-col justify-between">
          
          {/* Header */}
          <div className="p-6 bg-[#FAF7F2] border-b border-[#EADFCF] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-[#C2542C] text-white flex items-center justify-center font-bold shadow-xs">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-xl font-bold text-[#1C1917]">Your Order Cart</h2>
                <p className="text-xs text-[#786C5E] flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#FC8019]" /> Fulfilled via Swiggy Express
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#F5EFE6] hover:bg-[#EAE0D2] text-[#1C1917] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery / Pickup Toggle */}
          <div className="px-6 py-3 bg-[#F5EFE6] border-b border-[#EADFCF] flex items-center gap-2">
            <button
              onClick={() => setOrderType('delivery')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                orderType === 'delivery'
                  ? 'bg-[#1C1917] text-white shadow-xs'
                  : 'bg-transparent text-[#5C5246] hover:bg-[#EAE0D2]'
              }`}
            >
              🚀 Swiggy Express Delivery (~35m)
            </button>
            <button
              onClick={() => setOrderType('pickup')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                orderType === 'pickup'
                  ? 'bg-[#1C1917] text-white shadow-xs'
                  : 'bg-transparent text-[#5C5246] hover:bg-[#EAE0D2]'
              }`}
            >
              🍱 Self Pickup (Ruikar Colony)
            </button>
          </div>

          {/* Cart Item List */}
          <div className="p-6 overflow-y-auto flex-1 space-y-4 divide-y divide-[#EADFCF]">
            {cartItems.length === 0 ? (
              <div className="text-center py-16 space-y-3">
                <div className="w-16 h-16 rounded-full bg-[#F5EFE6] text-[#786C5E] flex items-center justify-center mx-auto text-2xl font-serif">
                  甘
                </div>
                <p className="font-serif font-bold text-lg text-[#1C1917]">Your cart is currently empty</p>
                <p className="text-xs text-[#786C5E] max-w-xs mx-auto">
                  Explore our menu to add sushi, dim sum, artisanal boba, and Basque cheesecakes!
                </p>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.cartItemId} className="pt-4 first:pt-0 space-y-2">
                  <div className="flex items-start justify-between gap-3">
                    <img
                      src={item.menuItem.image}
                      alt={item.menuItem.name}
                      className="w-16 h-16 rounded-2xl object-cover shrink-0 border border-[#EADFCF]"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif font-bold text-sm text-[#1C1917] truncate">
                        {item.menuItem.name}
                      </h4>
                      <p className="text-xs font-bold text-[#C2542C]">₹{item.itemTotal}</p>

                      {/* Customization Details */}
                      <div className="text-[11px] text-[#786C5E] space-y-0.5 mt-1">
                        {item.selectedSpiceLevel && <div>Spice: {item.selectedSpiceLevel}</div>}
                        {item.selectedSweetness && <div>Sweetness: {item.selectedSweetness}</div>}
                        {item.selectedIceLevel && <div>Ice: {item.selectedIceLevel}</div>}
                        {item.selectedAddOns.length > 0 && (
                          <div>
                            Add-ons: {item.selectedAddOns.map((a) => `${a.name} (+₹${a.price})`).join(', ')}
                          </div>
                        )}
                        {item.specialInstructions && (
                          <div className="italic text-gray-500">Note: "{item.specialInstructions}"</div>
                        )}
                      </div>
                    </div>

                    {/* Quantity Adjustment */}
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        onClick={() => onRemoveItem(item.cartItemId)}
                        className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-xl border border-[#EADFCF]">
                        <button
                          onClick={() => onUpdateQuantity(item.cartItemId, item.quantity - 1)}
                          className="text-[#1C1917] p-0.5 hover:bg-gray-100 rounded cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-bold text-xs">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQuantity(item.cartItemId, item.quantity + 1)}
                          className="text-[#1C1917] p-0.5 hover:bg-gray-100 rounded cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Swiggy Voucher Selector */}
            {cartItems.length > 0 && (
              <div className="pt-4 space-y-2">
                <label className="text-xs font-bold text-[#786C5E] uppercase tracking-wider flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5 text-[#C2542C]" /> Swiggy Vouchers & Offers
                </label>
                <div className="space-y-1.5">
                  {SWIGGY_VOUCHERS.map((voucher) => (
                    <button
                      key={voucher.code}
                      onClick={() => setSelectedVoucherCode(voucher.code)}
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs text-left transition-all cursor-pointer ${
                        selectedVoucherCode === voucher.code
                          ? 'bg-[#C2542C]/10 border-[#C2542C] text-[#C2542C]'
                          : 'bg-white border-[#EADFCF] text-[#5C5246] hover:bg-[#F5EFE6]'
                      }`}
                    >
                      <div>
                        <span className="font-bold block">{voucher.code}</span>
                        <span className="text-[10px] text-gray-500">{voucher.description}</span>
                      </div>
                      {selectedVoucherCode === voucher.code && <Check className="w-4 h-4 text-[#C2542C]" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Cart Footer Calculations & Checkout */}
          {cartItems.length > 0 && (
            <div className="p-6 bg-[#F5EFE6] border-t border-[#EADFCF] space-y-3">
              <div className="space-y-1 text-xs text-[#5C5246]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1C1917]">₹{subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#C2542C] font-semibold">
                    <span>Swiggy Voucher Discount ({currentVoucher?.code})</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Delivery Charge</span>
                  <span>{deliveryFee === 0 ? <strong className="text-emerald-700">FREE</strong> : `₹${deliveryFee}`}</span>
                </div>
                <div className="flex justify-between">
                  <span>Restaurant Taxes & Packing (5%)</span>
                  <span>₹{taxes}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EADFCF] text-sm font-bold text-[#1C1917]">
                  <span>Grand Total</span>
                  <span className="text-base text-[#C2542C]">₹{finalTotal}</span>
                </div>
              </div>

              <button
                onClick={() => onProceedToCheckout(currentVoucher, orderType)}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#C2542C] hover:bg-[#A33E1A] text-white font-bold text-sm transition-all shadow-md cursor-pointer group"
              >
                <span>Proceed to Swiggy Checkout</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
