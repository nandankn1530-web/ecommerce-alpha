import { useState } from "react";

export default function EditProductModal({ product, onClose, onSave }) {
  const [name, setName] = useState(product.name || "");
  const [price, setPrice] = useState(product.price || "");
  const [originalPrice, setOriginalPrice] = useState(product.originalPrice || Math.round(product.price * 1.2));
  const [image, setImage] = useState(product.image || "");
  const [description, setDescription] = useState(product.description || "");
  const [category, setCategory] = useState(product.category || "New Arrivals");
  const [rating, setRating] = useState(product.rating || 4.5);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    
    await onSave({
      ...product,
      name,
      price: parseFloat(price),
      originalPrice: parseFloat(originalPrice),
      image,
      description,
      category,
      rating: parseFloat(rating),
    });
    
    setIsSaving(false);
  };

  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-sky-900/60 backdrop-blur-md animate-[fade-in_0.3s_ease-out]"
        onClick={onClose}
      ></div>
      
      <div className="glass-panel p-8 rounded-3xl w-full max-w-2xl relative z-10 animate-[fade-in-up_0.3s_ease-out] max-h-[90vh] overflow-y-auto">
        <button 
          type="button"
          onClick={onClose}
          className="absolute top-4 right-6 text-sky-800 hover:text-red-500 font-bold text-xl transition-colors"
        >
          ✕
        </button>

        <h3 className="text-3xl font-black mb-6 text-sky-900 flex items-center gap-2">
          ✏️ Edit Toy Details
        </h3>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-bold text-sky-800 mb-1">Toy Name</label>
              <input 
                type="text" 
                className="w-full p-3 bg-white/60 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all placeholder-sky-700/40 text-sky-900 font-medium"
                value={name} onChange={(e) => setName(e.target.value)} required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-sky-800 mb-1">Category</label>
              <select 
                className="w-full p-3 bg-white/60 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all text-sky-900 font-medium"
                value={category} onChange={(e) => setCategory(e.target.value)}
              >
                <option value="Action Figures">Action Figures</option>
                <option value="Board Games">Board Games</option>
                <option value="Educational">Educational</option>
                <option value="Outdoor Play">Outdoor Play</option>
                <option value="Accessories">Accessories</option>
                <option value="New Arrivals">New Arrivals</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-bold text-sky-800 mb-1">Current Price (₹)</label>
              <input 
                type="number" 
                className="w-full p-3 bg-white/60 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all text-sky-900 font-medium"
                value={price} onChange={(e) => setPrice(e.target.value)} required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-sky-800 mb-1">Original Price (₹)</label>
              <input 
                type="number" 
                className="w-full p-3 bg-white/60 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all text-sky-900 font-medium"
                value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} required
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-sky-800 mb-1">Rating (Out of 5)</label>
              <input 
                type="number" step="0.1" max="5" min="1"
                className="w-full p-3 bg-white/60 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all text-sky-900 font-medium"
                value={rating} onChange={(e) => setRating(e.target.value)} required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-sky-800 mb-1">Image URL</label>
            <input 
              type="text" 
              className="w-full p-3 bg-white/60 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all text-sky-900 font-medium"
              value={image} onChange={(e) => setImage(e.target.value)} required
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-sky-800 mb-1">Description</label>
            <textarea 
              rows="3"
              className="w-full p-3 bg-white/60 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all text-sky-900 font-medium resize-none"
              value={description} onChange={(e) => setDescription(e.target.value)} required
            ></textarea>
          </div>

          <button 
            type="submit" 
            disabled={isSaving}
            className="w-full bg-gradient-to-r from-sky-400 to-blue-600 text-white p-4 rounded-xl font-bold text-xl hover:from-sky-500 hover:to-blue-700 shadow-lg shadow-sky-500/30 transition-all hover:-translate-y-1 mt-4 disabled:opacity-70"
          >
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
