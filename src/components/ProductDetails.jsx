import { useCart } from "../context/CartContext";

export default function ProductDetails({ product, onBack, onBuyNow }) {
  const { addToCart } = useCart();
  
  if (!product) return null;

  const safeOriginalPrice = product.originalPrice || Math.round(product.price * 1.2);
  const discountPercentage = Math.round(((safeOriginalPrice - product.price) / safeOriginalPrice) * 100);
  const safeRating = product.rating || 4.5;
  const safeDescription = product.description || "A super fun and amazing toy for endless playtime adventures!";

  const handleAddToCart = () => {
    addToCart(product);
    // Optional: Add a brief visual feedback or toast here.
    // The CartModal is available from the nav anyway.
  };

  return (
    <div className="animate-[fade-in-up_0.4s_ease-out]">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-sky-700 hover:text-pink-500 font-bold text-lg transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Back to Toy Store
      </button>

      <div className="glass-panel p-6 md:p-12 rounded-[3rem] shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Image Section */}
          <div className="relative rounded-[2rem] overflow-hidden shadow-xl group border-4 border-white/60">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 max-h-[500px]" 
            />
            <div className="absolute top-6 left-6 bg-red-500 text-white text-lg font-black px-4 py-2 rounded-xl shadow-lg transform -rotate-6">
              {discountPercentage}% OFF
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col h-full justify-center">
            <div className="flex items-center gap-3 mb-4">
              <span className="bg-sky-200 text-sky-800 px-3 py-1 rounded-full font-bold text-sm">
                {product.category || 'New Arrivals'}
              </span>
              <span className="bg-amber-100 text-amber-600 px-3 py-1 rounded-full font-bold text-sm flex items-center gap-1">
                ⭐ {safeRating} / 5.0
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 leading-tight">
              {product.name}
            </h1>

            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              {safeDescription}
            </p>

            <div className="flex items-end gap-4 mb-10">
              <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600">
                ₹{product.price}
              </span>
              <span className="text-xl font-bold text-slate-400 line-through mb-2">
                ₹{safeOriginalPrice}
              </span>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <button 
                onClick={handleAddToCart}
                className="w-full bg-white/70 text-sky-600 border-2 border-sky-300 py-4 rounded-2xl hover:bg-sky-50 font-bold text-xl shadow-lg shadow-sky-500/10 transition-all duration-300 active:scale-95"
              >
                Add to Cart 🛒
              </button>
              <button 
                onClick={() => onBuyNow(product)}
                className="w-full bg-gradient-to-r from-pink-400 to-rose-500 text-white py-4 rounded-2xl hover:from-pink-500 hover:to-rose-600 font-bold text-xl shadow-lg shadow-pink-500/30 transition-all duration-300 active:scale-95"
              >
                Buy Now 🚀
              </button>
            </div>
            
            <p className="text-center text-slate-400 text-sm mt-6 font-medium">
              Free shipping on orders over ₹999. Fast delivery!
            </p>
          </div>
          
        </div>
      </div>
    </div>
  );
}
