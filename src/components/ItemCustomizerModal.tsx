import React, { useState } from 'react';
import { X, Plus, Minus, Check, ShoppingBag, Sparkles } from 'lucide-react';
import { MenuItem, CartItem } from '../types';

interface ItemCustomizerModalProps {
  item: MenuItem | null;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const ItemCustomizerModal: React.FC<ItemCustomizerModalProps> = ({
  item,
  onClose,
  onAddToCart,
}) => {
  if (!item) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedSpiceLevel, setSelectedSpiceLevel] = useState<string>(
    item.category === 'sushi' || item.category === 'dimsum' ? 'Mild Jalapeño Touch' : ''
  );
  const [selectedSweetness, setSelectedSweetness] = useState<string>(
    item.category === 'boba' ? '100% Original Sweetness' : ''
  );
  const [selectedIceLevel, setSelectedIceLevel] = useState<string>(
    item.category === 'boba' ? 'Standard Chilled Ice' : ''
  );
  const [selectedAddOns, setSelectedAddOns] = useState<{ name: string; price: number }[]>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Calculate add-ons price
  const addOnsTotal = selectedAddOns.reduce((sum, addOn) => sum + addOn.price, 0);
  const unitPrice = item.price + addOnsTotal;
  const totalPrice = unitPrice * quantity;

  const toggleAddOn = (name: string, price: number) => {
    const exists = selectedAddOns.some((a) => a.name === name);
    if (exists) {
      setSelectedAddOns(selectedAddOns.filter((a) => a.name !== name));
    } else {
      setSelectedAddOns([...selectedAddOns, { name, price }]);
    }
  };

  const handleAdd = () => {
    const cartItem: CartItem = {
      cartItemId: `${item.id}-${Date.now()}`,
      menuItem: item,
      quantity,
      selectedSpiceLevel,
      selectedSweetness,
      selectedIceLevel,
      selectedAddOns,
      specialInstructions,
      itemTotal: totalPrice,
    };
    onAddToCart(cartItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF7F2] w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl border border-[#EADFCF] flex flex-col max-h-[90vh]">
        
        {/* Header with Image & Title */}
        <div className="relative h-48 sm:h-56 overflow-hidden bg-[#1C1917]">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/80 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              {item.dietary === 'veg' && (
                <span className="bg-emerald-600 text-white px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
                  Pure Veg
                </span>
              )}
              {item.dietary === 'vegan' && (
                <span className="bg-green-700 text-white px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
                  100% Vegan
                </span>
              )}
              {item.dietary === 'non-veg' && (
                <span className="bg-amber-700 text-white px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider">
                  Non-Veg
                </span>
              )}
              {item.japaneseName && (
                <span className="text-gray-300 font-serif text-xs">{item.japaneseName}</span>
              )}
            </div>
            <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight">{item.name}</h3>
            <p className="text-xs text-gray-200 mt-1 line-clamp-2">{item.description}</p>
          </div>
        </div>

        {/* Customization Options Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#1C1917]">
          
          {/* Boba Sweetness & Ice */}
          {item.category === 'boba' && (
            <>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E] mb-2">
                  Sweetness Level
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {['100% Original Sweetness', '70% Less Sweet', '50% Half Sweetness', '30% Micro Sweetness'].map(
                    (level) => (
                      <button
                        key={level}
                        type="button"
                        onClick={() => setSelectedSweetness(level)}
                        className={`px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-all cursor-pointer ${
                          selectedSweetness === level
                            ? 'bg-[#C2542C] text-white border-[#C2542C] shadow-xs'
                            : 'bg-white text-[#5C5246] border-[#EADFCF] hover:bg-[#F5EFE6]'
                        }`}
                      >
                        {level}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E] mb-2">
                  Ice Level
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Standard Chilled Ice', 'Less Ice', 'No Ice'].map((ice) => (
                    <button
                      key={ice}
                      type="button"
                      onClick={() => setSelectedIceLevel(ice)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                        selectedIceLevel === ice
                          ? 'bg-[#C2542C] text-white border-[#C2542C] shadow-xs'
                          : 'bg-white text-[#5C5246] border-[#EADFCF] hover:bg-[#F5EFE6]'
                      }`}
                    >
                      {ice}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Spice Options for Sushi / Dim Sum / Ramen */}
          {(item.category === 'sushi' || item.category === 'dimsum' || item.category === 'bowls') && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E] mb-2">
                Spice & Seasoning Preference
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {['Mild Jalapeño Touch', 'Medium Fiery Mayo', 'Extra Spicy Wasabi Glaze'].map((spice) => (
                  <button
                    key={spice}
                    type="button"
                    onClick={() => setSelectedSpiceLevel(spice)}
                    className={`px-3 py-2 rounded-xl text-xs font-semibold border text-center transition-all cursor-pointer ${
                      selectedSpiceLevel === spice
                        ? 'bg-[#C2542C] text-white border-[#C2542C] shadow-xs'
                        : 'bg-white text-[#5C5246] border-[#EADFCF] hover:bg-[#F5EFE6]'
                    }`}
                  >
                    {spice}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Custom Add-ons if available */}
          {item.customizations && item.customizations.length > 0 && (
            <div className="space-y-4">
              {item.customizations.map((cust) => (
                <div key={cust.id}>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E] mb-2">
                    {cust.name}
                  </label>
                  <div className="space-y-2">
                    {cust.options.map((opt) => {
                      const isSelected = selectedAddOns.some((a) => a.name === opt.label);
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => toggleAddOn(opt.label, opt.extraPrice)}
                          className={`w-full flex items-center justify-between p-3 rounded-2xl border text-xs font-semibold transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#C2542C]/10 border-[#C2542C] text-[#C2542C]'
                              : 'bg-white border-[#EADFCF] text-[#5C5246] hover:bg-[#F5EFE6]'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <div
                              className={`w-4 h-4 rounded-md border flex items-center justify-center ${
                                isSelected ? 'bg-[#C2542C] border-[#C2542C] text-white' : 'border-[#C2542C]'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3" />}
                            </div>
                            <span>{opt.label}</span>
                          </div>
                          {opt.extraPrice > 0 && (
                            <span className="font-bold text-[#C2542C]">+₹{opt.extraPrice}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Special Chef Instructions */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E] mb-1.5">
              Special Chef Instructions
            </label>
            <input
              type="text"
              placeholder="e.g. Extra ginger on side, soy sauce separate, no sesame..."
              value={specialInstructions}
              onChange={(e) => setSpecialInstructions(e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl bg-white border border-[#EADFCF] text-xs focus:outline-none focus:border-[#C2542C]"
            />
          </div>

        </div>

        {/* Modal Footer: Quantity Counter & Add Button */}
        <div className="p-4 sm:p-6 bg-[#F5EFE6] border-t border-[#EADFCF] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-2xl border border-[#EADFCF] shadow-xs">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="p-1 rounded-lg hover:bg-gray-100 text-[#1C1917] cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-bold text-sm w-6 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="p-1 rounded-lg hover:bg-gray-100 text-[#1C1917] cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#C2542C] hover:bg-[#A33E1A] text-white font-bold text-sm transition-all shadow-md cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Add to Cart • ₹{totalPrice}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
