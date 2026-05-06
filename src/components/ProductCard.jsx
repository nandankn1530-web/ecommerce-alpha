import { useCart } from "../context/CartContext";

const ProductCard = ({ id, name, price, originalPrice, description, rating, image, category, isDummy, isAdmin, onDelete, onEdit, onSelect }) => {
  const { addToCart } = useCart();
  
  // Provide defaults for products missing these new fields
  const safeOriginalPrice = originalPrice || Math.round(price * 1.2);
  const discountPercentage = Math.round(((safeOriginalPrice - price) / safeOriginalPrice) * 100);
  const safeRating = rating || 4.5;
  const safeDescription = description || "A super fun and amazing toy for endless playtime adventures!";
  const safeCategory = category || "New Arrivals";

  return (
    <div className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(236,72,153,0.4)] transition-all duration-300 flex flex-col h-full">
      {/* Clickable Area for Details */}
      <div className="cursor-pointer flex flex-col flex-grow" onClick={() => onSelect && onSelect({ id, name, price, originalPrice: safeOriginalPrice, description: safeDescription, rating: safeRating, image, category: safeCategory, isDummy })}>
        <div className="relative overflow-hidden h-56 shrink-0">
          <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
          
          {/* Discount Badge */}
          <div className="absolute top-3 left-3 bg-red-500 text-white text-xs font-black px-2 py-1 rounded-lg shadow-md transform -rotate-6">
            {discountPercentage}% OFF
          </div>
        </div>
        
        <div className="p-6 relative z-10 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2 gap-2">
            <h3 className="text-xl font-bold text-slate-800 line-clamp-1" title={name}>{name}</h3>
            <div className="flex items-center gap-1 bg-amber-100 text-amber-600 px-2 py-0.5 rounded-full text-xs font-bold whitespace-nowrap shrink-0">
              ⭐ {safeRating}
            </div>
          </div>
          
          <p className="text-sm text-slate-600 line-clamp-2 mb-4 h-10 flex-grow">
            {safeDescription}
          </p>
          
          <div className="flex items-end gap-2 mb-4">
            <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-rose-600">₹{price}</span>
            <span className="text-sm font-bold text-slate-400 line-through mb-1 flex-shrink-0">
              ₹{safeOriginalPrice}
            </span>
          </div>
        </div>
      </div>
      
      {/* Actions Area - Not wrapped in the onSelect click handler */}
      <div className="px-6 pb-6 mt-auto">
        {/* Only show "Add to Cart" to normal users */}
        {!isAdmin && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              addToCart({ id, name, price, image });
            }}
            className="w-full bg-gradient-to-r from-pink-400 to-rose-500 text-white py-3 rounded-xl hover:from-pink-500 hover:to-rose-600 font-bold shadow-lg shadow-pink-500/30 transition-all duration-300 active:scale-95"
          >
            Add to Cart
          </button>
        )}

        {isAdmin && (
          <div className="flex gap-2">
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onEdit({ id, name, price, originalPrice: safeOriginalPrice, description: safeDescription, rating: safeRating, image, category: safeCategory, isDummy });
              }} 
              className="flex-1 bg-white/50 text-sky-600 py-2 rounded-xl hover:bg-sky-50 font-bold transition-all border border-sky-100"
            >
              Edit Toy
            </button>
            <button 
              onClick={(e) => {
                e.stopPropagation();
                onDelete(id);
              }} 
              className="flex-1 bg-white/50 text-red-600 py-2 rounded-xl hover:bg-red-50 font-bold transition-all border border-red-100"
            >
              Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;