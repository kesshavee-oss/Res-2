import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, QrCode } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { MenuItem, MenuCategory } from '../types';
import FoodCard from '../components/FoodCard';
import { cn } from '../lib/utils';
import { QRCodeSVG } from 'qrcode.react';

const categories: (MenuCategory | 'All')[] = [
  'All',
  'Starters',
  'Soups',
  'Main Course',
  'Biryani',
  'Fast Food',
  'Desserts',
  'Beverages',
  'Family Combos',
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState<(MenuCategory | 'All')>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-orange-600 py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541544741938-0af808871cc0?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center opacity-20 mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="text-orange-100 font-bold uppercase tracking-[0.3em] text-sm mb-6">Culinary Excellence</p>
            <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-8 italic">
              Our Signature Menu
            </h1>
            <div className="h-1.5 w-24 bg-white mx-auto rounded-full mb-8" />
            <p className="text-orange-50 text-xl max-w-2xl mx-auto font-medium opacity-90">
              Discover a symphony of spices and flavors, crafted with passion by our master chefs for your ultimate dining pleasure.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters & Search */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-xl border-b border-gray-100 py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8 items-center justify-between">
            {/* Category Scroll */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0 w-full lg:w-auto -mx-4 px-4 lg:mx-0 lg:px-0 no-scrollbar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'px-6 py-3 rounded-2xl text-sm font-black whitespace-nowrap transition-all active:scale-95 border-2',
                    activeCategory === cat
                      ? 'bg-orange-600 border-orange-600 text-white shadow-xl shadow-orange-100'
                      : 'bg-white border-transparent text-gray-500 hover:text-orange-600 hover:bg-orange-50'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-96 group">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-orange-600 transition-colors" />
              <input
                type="text"
                placeholder="Craving something specific?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-gray-50 border-2 border-transparent rounded-[2rem] focus:outline-none focus:bg-white focus:border-orange-100 transition-all text-gray-900 font-bold placeholder:text-gray-400"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Item Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[400px]">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-black text-gray-900">
            {activeCategory} <span className="text-gray-400 font-medium mt-1 block h-1 w-8 bg-orange-200 rounded-full"></span>
          </h2>
          <span className="text-gray-500 text-sm font-medium">{filteredItems.length} items found</span>
        </div>

        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
            >
              {filteredItems.map((item, idx) => (
                <FoodCard key={item.id} item={item} index={idx} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="p-6 bg-gray-50 rounded-full mb-6">
                <Search className="h-12 w-12 text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">No items found</h3>
              <p className="text-gray-500">Try adjusting your search or category filters.</p>
              <button 
                onClick={() => {setActiveCategory('All'); setSearchQuery('');}}
                className="mt-6 text-orange-600 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* QR Banner */}
      <section className="py-20 bg-orange-600/5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-[2.5rem] shadow-sm border border-orange-100 flex flex-col md:flex-row items-center gap-10">
          <div className="bg-orange-600 p-3 rounded-2xl">
            <QrCode className="h-12 w-12 text-white" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-black text-gray-900 mb-2">Dining in?</h3>
            <p className="text-gray-600 leading-relaxed font-medium">
              You can scan the QR code at your table to re-access this digital menu anytime. Sustainable, safe, and always up-to-date!
            </p>
          </div>
          <div className="shrink-0 p-4 bg-white rounded-[2rem] border border-orange-100 shadow-sm">
             <QRCodeSVG value={window.location.href} size={80} level="H" />
          </div>
        </div>
      </section>
    </div>
  );
}
