import { useEffect, useState } from "react";
import { supabase } from "./lib/supabaseClient";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Login from "./components/Login";
import AddProductForm from "./components/AddProductForm"; 
import SkyBackground from "./components/SkyBackground";
import CartModal from "./components/CartModal";
import Checkout from "./components/Checkout";
import EditProductModal from "./components/EditProductModal";
import ProductDetails from "./components/ProductDetails";
import { useCart } from "./context/CartContext";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null); 
  const [searchQuery, setSearchQuery] = useState("");
  const [isCheckoutMode, setIsCheckoutMode] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isAdminLoginMode, setIsAdminLoginMode] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [selectedProductDetails, setSelectedProductDetails] = useState(null);
  const [checkoutStep, setCheckoutStep] = useState('address');
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [buyNowProduct, setBuyNowProduct] = useState(null);

  // 2. GET cart data and removal function
  const { cart, removeFromCart } = useCart();

  const isAdmin = user?.email === "admin@kidoavenue.com" || user?.email === "admin@alphastore.com";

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

  const handleUpdateProduct = async (updatedData) => {
    const { id, isDummy, ...updatePayload } = updatedData;
    const { error } = await supabase.from('products').update(updatePayload).eq('id', id);
    if (error) {
      alert("Error updating: " + error.message);
    } else {
      setProducts(prev => prev.map(p => p.id === id ? updatedData : p));
      setEditingProduct(null);
      alert("Toy successfully updated in database!");
    }
  };

  const handleBuyNow = (product) => {
    setBuyNowProduct(product);
    if (!user) {
      setIsAdminLoginMode(false);
      setCheckoutStep('address');
      setPendingCheckout(true);
      setShowLoginModal(true);
    } else {
      setCheckoutStep('address');
      setIsCheckoutMode(true);
      setSelectedProductDetails(null);
    }
  };

  const allProducts = products.map(p => ({ ...p, category: p.category || 'New Arrivals' }));

  const filteredProducts = allProducts.filter((product) => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedProducts = filteredProducts.reduce((acc, product) => {
    if (!acc[product.category]) acc[product.category] = [];
    acc[product.category].push(product);
    return acc;
  }, {});

  const scrollRow = (categoryId, direction) => {
    const container = document.getElementById(`scroll-${categoryId}`);
    if (container) {
      // Scroll by roughly the width of one visible card container (or 75% to be safe)
      const scrollAmount = container.clientWidth * 0.75;
      container.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans relative">
      <SkyBackground />
      <Navbar 
        user={user}
        isAdmin={isAdmin} 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery} 
        onLoginClick={() => {
          setIsAdminLoginMode(false);
          setShowLoginModal(true);
        }}
        onAdminLoginClick={() => {
          setIsAdminLoginMode(true);
          setShowLoginModal(true);
        }}
      />
      
      {showLoginModal && (
        <Login 
          isAdminMode={isAdminLoginMode}
          onLoginSuccess={(u) => {
            setUser(u);
            if (pendingCheckout) {
              setIsCheckoutMode(true);
              setSelectedProductDetails(null);
              setPendingCheckout(false);
            }
          }} 
          onClose={() => {
            setShowLoginModal(false);
            setPendingCheckout(false);
          }}
          onAdminTrigger={() => setIsAdminLoginMode(true)}
        />
      )}
      
      <CartModal onProceedToCheckout={() => {
        if (!user) {
          setIsAdminLoginMode(false);
          setCheckoutStep('address');
          setPendingCheckout(true);
          setShowLoginModal(true);
        } else {
          setCheckoutStep('address');
          setIsCheckoutMode(true);
        }
      }} />

      {editingProduct && (
        <EditProductModal 
          product={editingProduct}
          onClose={() => setEditingProduct(null)}
          onSave={handleUpdateProduct}
        />
      )}
      
      <main className="flex-grow max-w-7xl mx-auto py-12 px-6 w-full relative z-10">
        {isCheckoutMode ? (
          <Checkout 
            onBackToStore={() => {
              setIsCheckoutMode(false);
              setBuyNowProduct(null);
            }} 
            initialStep={checkoutStep} 
            buyNowProduct={buyNowProduct}
          />
        ) : selectedProductDetails ? (
          <ProductDetails 
            product={selectedProductDetails} 
            onBack={() => setSelectedProductDetails(null)} 
            onBuyNow={handleBuyNow} 
          />
        ) : (
          <>
            <h1 className="text-5xl font-black text-center mb-8 tracking-tight text-gradient">
              {isAdmin ? "Admin Dashboard 🚀" : (
                <>Welcome to Ki<span className="inline-block transform -rotate-[12deg] mx-0.5 text-violet-600 [text-fill-color:#8b5cf6] [-webkit-text-fill-color:#8b5cf6]">d</span>oAvenue Kids! 🧸</>
              )}
            </h1>

            {/* Category Quick Navigation */}
            <div className="flex justify-start md:justify-center gap-4 mb-12 overflow-x-auto pb-4 hide-scrollbar px-2">
              {[
                { name: 'Action Figures', icon: '🦸‍♂️' },
                { name: 'Board Games', icon: '🎲' },
                { name: 'Educational', icon: '🧩' },
                { name: 'Outdoor Play', icon: '⚽' },
                { name: 'Accessories', icon: '🎒' },
                { name: 'New Arrivals', icon: '✨' }
              ].map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => {
                    document.getElementById(`category-${cat.name}`)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="flex flex-col items-center gap-2 min-w-[100px] p-4 glass-card border border-white/60 rounded-2xl hover:-translate-y-1 hover:shadow-lg hover:shadow-sky-500/20 transition-all group"
                >
                  <span className="text-4xl group-hover:scale-110 transition-transform">{cat.icon}</span>
                  <span className="text-sm font-bold text-sky-900 whitespace-nowrap">{cat.name}</span>
                </button>
              ))}
            </div>

            {isAdmin && (
              <AddProductForm 
                onProductAdded={(newProd) => setProducts([newProd, ...products])} 
              />
            )}

            {loading ? (
              <div className="text-center py-20">Loading store...</div>
            ) : (
              <>
                {Object.keys(groupedProducts).length > 0 ? (
                  Object.entries(groupedProducts).map(([category, items]) => (
                    <div key={category} id={`category-${category}`} className="mb-12 scroll-mt-32 relative group">
                      <h2 className="text-3xl font-black text-sky-900 mb-6 flex items-center gap-3">
                        {category} 
                        <span className="text-sm font-bold bg-sky-200/50 text-sky-800 px-3 py-1 rounded-full border border-sky-300">
                          {items.length} items
                        </span>
                      </h2>

                      {/* Left Scroll Button */}
                      <button 
                        onClick={() => scrollRow(category, 'left')}
                        className="absolute left-0 top-1/2 mt-4 -translate-y-1/2 -translate-x-5 z-20 bg-white text-sky-500 hover:text-pink-500 hover:bg-pink-50 shadow-xl rounded-full w-12 h-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all focus:opacity-100 hidden md:flex border-2 border-sky-200 hover:scale-110 text-2xl"
                      >
                        ◀
                      </button>

                      <div id={`scroll-${category}`} className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory hide-scrollbar scroll-smooth">
                        {items.map((product) => (
                          <div key={product.id} className="w-[85vw] sm:w-[calc(50%-12px)] lg:w-[calc(25%-18px)] shrink-0 snap-start relative">
                            <ProductCard 
                              {...product}
                              isAdmin={isAdmin} 
                              onDelete={deleteProduct}
                              onEdit={setEditingProduct}
                              onSelect={setSelectedProductDetails}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Right Scroll Button */}
                      <button 
                        onClick={() => scrollRow(category, 'right')}
                        className="absolute right-0 top-1/2 mt-4 -translate-y-1/2 translate-x-5 z-20 bg-white text-sky-500 hover:text-pink-500 hover:bg-pink-50 shadow-xl rounded-full w-12 h-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all focus:opacity-100 hidden md:flex border-2 border-sky-200 hover:scale-110 text-2xl"
                      >
                        ▶
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="w-full text-center py-20 glass-panel rounded-3xl">
                    <p className="text-2xl text-sky-800 font-bold">No products found for "{searchQuery}"</p>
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

      <footer className="glass-panel border-t border-white/40 py-8 text-center text-sky-800/60 font-medium text-sm mt-auto">
        © 2026 Ki<span className="inline-block transform -rotate-[10deg] mx-0.5 text-violet-600 [text-fill-color:#8b5cf6] [-webkit-text-fill-color:#8b5cf6]">d</span>oAvenue - Premium Ocean UI Edition
      </footer>
    </div>
  );
}

export default App;