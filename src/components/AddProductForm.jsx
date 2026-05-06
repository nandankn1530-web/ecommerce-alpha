import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AddProductForm({ onProductAdded }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState("4.5");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("New Arrivals");

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Inserts the new item into your Supabase 'products' table
    const { data, error } = await supabase
      .from('products')
      .insert([{ 
        name, 
        price: parseFloat(price), 
        originalPrice: originalPrice ? parseFloat(originalPrice) : parseFloat(price) * 1.2,
        description,
        rating: parseFloat(rating),
        image,
        category
      }])
      .select();

    setIsSubmitting(false);

    if (error) {
      alert("Error: " + error.message);
    } else {
      alert("Toy successfully added to the store!");
      onProductAdded(data[0]); // This updates the UI list instantly
      // Clear form
      setName(""); setPrice(""); setOriginalPrice(""); setDescription(""); setImage(""); setRating("4.5"); setCategory("New Arrivals");
    }
  };

  return (
    <div className="glass-card p-8 rounded-3xl mb-12 animate-[fade-in_0.5s_ease-out]">
      <h3 className="text-2xl font-black mb-6 text-sky-900 flex items-center gap-2">
        <span className="text-3xl">✨</span> Add New Toy
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-sky-800 mb-2">Toy Name</label>
            <input 
              type="text" placeholder="e.g. Super Water Blaster" 
              className="w-full p-3 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all placeholder-sky-700/40 text-sky-900 font-medium"
              value={name} onChange={(e) => setName(e.target.value)} required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-sky-800 mb-2">Category</label>
            <select 
              className="w-full p-3 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all text-sky-900 font-medium"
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-bold text-sky-800 mb-2">Current Price (₹)</label>
            <input 
              type="number" placeholder="999" 
              className="w-full p-3 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all placeholder-sky-700/40 text-sky-900 font-medium"
              value={price} onChange={(e) => setPrice(e.target.value)} required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-sky-800 mb-2">Original Price (₹)</label>
            <input 
              type="number" placeholder="1299" 
              className="w-full p-3 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all placeholder-sky-700/40 text-sky-900 font-medium"
              value={originalPrice} onChange={(e) => setOriginalPrice(e.target.value)} required
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-sky-800 mb-2">Rating (1-5)</label>
            <input 
              type="number" step="0.1" max="5" min="1" placeholder="4.5" 
              className="w-full p-3 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all placeholder-sky-700/40 text-sky-900 font-medium"
              value={rating} onChange={(e) => setRating(e.target.value)} required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-sky-800 mb-2">Image Link</label>
          <input 
            type="text" placeholder="https://unsplash..." 
            className="w-full p-3 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all placeholder-sky-700/40 text-sky-900 font-medium"
            value={image} onChange={(e) => setImage(e.target.value)} required
          />
        </div>

        <div>
          <label className="block text-sm font-bold text-sky-800 mb-2">Description</label>
          <textarea 
            rows="2" placeholder="Describe the toy..."
            className="w-full p-3 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 focus:border-sky-400 outline-none transition-all placeholder-sky-700/40 text-sky-900 font-medium resize-none"
            value={description} onChange={(e) => setDescription(e.target.value)} required
          ></textarea>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="w-full md:w-auto md:self-end bg-gradient-to-r from-sky-400 to-blue-600 text-white px-8 py-3 rounded-xl font-bold text-lg hover:from-sky-500 hover:to-blue-700 shadow-lg shadow-sky-500/30 transition-all hover:-translate-y-1 disabled:opacity-70"
        >
          {isSubmitting ? "Adding Toy..." : "Add to Store"}
        </button>

      </form>
    </div>
  );
}