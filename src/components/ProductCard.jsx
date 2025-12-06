const ProductCard = ({ product }) => (
  <div className="bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-indigo-500/30 transition duration-300 transform hover:-translate-y-1">
    <img src={product.image} alt={product.name} className="w-full h-48 object-cover object-center" onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/400x300/1e293b/a5b4fc?text=Optical+Product"; }} />
    <div className="p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-1">{product.category}</p>
      <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">{product.description}</p>
      <div className="flex justify-between items-center pt-3 border-t border-gray-700">
        <span className="text-lg font-extrabold text-white">{product.price} ETB</span>
        <button className="text-sm font-medium text-indigo-300 hover:text-indigo-400 transition">
          View Details &rarr;
        </button>
      </div>
    </div>
  </div>
);
