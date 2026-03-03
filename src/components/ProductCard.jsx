import { useCart } from "../context/CartContext"; //

const ProductCard = ({ id, name, price, image, isAdmin, onDelete }) => {
  const { addToCart } = useCart(); // Access the cart function

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden border">
      <img src={image} alt={name} className="h-48 w-full object-cover" />
      <div className="p-5">
        <h3 className="text-lg font-bold">{name}</h3>
        <p className="text-blue-600">₹{price}</p>
        
        {/* Only show "Add to Cart" to normal users */}
        {!isAdmin && (
          <button 
            onClick={() => addToCart({ id, name, price, image })}
            className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 font-bold"
          >
            Add to Cart
          </button>
        )}

        {isAdmin && (
          <button onClick={() => onDelete(id)} className="mt-4 text-red-500 underline text-sm">
            Delete Item
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;