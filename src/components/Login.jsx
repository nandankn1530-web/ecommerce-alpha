import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function Login({ onLoginSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    // This command verifies the user with Supabase Auth
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert("Login Error: " + error.message);
    } else {
      // Passes the user data back to App.jsx
      onLoginSuccess(data.user); 
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <form 
        onSubmit={handleLogin} 
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-gray-100"
      >
        <h2 className="text-3xl font-bold mb-2 text-center text-gray-800">AlphaStore</h2>
        <p className="text-center text-gray-500 mb-8">Sign in to manage your electronics</p>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="admin@alphastore.com" 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </div>

        <button 
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold mt-8 hover:bg-blue-700 transition-colors disabled:bg-blue-300"
        >
          {loading ? "Authenticating..." : "Sign In"}
        </button>
        
        <p className="text-xs text-center text-gray-400 mt-6">
          Authorized personnel only for Admin access.
        </p>
      </form>
    </div>
  );
}