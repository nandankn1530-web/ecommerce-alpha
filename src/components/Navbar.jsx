import { supabase } from "../lib/supabaseClient";
import { useCart } from "../context/CartContext";
import { useState, useRef } from "react";

const Navbar = ({ user, isAdmin, searchQuery, onSearchChange, onLoginClick }) => {
  const { cart, setIsCartOpen } = useCart();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  return (
    <nav className="glass-panel py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      <div className="text-3xl font-black tracking-tight text-gradient whitespace-nowrap select-none">
        Ki<span className="inline-block transform -rotate-[15deg] mx-0.5 text-violet-600 [text-fill-color:#8b5cf6] [-webkit-text-fill-color:#8b5cf6]">d</span>oAvenue
      </div>
      
      {/* Centered Search Bar */}
      <div className="hidden md:flex flex-1 max-w-md mx-8 relative group">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl group-focus-within:text-sky-500 transition-colors">🔍</span>
        <input 
          type="text" 
          placeholder="Search for toys..." 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-white/50 border border-white/60 text-sky-900 placeholder-sky-700/50 pl-12 pr-4 py-3 rounded-2xl focus:outline-none focus:ring-4 focus:ring-sky-200/50 focus:border-sky-400 transition-all shadow-inner font-medium"
        />
      </div>

      <div className="flex items-center gap-6">
        {/* THE CART ICON - Hidden for Admins */}
        {!isAdmin && (
          <div 
            onClick={() => setIsCartOpen(true)}
            className="relative cursor-pointer group p-2 hover:bg-sky-100/50 rounded-xl transition-colors"
          >
            <span className="text-3xl">🛒</span>
            {cart.length > 0 && (
              <span className="absolute top-0 right-0 bg-gradient-to-r from-sky-400 to-blue-500 text-white text-xs font-black px-2 py-0.5 rounded-full shadow-md animate-pulse">
                {cart.length}
              </span>
            )}
          </div>
        )}

        {user ? (
          <div className="flex items-center gap-4 border-l-2 pl-6 border-sky-200">
            <span className="text-sm font-semibold text-sky-900 hidden sm:block bg-white/50 px-4 py-2 rounded-full shadow-sm">
              {user.email}
            </span>
            <button 
              onClick={handleSignOut}
              className="text-sm bg-white/60 hover:bg-sky-100 text-sky-800 border border-sky-200/50 px-5 py-2.5 rounded-xl transition-all font-bold shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4 border-l-2 pl-6 border-sky-200">
            <button 
              onClick={onLoginClick}
              className="text-sm bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white px-6 py-2.5 rounded-xl transition-all font-bold shadow-md shadow-sky-500/30 hover:-translate-y-0.5"
            >
              Log In
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
