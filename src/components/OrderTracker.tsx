import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Clock, Phone, MapPin, ShieldCheck, ChevronRight, Copy, Check } from 'lucide-react';
import { OrderState } from '../types';

interface OrderTrackerProps {
  order: OrderState | null;
  onClose: () => void;
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({ order, onClose }) => {
  if (!order) return null;

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [copied, setCopied] = useState(false);

  // Auto step progression simulation
  useEffect(() => {
    const timer1 = setTimeout(() => setCurrentStep(2), 5000);
    const timer2 = setTimeout(() => setCurrentStep(3), 12000);
    const timer3 = setTimeout(() => setCurrentStep(4), 20000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  const steps = [
    { step: 1, label: 'Order Received', desc: 'Sent to Amaya Experience Kitchen' },
    { step: 2, label: 'Chef Preparing', desc: 'Handcrafting your sushi & boba' },
    { step: 3, label: 'Rider Assigned', desc: 'Vikram (Swiggy) picking up order' },
    { step: 4, label: 'Out for Delivery', desc: 'On the way to your address' },
    { step: 5, label: 'Delivered', desc: 'Enjoy your Amaya Experience!' },
  ];

  const copyOrderId = () => {
    navigator.clipboard.writeText(order.orderId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF7F2] w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl border border-[#EADFCF] flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-[#1C1917] text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#FC8019] uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" /> Live Swiggy Delivery Tracking
            </div>
            <div className="flex items-center gap-2 mt-1">
              <h3 className="font-serif text-xl font-bold">{order.orderId}</h3>
              <button
                onClick={copyOrderId}
                className="text-gray-400 hover:text-white p-1 rounded cursor-pointer"
                title="Copy Order ID"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#1C1917]">
          
          {/* Estimated Arrival Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#C2542C]/10 to-[#E07A5F]/10 border border-[#C2542C]/30 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C2542C]">Estimated Arrival</p>
              <p className="font-serif text-2xl font-bold text-[#1C1917]">
                {Math.max(5, order.estimatedMinutes - (currentStep - 1) * 7)} mins
              </p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-[#C2542C] text-white flex items-center justify-center font-bold text-lg shadow-xs">
              <Clock className="w-6 h-6 animate-pulse" />
            </div>
          </div>

          {/* Step Progress Tracker */}
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-[#786C5E]">Delivery Progress</p>
            <div className="relative pl-6 border-l-2 border-[#EADFCF] space-y-6">
              {steps.map((s) => {
                const isDone = currentStep >= s.step;
                const isCurrent = currentStep === s.step;
                return (
                  <div key={s.step} className="relative group">
                    {/* Circle Bullet */}
                    <div
                      className={`absolute -left-[31px] top-0.5 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                        isDone
                          ? 'bg-[#C2542C] text-white shadow-xs'
                          : 'bg-[#EADFCF] text-[#786C5E]'
                      }`}
                    >
                      {isDone ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.step}
                    </div>

                    <div>
                      <h4
                        className={`text-sm font-bold ${
                          isCurrent ? 'text-[#C2542C]' : isDone ? 'text-[#1C1917]' : 'text-[#786C5E]'
                        }`}
                      >
                        {s.label}
                      </h4>
                      <p className="text-xs text-[#786C5E]">{s.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Swiggy Rider Details Box */}
          <div className="p-4 rounded-2xl bg-white border border-[#EADFCF] shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FC8019] text-white font-bold flex items-center justify-center text-sm shadow-xs">
                S
              </div>
              <div>
                <p className="text-xs font-bold text-[#1C1917]">{order.riderName}</p>
                <p className="text-[11px] text-[#786C5E]">Swiggy Express Delivery Executive</p>
              </div>
            </div>

            <a
              href={`tel:${order.riderPhone}`}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F5EFE6] hover:bg-[#EAE0D2] text-[#1C1917] font-bold text-xs border border-[#EADFCF]"
            >
              <Phone className="w-3.5 h-3.5 text-[#C2542C]" /> Call Rider
            </a>
          </div>

          {/* Itemized Order Details */}
          <div className="p-4 rounded-2xl bg-[#F5EFE6] border border-[#EADFCF] space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#786C5E]">Order Summary</p>
            <div className="divide-y divide-[#EADFCF] text-xs">
              {order.items.map((i) => (
                <div key={i.cartItemId} className="py-1.5 flex justify-between">
                  <span>
                    {i.quantity}x {i.menuItem.name}
                  </span>
                  <span className="font-bold">₹{i.itemTotal}</span>
                </div>
              ))}
              <div className="pt-2 flex justify-between font-bold text-[#1C1917] text-sm">
                <span>Grand Total Paid ({order.paymentMethod})</span>
                <span className="text-[#C2542C]">₹{order.total}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F5EFE6] border-t border-[#EADFCF] text-center">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-[#1C1917] text-white text-xs font-bold hover:bg-[#292524] cursor-pointer"
          >
            Close & Return to Menu
          </button>
        </div>

      </div>
    </div>
  );
};
