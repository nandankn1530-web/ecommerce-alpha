import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function AddProductForm({ onProductAdded }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Inserts the new item into your Supabase 'products' table
    const { data, error } = await supabase
      .from('products')
      .insert([{ 
        name, 
        price: parseFloat(price), 
        image 
      }])
      .select();

    if (error) {
      alert("Error: " + error.message);
    } else {
      alert("Product successfully added to the store!");
      onProductAdded(data[0]); // This updates the UI list instantly
      setName(""); setPrice(""); setImage(""); // Clears the form
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mb-10 border-2 border-blue-50">
      <h3 className="text-xl font-bold mb-4 text-gray-800">Add New Product (Admin Only)</h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Device Name</label>
          <input 
            type="text" placeholder="e.g. Smart Watch" 
            className="w-full p-2 border rounded-lg outline-none focus:border-blue-500"
            value={name} onChange={(e) => setName(e.target.value)} required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Set Price (₹)</label>
          <input 
            type="number" placeholder="999" 
            className="w-full p-2 border rounded-lg outline-none focus:border-blue-500"
            value={price} onChange={(e) => setPrice(e.target.value)} required
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">Image Link</label>
          <input 
            type="text" placeholder="https://unsplash..." 
            className="w-full p-2 border rounded-lg outline-none focus:border-blue-500"
            value={image} onChange={(e) => setImage(e.target.value)} required
          />
        </div>
        <button type="submit" className="bg-blue-600 text-white p-2 rounded-lg font-bold hover:bg-blue-700 transition-colors">
          Add to Store
        </button>
      </form>
    </div>
  );
}