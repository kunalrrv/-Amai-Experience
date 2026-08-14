import React, { useState, useEffect } from 'react';
import { Search, Sparkles, Plus, Star, Clock, Flame, ShieldCheck } from 'lucide-react';
import { MENU_ITEMS } from '../data/menu';
import { MenuItem, DietaryTag } from '../types';

interface MenuSectionProps {
  onSelectItem: (item: MenuItem) => void;
  onOpenAiConcierge: () => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectItem, onOpenAiConcierge }) => {
  const [liveMenuItems, setLiveMenuItems] = useState<MenuItem[]>(MENU_ITEMS);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDietary, setSelectedDietary] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch live menu items from backend API
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch('/api/menu');
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setLiveMenuItems(data);
          }
        }
      } catch (e) {
        console.warn('Using default local menu items');
      }
    };
    fetchMenu();
  }, []);

  const categories = [
    { id: 'all', label: '🍱 Full Menu' },
    { id: 'sushi', label: '🍣 Sushi & Sashimi' },
    { id: 'dimsum', label: '🥟 Dim Sum & Baos' },
    { id: 'bowls', label: '🍜 Ramen & Bowls' },
    { id: 'boba', label: '🧋 Artisanal Boba' },
    { id: 'desserts', label: '🍰 Basque & Desserts' },
    { id: 'combos', label: '🍱 Express Combos' },
  ];

  const filteredItems = liveMenuItems.filter((item) => {
    // Category match
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;

    // Dietary match
    if (selectedDietary === 'veg' && item.dietary !== 'veg' && item.dietary !== 'vegan') return false;
    if (selectedDietary === 'vegan' && item.dietary !== 'vegan') return false;
    if (selectedDietary === 'non-veg' && item.dietary !== 'non-veg') return false;
    if (selectedDietary === 'bestseller' && !item.isBestSeller) return false;

    // Search query match
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchName = item.name.toLowerCase().includes(q);
      const matchDesc = item.description.toLowerCase().includes(q);
      const matchJap = item.japaneseName?.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchJap) return false;
    }

    return true;
  });

  return (
    <section id="menu" className="py-12 bg-[#FAF7F2] border-b border-[#EADFCF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C2542C] tracking-widest uppercase mb-1">
              <span>Japanese & Pan-Asian Culinary Menu</span>
              <span className="w-2 h-2 rounded-full bg-[#C2542C]" />
              <span>Swiggy Express Partner</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1C1917]">
              Crafted for Your Craving
            </h2>
          </div>

          <button
            onClick={onOpenAiConcierge}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[#6A8D73]/15 text-[#4E6E56] hover:bg-[#6A8D73]/25 font-semibold text-xs border border-[#6A8D73]/30 transition-all cursor-pointer shadow-xs self-start md:self-auto"
          >
            <Sparkles className="w-4 h-4 text-[#4E6E56] animate-pulse" />
            <span>Need Dish Pairing Ideas? Ask AI Concierge</span>
          </button>
        </div>

        {/* Search & Filter Bar */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-4 top-3.5 text-[#786C5E]" />
              <input
                type="text"
                placeholder="Search sushi, dim sum, boba, basque cheesecake..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-[#EADFCF] text-xs font-medium text-[#1C1917] focus:outline-none focus:border-[#C2542C] shadow-xs"
              />
            </div>

            {/* Dietary Quick Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
              {[
                { id: 'all', label: 'All Diets' },
                { id: 'veg', label: '🌱 Pure Veg' },
                { id: 'vegan', label: '🌿 Vegan' },
                { id: 'non-veg', label: '🥩 Non-Veg' },
                { id: 'bestseller', label: '🔥 Best Sellers' },
              ].map((diet) => (
                <button
                  key={diet.id}
                  onClick={() => setSelectedDietary(diet.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                    selectedDietary === diet.id
                      ? 'bg-[#1C1917] text-white shadow-xs'
                      : 'bg-white text-[#5C5246] border border-[#EADFCF] hover:bg-[#F5EFE6]'
                  }`}
                >
                  {diet.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Tabs Scrollbar */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none border-b border-[#EADFCF]">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-[#C2542C] text-white shadow-md'
                    : 'bg-[#F5EFE6] text-[#5C5246] hover:bg-[#EAE0D2] border border-[#E3D7C5]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#EADFCF] p-8">
            <p className="font-serif text-xl font-bold text-[#1C1917]">No items found for your search</p>
            <p className="text-xs text-[#786C5E] mt-1">Try clearing filters or searching for something else like "sushi" or "boba".</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSelectedDietary('all');
                setSearchQuery('');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#C2542C] text-white text-xs font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-[#EADFCF] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                {/* Image Container */}
                <div className="relative h-48 overflow-hidden bg-[#1C1917]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
                    <div className="flex items-center gap-1.5">
                      {item.isBestSeller && (
                        <span className="bg-[#C2542C] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-xs">
                          <Flame className="w-3 h-3" /> Best Seller
                        </span>
                      )}
                      {item.isSwiggyChoice && (
                        <span className="bg-[#FC8019] text-white px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1 shadow-xs">
                          <ShieldCheck className="w-3 h-3" /> Swiggy Top Pick
                        </span>
                      )}
                    </div>

                    {/* Dietary indicator badge */}
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border text-white ${
                        item.dietary === 'veg' || item.dietary === 'vegan'
                          ? 'bg-emerald-600 border-emerald-500'
                          : 'bg-amber-700 border-amber-600'
                      }`}
                    >
                      {item.dietary === 'veg' ? 'Pure Veg' : item.dietary === 'vegan' ? 'Vegan' : 'Non-Veg'}
                    </span>
                  </div>

                  {/* Rating Overlay */}
                  <div className="absolute bottom-3 left-3 flex items-center gap-2 text-white text-xs font-semibold">
                    <span className="flex items-center gap-1 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-lg">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {item.rating} ({item.reviewCount})
                    </span>
                    {item.prepTimeMinutes && (
                      <span className="flex items-center gap-1 bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-lg text-[11px] text-gray-200">
                        <Clock className="w-3 h-3" /> {item.prepTimeMinutes}m prep
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="font-serif font-bold text-lg text-[#1C1917] group-hover:text-[#C2542C] transition-colors">
                        {item.name}
                      </h3>
                      {item.japaneseName && (
                        <span className="text-[11px] font-serif text-[#786C5E] shrink-0">
                          {item.japaneseName}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#5C5246] leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  {/* Price & Add Button */}
                  <div className="flex items-center justify-between pt-2 border-t border-[#F5EFE6]">
                    <div>
                      <span className="text-xs text-[#786C5E] font-medium block">Price</span>
                      <span className="font-bold text-lg text-[#1C1917]">₹{item.price}</span>
                    </div>

                    <button
                      onClick={() => onSelectItem(item)}
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#C2542C] hover:bg-[#A33E1A] text-white text-xs font-bold transition-all shadow-xs cursor-pointer active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Customize & Add</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
