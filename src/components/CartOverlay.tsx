import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CartOverlay({ isOpen, onClose }: CartOverlayProps) {
  const { cart, updateQuantity, removeFromCart, totalPrice, totalItems, clearCart } = useCart();
  const [isOrdered, setIsOrdered] = React.useState(false);

  const handlePlaceOrder = () => {
    setIsOrdered(true);
    setTimeout(() => {
      setIsOrdered(false);
      clearCart();
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white text-gray-900">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-orange-600 rounded-lg text-white">
                  <ShoppingBag size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-black tracking-tight">Your Cart</h2>
                  <p className="text-xs text-gray-500 font-bold uppercase">{totalItems} Items</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="flex gap-4 group"
                  >
                    <div className="h-20 w-20 rounded-xl overflow-hidden shrink-0 border border-gray-100 shadow-sm">
                      <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-bold text-gray-900 truncate pr-2">{item.name}</h4>
                        <span className="font-bold text-orange-600 shrink-0">₹{item.price * item.quantity}</span>
                      </div>
                      <p className="text-xs text-gray-500 mb-3 truncate">{item.description}</p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:bg-white rounded-md transition-all text-gray-500 hover:text-orange-600 shadow-sm"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-sm font-bold text-gray-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:bg-white rounded-md transition-all text-gray-500 hover:text-orange-600 shadow-sm"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              ) : isOrdered ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-10">
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6"
                  >
                    <ShoppingCart size={40} className="animate-bounce" />
                  </motion.div>
                  <h3 className="text-2xl font-black text-gray-900 mb-2">Order Placed!</h3>
                  <p className="text-gray-600">Your delicious meal is being prepared. We'll be there soon!</p>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-10">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-300">
                    <ShoppingCart size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Your cart is empty</h3>
                  <p className="text-gray-500 mb-8">Add something delicious from our menu to get started!</p>
                  <button
                    onClick={onClose}
                    className="bg-orange-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-orange-700 transition-all shadow-lg shadow-orange-100"
                  >
                    Browse Menu
                  </button>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 bg-gray-50/50 space-y-4">
                <div className="flex justify-between items-center">
                  <p className="text-gray-500 font-medium">Subtotal</p>
                  <p className="text-xl font-black text-gray-900">₹{totalPrice}</p>
                </div>
                <div className="flex justify-between items-center text-xs text-orange-600 font-bold uppercase tracking-wider">
                  <span>GST (Included)</span>
                  <span>₹0</span>
                </div>
                
                <button
                  onClick={handlePlaceOrder}
                  className="w-full bg-orange-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-orange-700 transition-all active:scale-95 shadow-xl shadow-orange-100 flex items-center justify-center gap-3"
                >
                  Place Order
                  <ShoppingBag size={20} />
                </button>
                
                <p className="text-[10px] text-center text-gray-400 font-medium px-4">
                  By placing an order, you agree to our Terms of Service and Privacy Policy.
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
