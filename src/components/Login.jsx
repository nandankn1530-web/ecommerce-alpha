import { useState, useRef } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Login({ onLoginSuccess, onClose, isAdminMode, onAdminTrigger }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const clickCountRef = useRef(0);
  const clickTimeoutRef = useRef(null);

  const handleBackdropClick = () => {
    if (isAdminMode) return;

    clickCountRef.current += 1;
    
    if (clickCountRef.current === 5) {
      onAdminTrigger();
      clickCountRef.current = 0;
      if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
      return;
    }

    if (clickTimeoutRef.current) clearTimeout(clickTimeoutRef.current);
    clickTimeoutRef.current = setTimeout(() => {
      clickCountRef.current = 0;
    }, 1500); // 1.5 seconds to click 5 times
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("Login Error: " + error.message);
    } else {
      onLoginSuccess(data.user); 
      onClose(); // Close modal on success
    }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-sky-900/60 backdrop-blur-md animate-[fade-in_0.3s_ease-out]"
        onClick={handleBackdropClick}
      ></div>
      
      <form 
        onSubmit={handleLogin} 
        className={`relative z-10 glass-panel p-10 rounded-3xl w-full max-w-md animate-[slide-up_0.4s_ease-out] border-2 ${isAdminMode ? 'border-red-400/50 shadow-[0_0_40px_-10px_rgba(248,113,113,0.5)]' : 'border-white/60 shadow-2xl'}`}
      >
        <button 
          type="button"
          onClick={onClose}
          className="absolute top-4 right-6 text-sky-800 hover:text-red-500 font-bold text-xl transition-colors"
        >
          ✕
        </button>

        <h2 className={`text-3xl font-black mb-2 text-center ${isAdminMode ? 'text-red-500' : 'text-gradient'}`}>
          {isAdminMode ? 'Secure Admin Portal' : (
            <>Ki<span className="inline-block transform -rotate-[15deg] mx-0.5 text-violet-600 [text-fill-color:#8b5cf6] [-webkit-text-fill-color:#8b5cf6]">d</span>oAvenue Login</>
          )}
        </h2>
        <p className="text-center text-sky-800/80 mb-8 font-medium">
          {isAdminMode ? 'Restricted access only.' : 'Sign in to access your account'}
        </p>
        
        <div className="space-y-5">
          <div>
            <label className={`block text-sm font-bold mb-2 ${isAdminMode ? 'text-red-900/80' : 'text-sky-900'}`}>Email Address</label>
            <input 
              type="email" 
              placeholder={isAdminMode ? "admin@kidoavenue.com" : "customer@example.com"}
              className={`w-full p-4 bg-white/50 border rounded-xl focus:ring-4 outline-none transition-all shadow-inner font-medium ${isAdminMode ? 'border-red-200 focus:ring-red-200 focus:border-red-400 text-red-900 placeholder-red-700/40' : 'border-white/60 focus:ring-sky-200 focus:border-sky-400 text-sky-900 placeholder-sky-700/40'}`}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div>
            <label className={`block text-sm font-bold mb-2 ${isAdminMode ? 'text-red-900/80' : 'text-sky-900'}`}>Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className={`w-full p-4 bg-white/50 border rounded-xl focus:ring-4 outline-none transition-all shadow-inner font-medium ${isAdminMode ? 'border-red-200 focus:ring-red-200 focus:border-red-400 text-red-900 placeholder-red-700/40' : 'border-white/60 focus:ring-sky-200 focus:border-sky-400 text-sky-900 placeholder-sky-700/40'}`}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <button 
          disabled={loading}
          className={`w-full text-white py-4 rounded-xl font-bold text-lg mt-10 shadow-lg transition-all hover:-translate-y-1 disabled:opacity-50 ${isAdminMode ? 'bg-gradient-to-r from-red-500 to-rose-700 hover:from-red-600 hover:to-rose-800 shadow-red-500/40' : 'bg-gradient-to-r from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 shadow-sky-500/40'}`}
        >
          {loading ? "Authenticating..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}