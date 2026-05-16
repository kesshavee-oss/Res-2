import React from 'react';
import { motion } from 'motion/react';
import { MenuItem } from '../types';
import { Plus, Minus, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface FoodCardProps {
  item: MenuItem;
  index: number;
}

export default function FoodCard({ item, index }: FoodCardProps) {
  const { cart, addToCart, updateQuantity } = useCart();
  const cartItem = cart.find((i) => i.id === item.id);
  const quantity = cartItem?.quantity || 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.5 }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col border border-gray-100"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md text-[10px] font-bold flex items-center gap-1 shadow-sm uppercase tracking-wider">
          <span className={item.isVeg ? 'text-green-600' : 'text-red-600'}>●</span>
          {item.isVeg ? 'Veg' : 'Non-Veg'}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors leading-tight">
            {item.name}
          </h3>
          <span className="font-bold text-orange-600 shrink-0 ml-2">₹{item.price}</span>
        </div>
        
        <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed flex-1">
          {item.description}
        </p>
        
        {quantity > 0 ? (
          <div className="flex items-center justify-between bg-orange-50 rounded-xl p-1 border border-orange-100">
            <button
              onClick={() => updateQuantity(item.id, -1)}
              className="p-2 transition-all text-orange-600 hover:bg-white hover:shadow-sm rounded-lg"
            >
              <Minus size={16} />
            </button>
            <span className="font-black text-orange-600">{quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, 1)}
              className="p-2 transition-all text-orange-600 hover:bg-white hover:shadow-sm rounded-lg"
            >
              <Plus size={16} />
            </button>
          </div>
        ) : (
          <button 
            onClick={() => addToCart(item)}
            className="w-full py-2.5 rounded-xl border-2 border-orange-100 text-orange-600 font-bold text-sm flex items-center justify-center gap-2 hover:bg-orange-600 hover:text-white hover:border-orange-600 transition-all active:scale-95"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to Tray
          </button>
        )}
      </div>
    </motion.div>
  );
}
