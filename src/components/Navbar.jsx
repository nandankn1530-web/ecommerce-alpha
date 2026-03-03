import { supabase } from "../lib/supabaseClient";
import { useCart } from "../context/CartContext"; //

const Navbar = ({ user }) => {
  const { cart } = useCart(); // Access the cart list

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    window.location.reload();
  };

  return (
    <nav className="bg-white shadow-md py-4 px-8 flex justify-between items-center sticky top-0 z-50">
      <div className="text-2xl font-black text-blue-600 tracking-tight">AlphaStore</div>
      
      <div className="flex items-center gap-6">
        {/* THE CART ICON - Visible to logged-in users */}
        {user && (
          <div className="relative cursor-pointer group">
            <span className="text-2xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full shadow-sm">
              {cart.length}
            </span>
          </div>
        )}

        {user && (
          <div className="flex items-center gap-4 border-l pl-6 border-gray-200">
            <span className="text-sm font-medium text-gray-700 hidden sm:block">
              {user.email}
            </span>
            <button 
              onClick={handleSignOut}
              className="text-sm bg-gray-100 hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors font-semibold"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
