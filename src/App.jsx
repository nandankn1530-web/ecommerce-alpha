import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Login from "./components/Login"; 
import AddProductForm from "./components/AddProductForm"; 
import { useCart } from "./context/CartContext"; // 1. IMPORT the hook

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null); 

  // 2. GET cart data and removal function
  const { cart, removeFromCart } = useCart();

  const isAdmin = user?.email === "admin@alphastore.com";

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const { data, error } = await supabase.from('products').select('*');
      if (error) console.error("Error:", error);
      else setProducts(data);
      setLoading(false);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });

    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) alert("Error: " + error.message);
    else setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar user={user} />
      
      <main className="flex-grow max-w-7xl mx-auto py-12 px-6 w-full">
        {!user ? (
          <Login onLoginSuccess={(u) => setUser(u)} />
        ) : (
          <>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-8">
              {isAdmin ? "Admin Dashboard" : "Welcome to AlphaStore"}
            </h1>

            {isAdmin && (
              <AddProductForm 
                onProductAdded={(newProd) => setProducts([newProd, ...products])} 
              />
            )}

            {loading ? (
              <div className="text-center py-20">Loading store...</div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                  {products.map((product) => (
                    <ProductCard 
                      key={product.id}
                      {...product}
                      isAdmin={isAdmin} 
                      onDelete={deleteProduct}
                    />
                  ))}
                </div>

                {/* 3. PASTE THE CART SECTION HERE (Visible only to Users) */}
                {!isAdmin && cart.length > 0 && (
                  <div className="mt-12 p-6 bg-white rounded-2xl shadow-xl border border-blue-100">
                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2 text-gray-800">
                      <span>🛒</span> Your Shopping Cart
                    </h2>
                    
                    <div className="space-y-3">
                      {cart.map((item, index) => (
                        <div key={`${item.id}-${index}`} className="flex justify-between items-center border-b pb-2">
                          <div>
                            <span className="font-medium text-gray-800">{item.name}</span>
                            <span className="ml-4 text-blue-600 font-bold">₹{item.price}</span>
                          </div>
                          <button 
                            onClick={() => removeFromCart(item.id)} 
                            className="text-red-500 hover:text-red-700 text-sm font-semibold p-2 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex justify-between items-center border-t pt-4">
                      <span className="text-xl font-bold">Total Amount:</span>
                      <span className="text-2xl font-black text-green-600">
                        ₹{cart.reduce((total, item) => total + item.price, 0)}
                      </span>
                    </div>
                    
                    <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg transition-all">
                      Proceed to Checkout
                    </button>
                  </div>
                )}

                {products.length === 0 && (
                  <p className="text-center py-20 text-gray-500">No products available.</p>
                )}
              </>
            )}
          </>
        )}
      </main>

      <footer className="bg-white border-t py-8 text-center text-gray-400 text-sm">
        © 2026 AlphaStore - Electronics & Instrumentation Project
      </footer>
    </div>
  );
}

export default App;