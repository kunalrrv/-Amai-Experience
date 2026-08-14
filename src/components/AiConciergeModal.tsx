import React, { useState } from 'react';
import { X, Sparkles, Send, ShoppingBag, Check } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem, CartItem } from '../types';

interface AiConciergeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (cartItem: CartItem) => void;
}

export const AiConciergeModal: React.FC<AiConciergeModalProps> = ({ isOpen, onClose, onAddToCart }) => {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState<string | null>(null);
  const [suggestedItems, setSuggestedItems] = useState<string[]>([]);
  const [addedItems, setAddedItems] = useState<string[]>([]);

  const samplePrompts = [
    'Recommend a romantic 3-course Asian dinner for 2 under ₹1400',
    'What drink pairs best with Volcano Salmon Roll?',
    'Top vegan boba tea & dim sum combination?',
    'What are your best-selling Japanese desserts?',
  ];

  const handleAsk = async (promptToUse?: string) => {
    const q = promptToUse || query;
    if (!q.trim()) return;

    setLoading(true);
    setRecommendation(null);
    setSuggestedItems([]);

    try {
      const res = await fetch('/api/gemini/concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userQuery: q }),
      });

      const data = await res.json();
      setRecommendation(data.recommendation);
      setSuggestedItems(data.suggestedItems || []);
    } catch (err) {
      console.error(err);
      setRecommendation(
        'We highly recommend our signature Volcano Salmon Roll paired with a Brown Sugar Boba Tea and Basque Burnt Cheesecake!'
      );
      setSuggestedItems([
        'Volcano Salmon Roll (8 Pcs)',
        'Signature Brown Sugar Boba Milk Tea',
        'Amaya Signature Basque Burnt Cheesecake',
      ]);
    } finally {
      setLoading(false);
    }
  };

  const addSuggestedItemToCart = (itemName: string) => {
    // Find matching item in MENU_ITEMS
    const match = MENU_ITEMS.find(
      (i) => i.name.toLowerCase().includes(itemName.toLowerCase()) || itemName.toLowerCase().includes(i.name.toLowerCase())
    );

    if (match) {
      const cartItem: CartItem = {
        cartItemId: `${match.id}-${Date.now()}`,
        menuItem: match,
        quantity: 1,
        selectedAddOns: [],
        itemTotal: match.price,
      };
      onAddToCart(cartItem);
      setAddedItems([...addedItems, itemName]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="bg-[#FAF7F2] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl border border-[#EADFCF] flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#1C1917] to-[#292524] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#6A8D73] text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-serif text-1xl font-bold">Amaya AI Culinary Concierge</h3>
              <p className="text-xs text-gray-300">Powered by Gemini AI • Dish Sommelier & Pairing Expert</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-[#1C1917]">
          
          {/* Quick Prompts */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#786C5E] mb-2">
              Try Asking
            </label>
            <div className="flex flex-wrap gap-2">
              {samplePrompts.map((p) => (
                <button
                  key={p}
                  onClick={() => {
                    setQuery(p);
                    handleAsk(p);
                  }}
                  className="px-3.5 py-2 rounded-xl bg-white border border-[#EADFCF] hover:border-[#C2542C] text-xs font-semibold text-[#5C5246] hover:text-[#C2542C] transition-all cursor-pointer shadow-2xs text-left"
                >
                  ✨ "{p}"
                </button>
              ))}
            </div>
          </div>

          {/* User Input Form */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ask for recommendations, boba pairings, or dietary advice..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
              className="flex-1 px-4 py-3 rounded-2xl bg-white border border-[#EADFCF] text-xs font-medium text-[#1C1917] focus:outline-none focus:border-[#C2542C] shadow-xs"
            />
            <button
              onClick={() => handleAsk()}
              disabled={loading || !query.trim()}
              className="px-5 py-3 rounded-2xl bg-[#C2542C] hover:bg-[#A33E1A] text-white font-bold text-xs transition-all cursor-pointer disabled:opacity-50 flex items-center gap-1.5 shadow-xs"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Ask AI</span>
            </button>
          </div>

          {/* AI Response Display */}
          {loading && (
            <div className="p-8 text-center space-y-3 bg-white rounded-2xl border border-[#EADFCF]">
              <div className="w-8 h-8 border-3 border-[#C2542C] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="font-serif text-sm font-bold text-[#1C1917]">Consulting Amai Chef Sommelier...</p>
              <p className="text-xs text-[#786C5E]">Matching flavor notes, tea aromatics, and menu pairings.</p>
            </div>
          )}

          {recommendation && !loading && (
            <div className="p-6 rounded-3xl bg-white border border-[#EADFCF] shadow-xs space-y-4 animate-in fade-in duration-300">
              <div className="flex items-center gap-2 text-xs font-bold text-[#6A8D73]">
                <Sparkles className="w-4 h-4" />
                <span>Recommendation</span>
              </div>

              <div className="text-xs sm:text-sm text-[#1C1917] leading-relaxed whitespace-pre-line font-medium">
                {recommendation}
              </div>

              {/* Suggested Dish Quick Add Buttons */}
              {suggestedItems.length > 0 && (
                <div className="pt-4 border-t border-[#F5EFE6] space-y-2">
                  <p className="text-xs font-bold text-[#786C5E] uppercase tracking-wider">
                    Quick Add Mentioned Items to Cart
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {suggestedItems.map((itemName) => {
                      const isAdded = addedItems.includes(itemName);
                      return (
                        <button
                          key={itemName}
                          onClick={() => addSuggestedItemToCart(itemName)}
                          disabled={isAdded}
                          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                            isAdded
                              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                              : 'bg-[#C2542C] text-white hover:bg-[#A33E1A] shadow-xs'
                          }`}
                        >
                          {isAdded ? (
                            <>
                              <Check className="w-3.5 h-3.5" /> Added
                            </>
                          ) : (
                            <>
                              <ShoppingBag className="w-3.5 h-3.5" /> Add {itemName}
                            </>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-[#F5EFE6] border-t border-[#EADFCF] text-center">
          <p className="text-[11px] text-[#786C5E]">
            Amai AI Concierge utilizes real-time menu knowledge to personalize your Asian dining experience.
          </p>
        </div>

      </div>
    </div>
  );
};
