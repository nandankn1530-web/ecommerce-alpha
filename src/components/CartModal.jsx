import React from 'react';
import { useCart } from '../context/CartContext';

export default function CartModal({ onProceedToCheckout }) {
  const { cart, removeFromCart, isCartOpen, setIsCartOpen } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-sky-900/40 backdrop-blur-sm animate-[fade-in_0.3s_ease-out]"
        onClick={() => setIsCartOpen(false)}
      ></div>

      {/* Cart Drawer */}
      <div className="relative w-full max-w-md h-full glass-panel shadow-2xl flex flex-col animate-[slide-left_0.4s_ease-out] border-l border-white/60 bg-white/70">
        
        {/* Header */}
        <div className="p-6 border-b border-sky-200/50 flex justify-between items-center bg-white/40">
          <h2 className="text-2xl font-black text-sky-900 flex items-center gap-2">
            <span className="text-3xl">🛒</span> Your Cart
          </h2>
          <button 
            onClick={() => setIsCartOpen(false)}
            className="text-sky-800 hover:bg-sky-200 p-2 rounded-full transition-colors font-bold"
          >
            ✕
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-sky-800/60 font-medium">
              <span className="text-6xl mb-4">🛍️</span>
              <p>Your cart is empty.</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex justify-between items-center bg-white/50 p-4 rounded-2xl border border-white/60 shadow-sm group hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl border border-sky-100" />
                  <div>
                    <h4 className="font-bold text-sky-900 line-clamp-1">{item.name}</h4>
                    <p className="text-sky-600 font-black">₹{item.price.toLocaleString()}</p>
                  </div>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)} 
                  className="text-red-500 hover:bg-red-500 hover:text-white p-2 rounded-xl transition-all shadow-sm"
                  title="Remove Item"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-sky-200/50 bg-white/40">
            <div className="flex justify-between items-center mb-6">
              <span className="text-xl font-bold text-slate-700">Total:</span>
              <span className="text-3xl font-black text-gradient">
                ₹{cart.reduce((total, item) => total + item.price, 0).toLocaleString()}
              </span>
            </div>
            
            <button 
              onClick={() => {
                setIsCartOpen(false);
                onProceedToCheckout();
              }}
              className="w-full bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-2xl font-black text-xl hover:from-sky-500 hover:to-blue-700 shadow-lg shadow-sky-500/30 transition-all hover:-translate-y-1"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
